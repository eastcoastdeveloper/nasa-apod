import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-components",
  templateUrl: "./components.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class ComponentsComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();
  componentSlider: boolean = false;
  componentIndex: number = 0;

  constructor(@Inject(DOCUMENT) private _document: Document) {}

  goToURL() {
    this._document.location.href = "https://frontenddevelopment.tech/create-web-components/";
  }

  previous() {
    this.componentIndex > 0 ? this.componentIndex-- : (this.componentIndex = 7);
  }

  next() {
    this.componentIndex < 7 ? this.componentIndex++ : (this.componentIndex = 0);
  }
}
