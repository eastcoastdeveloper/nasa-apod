import { DOCUMENT, PlatformLocation } from "@angular/common";
import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Inject, OnInit, Output, ViewChild } from "@angular/core";
import { ActivatedRoute, NavigationEnd, Router } from "@angular/router";
import { Subject } from "rxjs";
import { NasaInterface } from "src/app/interfaces/nasa.interface";
import { NasaSearchService } from "src/app/services/nasa.service";

@Component({
  selector: "app-date-picker",
  templateUrl: "./date-picker.component.html",
  styleUrl: "./date-picker.component.scss",
  standalone: false,
})
export class DatePickerComponent implements OnInit, AfterViewInit {
  @ViewChild("calendarInput", { static: false }) calendarInput?: ElementRef;
  @ViewChild("calendarElement", { static: false }) calendarElement?: ElementRef;
  calendarVisible: boolean = false;
  d: any = new Date();
  weekdays: string[] = ["S", "M", "T", "W", "T", "F", "S"];
  months: string[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  years: number[] = [
    2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
  ];
  currentDay: any = this.d.getDate();
  monthIndex: any = this.d.getMonth();
  year: any = this.d.getFullYear();
  firstDay: any;
  lastDay: any;
  monthsMenu: boolean = false;
  yearsMenu: boolean = false;
  daySpan: any[] = [];
  selectedDate?: number;
  currentDate?: number;
  @Output() date = new EventEmitter<{ date: string; type: string; asset: string; title: string; description: string }>();
  unsubscribe$ = new Subject<void>();
  dataObject: NasaInterface[] = [];
  windowWidth?: number;
  mediaType?: string;

  constructor(
    @Inject(DOCUMENT) private _document: Document,
    private _nasaService: NasaSearchService,
    private _activatedRoute: ActivatedRoute,
    private _platformLocation: PlatformLocation,
    private _router: Router
  ) {
    this.windowWidth = window.innerWidth;

    _platformLocation.onPopState(() => {
      this.calendarVisible = false;
      _router.events.subscribe((e) => {
        if (e instanceof NavigationEnd) {
          this.processParams();
        }
      });
    });
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
    this.calendarVisible = false;
  }

  ngOnInit() {
    this.processParams();
    this.firstLastDays();
  }

  ngAfterViewInit(): void {
    this._document.addEventListener("click", (event) => {
      if (
        !this.calendarElement?.nativeElement.contains(event.target) &&
        event.target !== this.calendarElement?.nativeElement &&
        event.target != this.calendarInput?.nativeElement
      ) {
        this.calendarVisible = false;
      }
    });
  }

  processParams() {
    const param = this._activatedRoute.snapshot.queryParamMap.get("media");
    if (param) {
      const [month, day, year] = param.split("-");
      this.monthIndex = parseInt(month) - 1;
      this.currentDay = parseInt(day);
      this.year = parseInt(year);
    }
  }

  calculateStartEndDate(firstDayOfMonth: number, lastDayOfMonth: number) {
    this.daySpan = [];
    let dayIndex = 1,
      emptyCells = 0;
    // 7 * 6 = 42 (MAX NUMBER OF CELLS)
    for (let i = 0; i < 42; i++) {
      if (firstDayOfMonth > i) emptyCells++;
      this.daySpan.push({
        value: i >= firstDayOfMonth && i < emptyCells + lastDayOfMonth ? dayIndex++ : null,
      });
    }
  }

  filterDaySpan() {
    let filteredArray = this.daySpan.filter((obj) => obj.value !== null);
    this.daySpan = filteredArray;
  }

  firstLastDays() {
    this.firstDay = new Date(this.year, this.monthIndex, 1);
    this.lastDay = new Date(this.year, this.monthIndex + 1, 0);
    this.calculateStartEndDate(this.firstDay.getDay(), this.lastDay.getDate());
  }

  selectYear(i: number) {
    this.year = i;
    this.firstLastDays();
    this.checkForFutureDate(this.year, this.monthIndex, this.currentDay);
    this.udpateValues();
  }

  selectMonth(i: number) {
    this.monthIndex = i;
    this.firstLastDays();
    this.checkForFutureDate(this.year, this.monthIndex, this.currentDay);
    this.udpateValues();
  }

  selectDay(i: number) {
    this.currentDay = i;
    this.currentDay = this.currentDay.value;
    this.checkForFutureDate(this.year, this.monthIndex, this.currentDay);
    this.udpateValues();
  }

  checkForFutureDate(y: number, m: number, d: number) {
    this.selectedDate = new Date(y, m, d).getTime();
    this.currentDate = new Date().getTime();
    return this.currentDate < this.selectedDate ? true : false;
  }

  udpateValues() {
    const error = this.checkForFutureDate(this.year, this.monthIndex, this.currentDay);
    if (!error) {
      this._nasaService.fetchData(this.year, this.monthIndex, this.currentDay).subscribe({
        next: (val) => {
          this.dataObject = val;
          this.mediaType = val.media_type;
          const title = val.title;
          this._nasaService.mediaSource$.next(this.dataObject);
          this._nasaService.navigateToRoute(this.monthIndex, this.currentDay, this.year);
          const url = val.url;
          this.date.emit({
            date: `${this.months[this.monthIndex]} ${this.currentDay}, ${this.year}`,
            type: this.mediaType!,
            asset: url,
            title: title,
            description: val.explanation,
          });
        },
        error: () => {
          console.log("ERROR!!");
        },
      });
    }
  }

  openCalendar() {
    this.calendarVisible = true;
  }

  closeCalendar() {
    this.calendarVisible = false;
  }

  showMonths() {
    this.monthsMenu = !this.monthsMenu;
    this.yearsMenu = false;
  }

  showYears() {
    this.yearsMenu = !this.yearsMenu;
    this.monthsMenu = false;
  }
}
