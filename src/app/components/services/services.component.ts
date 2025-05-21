import { Component, HostListener, Inject, OnInit } from "@angular/core";
import { DOCUMENT } from "@angular/common";

@Component({
  selector: "app-services",
  templateUrl: "./services.component.html",
  styleUrl: "./services.component.scss",
  standalone: false,
})
export class ServicesComponent implements OnInit {
  accordionValues: { status: boolean }[] = [];
  openAll: boolean = false;
  slideIndex: number = 0;
  backNavigation: boolean = false;
  windowWidth: number;
  layoutType?: string;

  constructor(@Inject(DOCUMENT) private _document: Document) {
    this.windowWidth = window.innerWidth;
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  ngOnInit(): void {
    for (let i = 0; i < 9; i++) {
      this.accordionValues.push({ status: false });
    }
  }

  setLayout(event: any) {
    this.layoutType = event;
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

  navigateToHome() {
    this._document.location.href = "https://frontenddevelopment.tech/";
  }

  serviceEvent(e: any) {
    console.log(e);
  }

  serviceWebDesign() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceFivePgWebsite() {
    this._document.location.href = "https://frontenddevelopment.tech/five-page-website/";
  }

  serviceWordpress() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website-development/";
  }

  serviceSinglePgApp() {
    this._document.location.href = "https://frontenddevelopment.tech/single-page-app-website/";
  }

  serviceAnimation() {
    this._document.location.href = "https://frontenddevelopment.tech/animation/";
  }

  serviceDashboard() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  serviceEnterpriseWebApp() {
    this._document.location.href = "https://frontenddevelopment.tech/enterprise-web-application/";
  }

  serviceComponents() {
    this._document.location.href = "https://frontenddevelopment.tech/create-web-components/";
  }

  serviceScripts() {
    this._document.location.href = "https://frontenddevelopment.tech/scripts/";
  }

  navigateToContactPage() {
    location.href = "https://frontenddevelopment.tech/contact/";
  }

  previousSlide() {
    this.slideIndex > 0 ? this.slideIndex-- : (this.slideIndex = 8);
  }

  nextSlide() {
    this.slideIndex < 8 ? this.slideIndex++ : (this.slideIndex = 0);
  }
}
