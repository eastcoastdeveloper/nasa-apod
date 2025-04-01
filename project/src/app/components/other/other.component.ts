import { Component, Input } from "@angular/core";

@Component({
  selector: "app-other",
  templateUrl: "./other.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class OtherComponent {
  @Input() active: boolean = false;
}
