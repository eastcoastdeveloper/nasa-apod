import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, HostListener, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-single-page-app",
  templateUrl: "./single-page-app.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class SinglePageAppComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();
  windowWidth: number;

  constructor(@Inject(DOCUMENT) private _document: Document) {
    this.windowWidth = window.innerWidth;
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  goToURL() {
    this._document.location.href = "https://frontenddevelopment.tech/single-page-app-website/";
  }
}
