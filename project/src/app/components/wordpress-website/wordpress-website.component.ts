import { Component, Input } from "@angular/core";

@Component({
  selector: "app-wordpress-website",
  templateUrl: "./wordpress-website.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class WordpressWebsiteComponent {
  @Input() active: boolean = false;
}
