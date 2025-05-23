import { Component, EventEmitter, HostListener, OnDestroy, OnInit, Output } from "@angular/core";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { Subscription } from "rxjs";

@Component({
  selector: "app-main-navigation",
  templateUrl: "./main-navigation.component.html",
  styleUrl: "./main-navigation.component.scss",
  standalone: false,
})
export class MainNavigationComponent implements OnInit, OnDestroy {
  private routeParamsSubscription?: Subscription;
  layout: string = "accordion";
  windowWidth: number;
  mobileMenu: boolean = false;
  currentRoute?: string;

  @Output() layoutType = new EventEmitter<string>();

  constructor(private _router: Router, private _activatedRoute: ActivatedRoute) {
    this.windowWidth = window.innerWidth;
    this.setCurrentRoute();
  }

  ngOnInit(): void {
    this.layoutType.emit(this.layout);
    this.routeParamsSubscription = this._activatedRoute.params.subscribe((params: Params) => {
      this.setCurrentRoute();
      if (Object.keys(params).length > 0) {
        this.layoutType.emit(params["layout"]);
        this.layout = params["layout"];
      }
    });
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  setCurrentRoute() {
    if (this._router.url.includes("/omdb-app")) {
      this.currentRoute = "omdb";
    }

    if (this._router.url.includes("/services")) {
      this.currentRoute = "services";
    }

    if (this._router.url.includes("/nasa-photo-of-the-day")) {
      this.currentRoute = "nasa";
    }
  }

  toggleMobileMenu() {
    this.mobileMenu = !this.mobileMenu;
  }

  switchLayout(val: string) {
    this.layout = val;
    this.layoutType.emit(val);
  }

  ngOnDestroy(): void {
    this.routeParamsSubscription!.unsubscribe();
  }
}
