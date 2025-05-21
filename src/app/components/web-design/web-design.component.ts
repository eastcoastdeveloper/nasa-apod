import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-web-design",
  templateUrl: "./web-design.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class WebDesignComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();

  constructor(@Inject(DOCUMENT) private _document: Document) {}

  goToURL() {
    // this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }
}
