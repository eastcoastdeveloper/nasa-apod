import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class DashboardComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
}
