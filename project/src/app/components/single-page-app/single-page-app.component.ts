import { Component, Input } from "@angular/core";

@Component({
  selector: "app-single-page-app",
  templateUrl: "./single-page-app.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class SinglePageAppComponent {
  @Input() active: boolean = false;
}
