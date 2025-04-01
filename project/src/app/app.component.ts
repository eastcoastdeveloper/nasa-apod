import { Component, HostListener, OnDestroy, OnInit } from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { GlobalFeaturesService } from "./services/global-features.service";
import { NavigationEnd, Router } from "@angular/router";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
  standalone: false,
})
export class AppComponent implements OnInit, OnDestroy {
  private unsubscribe$: Subject<void> = new Subject<void>();
  windowWidth?: number;
  pageTitle?: string;

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
    this._globalFeatures.changeWidth(this.windowWidth);
  }

  constructor(private _globalFeatures: GlobalFeaturesService, private _router: Router) {
    this.windowWidth = window.innerWidth;

    _router.events.subscribe((val) => {
      if (val instanceof NavigationEnd) {
        if (_router.url === "/omdb-app") {
          this.pageTitle = "IMDB App";
        }
        if (_router.url === "/services") {
          this.pageTitle = "Services";
        }
        if (_router.url.includes("nasa-photo-of-the-day")) {
          this.pageTitle = "NASA App";
        }
        console.log(this.pageTitle);
      }
    });
  }

  ngOnInit(): void {
    this._globalFeatures.currentWidth$.pipe(takeUntil(this.unsubscribe$)).subscribe((val: number) => {
      this.windowWidth ? (val = this.windowWidth) : null;
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
