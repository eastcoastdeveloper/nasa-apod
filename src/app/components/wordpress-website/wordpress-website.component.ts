import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-wordpress-website",
  templateUrl: "./wordpress-website.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class WordpressWebsiteComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();

  constructor(@Inject(DOCUMENT) private _document: Document) {}

  goToURL() {
    this._document.location.href = "https://frontenddevelopment.tech/wordpress-website-development/";
  }
}
