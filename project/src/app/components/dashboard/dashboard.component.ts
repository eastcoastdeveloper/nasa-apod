import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class DashboardComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();

  constructor(@Inject(DOCUMENT) private _document: Document) {}

  goToURL() {
    // this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }
}
