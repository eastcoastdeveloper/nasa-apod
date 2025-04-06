import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-scripts",
  templateUrl: "./scripts.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class ScriptsComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
}
