import { ChangeDetectorRef, Component, OnDestroy, OnInit } from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { GlobalFeaturesService } from "../../services/global-features.service";
import { NasaSearchService } from "../../services/nasa.service";

@Component({
  selector: "nasa-pod-header",
  templateUrl: "header.component.html",
  styleUrls: ["header.component.scss"],
  standalone: false,
  host: {
    "(window:resize)": "onWindowResize($event)",
  },
})
export class NasaHeaderComponent implements OnInit, OnDestroy {
  private unsubscribe$ = new Subject<void>();
  windowWidth!: number;
  currentDate: any;
  months: any[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  year?: number;
  month?: number;
  day?: number;
  title?: string;
  fullDate: any = null;

  constructor(private _searchService: NasaSearchService, private _globalFeatures: GlobalFeaturesService, private _cd: ChangeDetectorRef) {}

  ngOnInit() {
    this._searchService.dateSource$.pipe(takeUntil(this.unsubscribe$)).subscribe((currentVal) => {
      console.log(currentVal);
      if (currentVal) {
        this.currentDate = currentVal;
        this.year = this.currentDate.year;
        this.month = this.currentDate.month;
        this.day = this.currentDate.day;
        this.fullDate = `${this.months[this.month! - 1]} ${this.day}, ${this.year}`;
        this._cd.detectChanges();
      }
    });

    // Title
    this._searchService.mediaSource$.pipe(takeUntil(this.unsubscribe$)).subscribe((currentVal: any) => {
      console.log(currentVal);
      currentVal ? (this.title = currentVal.title) : "";
    });

    // Window Width
    this._globalFeatures.currentWidth$.pipe(takeUntil(this.unsubscribe$)).subscribe((currentVal) => {
      this.windowWidth = currentVal;
    });
  }

  onWindowResize(event: any) {
    this.windowWidth = event.target.innerWidth;
  }

  // Destroy Subscriptions
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
