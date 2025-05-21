import { Component, EventEmitter, Output } from "@angular/core";

@Component({
  selector: "app-mobile-menu",
  imports: [],
  templateUrl: "./mobile-menu.component.html",
  styleUrl: "./mobile-menu.component.scss",
})
export class MobileMenuComponent {
  @Output() menuStatus = new EventEmitter<boolean>();
  menuOpen: boolean = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    this.menuStatus.emit(this.menuOpen);
  }
}
