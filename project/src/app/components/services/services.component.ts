import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-services",
  templateUrl: "./services.component.html",
  styleUrl: "./services.component.scss",
  standalone: false,
})
export class ServicesComponent implements OnInit {
  accordionValues: { status: boolean }[] = [];
  openAll: boolean = false;
  layout: string = "simple";

  ngOnInit(): void {
    for (let i = 0; i < 11; i++) {
      this.accordionValues.push({ status: false });
    }
  }

  togglePanel(val: number) {
    this.accordionValues[val].status = !this.accordionValues[val].status;
  }

  toggleAll() {
    this.openAll = !this.openAll;
    for (let x of this.accordionValues) {
      x.status = this.openAll;
    }
  }

  switchLayout(val: string) {
    this.layout = val;
  }
}
