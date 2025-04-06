import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-animation",
  templateUrl: "./animation.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class AnimationComponent {
  @Input() active: boolean = false;
  @Output() serviceClick = new EventEmitter<string>();
  @Output() headerClick = new EventEmitter<number>();
}
