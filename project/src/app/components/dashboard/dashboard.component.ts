import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, HostListener, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class DashboardComponent {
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
    // this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }
}
