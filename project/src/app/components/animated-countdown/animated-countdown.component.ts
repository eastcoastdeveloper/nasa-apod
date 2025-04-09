import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-animated-countdown",
  templateUrl: "./animated-countdown.component.html",
  styleUrl: "./animated-countdown.component.scss",
  standalone: false,
})
export class AnimatedCountdownComponent implements OnInit {
  days = 0;
  hours = 0;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  countdownInterval: any;

  targetDate = new Date("2025-06-20T00:00:00").getTime();

  ngOnInit() {
    this.updateCountdown();
    this.countdownInterval = setInterval(() => this.updateCountdown(), 10);
  }

  ngOnDestroy() {
    clearInterval(this.countdownInterval);
  }

  updateCountdown() {
    const now = new Date().getTime();
    const distance = this.targetDate - now;

    this.days = Math.floor(distance / (1000 * 60 * 60 * 24));
    this.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    this.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    this.seconds = Math.floor((distance % (1000 * 60)) / 1000);
    this.milliseconds = Math.floor(distance % 1000);

    if (distance < 0) {
      clearInterval(this.countdownInterval);
      this.days = 0;
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
      this.milliseconds = 0;
    }
  }
}
