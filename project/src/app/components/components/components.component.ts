import { Component, Input } from "@angular/core";

@Component({
  selector: "app-components",
  templateUrl: "./components.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class ComponentsComponent {
  @Input() active: boolean = false;
}
