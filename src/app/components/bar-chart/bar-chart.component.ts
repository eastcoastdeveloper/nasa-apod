import { Component, ElementRef, HostListener, ViewChild } from "@angular/core";
import { Chart } from "chart.js";

@Component({
  selector: "app-bar-chart",
  templateUrl: "./bar-chart.component.html",
  styleUrl: "./bar-chart.component.scss",
  standalone: false,
})
export class BarChartComponent {
  @ViewChild("barChart") barChart?: ElementRef;
  chart!: Chart;

  ngAfterViewInit() {
    this.createChart();
  }

  createChart() {
    const ctx = this.barChart!.nativeElement.getContext("2d");
    const labels = ["January", "February", "March", "April", "May", "June", "July"];
    const data = {
      labels: labels,
      datasets: [
        {
          label: "IT",
          data: [65, 59, 80, 81, 56, 55, 40],
          backgroundColor: "#d4f0fc",
          borderColor: "#89d6fb",
          borderWidth: 1,
        },
        {
          label: "Operations",
          data: [40, 60, 70, 85, 65, 75, 80],
          backgroundColor: "#02a9f7",
          borderColor: "#01303f",
          borderWidth: 1,
        },
        {
          label: "HR",
          data: [30, 45, 55, 70, 80, 90, 100],
          backgroundColor: "#02577a",
          borderColor: "#d4f0fc",
          borderWidth: 1,
        },
      ],
    };

    this.chart = new Chart(ctx, {
      type: "bar",
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
        plugins: {
          legend: {
            display: true,
          },
        },
      },
    });
  }

  @HostListener("window:resize", ["$event"])
  onWindowResize() {
    this.chart.resize();
  }
}
