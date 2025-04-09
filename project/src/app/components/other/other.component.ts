import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-other",
  templateUrl: "./other.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class OtherComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();

  navigateToURL() {
    location.href = "https://frontenddevelopment.tech/contact/";
  }
}
