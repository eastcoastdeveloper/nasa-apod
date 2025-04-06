import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-components",
  templateUrl: "./components.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class ComponentsComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
  componentSlider: boolean = false;
  componentIndex: number = 4;

  previous() {
    this.componentIndex > 0 ? this.componentIndex-- : (this.componentIndex = 6);
  }

  next() {
    this.componentIndex < 6 ? this.componentIndex++ : (this.componentIndex = 0);
  }
}
