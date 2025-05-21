import { DOCUMENT, PlatformLocation } from "@angular/common";
import { Component, ElementRef, HostListener, Inject, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute, NavigationEnd, Router } from "@angular/router";
import { filter, firstValueFrom, Subject, takeUntil } from "rxjs";
import { NasaInterface } from "src/app/interfaces/nasa.interface";
import { GlobalFeaturesService } from "src/app/services/global-features.service";
import { NasaSearchService } from "src/app/services/nasa.service";

@Component({
  selector: "app-nasa",
  templateUrl: "./nasa.component.html",
  styleUrl: "./nasa.component.scss",
  standalone: false,
})
export class NasaComponent implements OnInit {
  @ViewChild("mainImage", { static: false }) mainImage?: ElementRef;
  windowWidth!: number;
  private unsubscribe$ = new Subject<void>();
  description?: string;
  loading: boolean = false;
  currentRoute?: string;
  hdUrl?: string;
  months: any[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  title?: string;
  d: any = new Date();
  year = this.d.getFullYear();
  month = this.d.getMonth();
  day = this.d.getDate();
  fullDate = `${this.months[this.month]} ${this.day}, ${this.year}`;
  mediaType?: string;
  randomize: boolean = false;
  videoURL: string = "";
  videoError: boolean = false;
  randomArray: NasaInterface[] = [];
  activeGalleryIndex: number = 0;

  constructor(
    private _nasa: NasaSearchService,
    private _router: Router,
    private _sanitizer: DomSanitizer,
    private _globalFeatures: GlobalFeaturesService,
    private _activatedRoute: ActivatedRoute,
    private _platformLocation: PlatformLocation,
    @Inject(DOCUMENT) private _document: Document
  ) {
    this.windowWidth = window.innerWidth;
    const rootTag = _document.querySelector("html");
    const bodyTag = _document.querySelector("body");
    if (600 > this.windowWidth) {
      rootTag!.style.backgroundColor = "white";
      bodyTag!.style.minHeight = "auto";
    }

    // BACK BUTTON
    _platformLocation.onPopState(() => {
      this._router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
        // this.extractQueryParams();
        console.log("back button fired");
      });

      // prettier-ignore
      this._nasa.fetchData(this.year, this.month, this.day).pipe(takeUntil(this.unsubscribe$)).subscribe((val) => {
          this.hdUrl = val.hdurl;
          this.title = val.title;
          this.description = val.explanation;
          this.mediaType = val.media_type;
        });
    });
  }

  // GET MONTH, DAY, & YEAR ON BACK BUTTON
  // private extractQueryParams() {
  //   this._activatedRoute.queryParams.subscribe((params) => {
  //     const media = params["media"];
  //     if (media) {
  //       const [month, day, year] = media.split("-").map(Number);
  //       this.month = month - 1;
  //       this.day = day;
  //       this.year = year;
  //     }
  //   });
  // }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  ngOnInit(): void {
    const param = this._activatedRoute.snapshot.queryParamMap.get("media");
    if (param) {
      const [month, day, year] = param.split("-");
      this.month = parseInt(month) - 1;
      this.day = parseInt(day);
      this.year = parseInt(year);
      const currentDate = new Date();

      if (this.day > currentDate.getDate() || this.month > currentDate.getMonth() - 1 || this.year > currentDate.getFullYear()) {
        this.year = currentDate.getFullYear();
        this.month = currentDate.getMonth();
        this.day = currentDate.getDate() - 1;
        this.currentRoute = this._activatedRoute.snapshot.routeConfig?.path;
      }
    }
    this.fetchAndNavigate();

    this._globalFeatures.currentWidth$.pipe(takeUntil(this.unsubscribe$)).subscribe((currentVal) => {
      this.windowWidth = currentVal;
    });

    this._nasa.mediaSource$.pipe(takeUntil(this.unsubscribe$)).subscribe((val) => {
      if (val.media_type === "image") {
        this.hdUrl = val.url;
      }
      if (val.media_type === "video") {
        this.videoURL = val.url;
        this.invalidVideoURL();
      }
    });

    this._nasa.loadingStatus$.pipe(takeUntil(this.unsubscribe$)).subscribe((val) => {
      this.loading = val;
    });
  }

  navigateToHome() {
    this._document.location.href = "https://frontenddevelopment.tech/";
  }

  formatTitle(title: string) {
    if (600 > this.windowWidth && title && title.length > 40) {
      const formatedTitle = title.substring(0, 35) + "...";
      return formatedTitle;
    } else {
      return title;
    }
  }

  getTrustedUrl(url: string): SafeResourceUrl {
    return this._sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  // prettier-ignore
  async generateRandomMedia() {
    try {
      const val = await firstValueFrom(this._nasa.fetchRandomData().pipe(takeUntil(this.unsubscribe$)));
      this.randomArray = val;
      this.randomize = true;
      this.title = this.randomArray[this.activeGalleryIndex].title;
      this.formatGalleryDate();
    } catch (error) {
      console.error('Error fetching random data:', error);
    }
  }

  formatGalleryDate() {
    const date: string = this.randomArray[this.activeGalleryIndex].date!;
    const [year, month, day] = date!.split("-");
    this.month = parseInt(month) - 1;
    this.day = parseInt(day);
    this.year = parseInt(year);
    this.fullDate = `${this.months[this.month]} ${this.day}, ${this.year}`;
    this.currentRoute = this._router.url;
    this._router.navigate([this.currentRoute], {
      queryParams: {
        media: `${this.month + 1}-${this.day}-${this.year}`,
      },
    });
  }

  selectDate() {
    this.randomize = false;
    const param = this._activatedRoute.snapshot.queryParamMap.get("media");
    const [month, day, year] = param!.split("-");
    this.month = parseInt(month);
    this.day = parseInt(day);
    this.year = parseInt(year);

    this.filterDateFromParam();
  }

  filterDateFromParam() {
    this.fullDate = `${this.months[this.month]} ${this.day}, ${this.year}`;
    this.fetchAndNavigate();
  }

  selectNewGalleryImage(imgNum: number) {
    this.activeGalleryIndex = imgNum;
    this.title = this.randomArray[this.activeGalleryIndex].title;
    this.formatGalleryDate();
  }

  invalidVideoURL() {
    if (this.videoURL.endsWith(".html")) {
      this.videoError = true;
    } else {
      this.videoError = false;
    }
  }

  fetchAndNavigate() {
    // prettier-ignore
    this._nasa.fetchData(this.year, this.month, this.day).pipe(takeUntil(this.unsubscribe$)).subscribe((val) => {
      this.hdUrl = val.hdurl;
      this.title = val.title;
      this.description = val.explanation;
      this.mediaType = val.media_type;
      this._nasa.navigateToRoute(this.month, this.day, this.year);
    });
  }

  updateDate(e: any) {
    const obj = e;
    this.fullDate = obj.date;
    this.mediaType = obj.type;
    this.title = obj.title;
    this.description = obj.description;
    if (this.mediaType === "video") {
      this.videoURL = obj.asset;
    }
    if (this.mediaType === "image") {
      this.hdUrl = obj.asset;
    }
  }

  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
