import { DOCUMENT } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";

@Component({
  selector: "app-animation",
  templateUrl: "./animation.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class AnimationComponent {
  @Input() active: boolean = false;
  @Output() headerClick = new EventEmitter<number>();

  constructor(@Inject(DOCUMENT) private _document: Document) {}

  goToURL() {
    // this._document.location.href = "https://frontenddevelopment.tech/wordpress-website/";
  }

  componentSlider: boolean = false;
  componentIndex: number = 0;

  previous() {
    this.componentIndex > 0 ? this.componentIndex-- : (this.componentIndex = 1);
  }

  next() {
    this.componentIndex < 1 ? this.componentIndex++ : (this.componentIndex = 0);
  }
}
