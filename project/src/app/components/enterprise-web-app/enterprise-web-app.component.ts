import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-enterprise-web-app",
  templateUrl: "./enterprise-web-app.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class EnterpriseWebAppComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();

  constructor(@Inject(DOCUMENT) private _document: Document) {}

  goToURL() {
    // this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }
}
