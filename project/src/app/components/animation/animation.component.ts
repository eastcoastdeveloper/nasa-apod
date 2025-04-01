import { Component, Input } from "@angular/core";

@Component({
  selector: "app-animation",
  templateUrl: "./animation.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class AnimationComponent {
  @Input() active: boolean = false;
}
