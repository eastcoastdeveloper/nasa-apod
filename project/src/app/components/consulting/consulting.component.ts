import { Component, Input } from "@angular/core";

@Component({
  selector: "app-consulting",
  templateUrl: "./consulting.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class ConsultingComponent {
  @Input() active: boolean = false;
}
