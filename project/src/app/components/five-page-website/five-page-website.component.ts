import { Component, Input } from "@angular/core";

@Component({
  selector: "app-five-page-website",
  templateUrl: "./five-page-website.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class FivePageWebsiteComponent {
  @Input() active: boolean = false;
}
