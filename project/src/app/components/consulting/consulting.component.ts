import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-consulting",
  templateUrl: "./consulting.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class ConsultingComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();

  navigateToURL() {
    location.href = "https://frontenddevelopment.tech/contact/";
  }
}
