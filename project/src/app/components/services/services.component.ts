import { Component, Inject, OnInit } from "@angular/core";
import { ActivatedRoute, NavigationEnd, Params, Router } from "@angular/router";
import { DOCUMENT, Location } from "@angular/common";
import { Subscription } from "rxjs";

@Component({
  selector: "app-services",
  templateUrl: "./services.component.html",
  styleUrl: "./services.component.scss",
  standalone: false,
})
export class ServicesComponent implements OnInit {
  private routeParamsSubscription?: Subscription;
  accordionValues: { status: boolean }[] = [];
  openAll: boolean = false;
  layout: string = "simple";
  slideIndex: number = 0;
  currentRoute?: string;

  constructor(
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
    private _location: Location,
    @Inject(DOCUMENT) private _document: Document
  ) {}

  ngOnInit(): void {
    this.routeParamsSubscription = this._activatedRoute.params.subscribe((params: Params) => {
      this.layout = params["layout"] || "simple";
    });

    window.addEventListener("popstate", this.handleBackButton);

    for (let i = 0; i < 11; i++) {
      this.accordionValues.push({ status: false });
    }
  }

  togglePanel(val: number) {
    this.accordionValues[val].status = !this.accordionValues[val].status;
  }

  toggleAll() {
    this.openAll = !this.openAll;
    for (let x of this.accordionValues) {
      x.status = this.openAll;
    }
  }

  serviceEvent(e: any) {
    console.log(e);
  }

  serviceWebDesign() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceFivePgWebsite() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceWordpress() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceSinglePgApp() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceAnimation() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceDashboard() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceEnterpriseWebApp() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceComponents() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceScripts() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  navigateToContactPage() {
    location.href = "https://frontenddevelopment.tech/contact/";
  }

  switchLayout(val: string) {
    this.layout = val;
    this._router.navigate(["services", val]);
  }

  previousSlide() {
    this.slideIndex > 0 ? this.slideIndex-- : (this.slideIndex = 10);
  }

  nextSlide() {
    this.slideIndex < 10 ? this.slideIndex++ : (this.slideIndex = 0);
  }

  handleBackButton = () => {
    const url = this._location.path();
    const layout = url.split("/").pop();
  };

  ngOnDestroy() {
    this.routeParamsSubscription!.unsubscribe();
    window.removeEventListener("popstate", this.handleBackButton);
  }
}
