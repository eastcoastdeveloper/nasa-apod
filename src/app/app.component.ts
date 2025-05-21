import { Component, HostListener, OnDestroy, OnInit } from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { GlobalFeaturesService } from "./services/global-features.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
  standalone: false,
})
export class AppComponent implements OnInit, OnDestroy {
  private unsubscribe$: Subject<void> = new Subject<void>();
  windowWidth?: number;

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
    this._globalFeatures.changeWidth(this.windowWidth);
  }

  constructor(private _globalFeatures: GlobalFeaturesService) {}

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
