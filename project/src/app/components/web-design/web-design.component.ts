import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-web-design",
  templateUrl: "./web-design.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class WebDesignComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
}
