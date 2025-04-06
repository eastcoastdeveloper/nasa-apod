import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-single-page-app",
  templateUrl: "./single-page-app.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class SinglePageAppComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
}
