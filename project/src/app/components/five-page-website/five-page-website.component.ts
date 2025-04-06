import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-five-page-website",
  templateUrl: "./five-page-website.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class FivePageWebsiteComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
}
