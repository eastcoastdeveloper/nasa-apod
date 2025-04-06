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
  slideIndex: number = 0;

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

  serviceEvent(e: any) {
    console.log(e);
  }

  switchLayout(val: string) {
    this.layout = val;
  }

  previousSlide() {
    this.slideIndex > 0 ? this.slideIndex-- : (this.slideIndex = 10);
  }

  nextSlide() {
    this.slideIndex < 10 ? this.slideIndex++ : (this.slideIndex = 0);
  }
}
