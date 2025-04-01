import { Component, Input } from "@angular/core";

@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class DashboardComponent {
  @Input() active: boolean = false;
}
