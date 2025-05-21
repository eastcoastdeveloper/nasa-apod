import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from "@angular/core";
import { Chart, registerables } from "chart.js";

// Register all the required Chart.js components
Chart.register(...registerables);

@Component({
  selector: "app-line-chart",
  templateUrl: "./line-chart.component.html",
  styleUrl: "./line-chart.component.scss",
  standalone: false,
})
export class LineChartComponent implements AfterViewInit {
  @ViewChild("lineChart") lineChart?: ElementRef;
  chart?: Chart;

  ngAfterViewInit(): void {
    this.createChart();
  }

  createChart() {
    const ctx = this.lineChart!.nativeElement.getContext("2d");
    const labels = ["January", "February", "March", "April", "May", "June", "July"];
    const data = {
      labels: labels,
      datasets: [
        {
          label: "Las Vegas",
          data: [65, 59, 80, 81, 56, 55, 40],
          fill: false,
          borderColor: "#02577a",
          tension: 0.1,
        },
        {
          label: "NY",
          data: [40, 60, 70, 85, 65, 75, 80],
          fill: false,
          borderColor: "#02a9f7",
          tension: 0.1,
        },
        {
          label: "Chicago",
          data: [30, 45, 55, 70, 80, 90, 100],
          fill: false,
          borderColor: "#89d6fb",
          tension: 0.1,
        },
      ],
    };

    new Chart(ctx, {
      type: "line",
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            // ticks: {
            //   color: "white", // Change the color of the x-axis text
            // },
            // grid: {
            //   color: "lightgrey", // Change the color of the x-axis grid lines
            // },
          },
          x: {
            beginAtZero: true,
            // ticks: {
            //   color: "white", // Change the color of the x-axis text
            // },
            // grid: {
            //   color: "lightgrey", // Change the color of the x-axis grid lines
            // },
          },
        },
      },
    });
  }

  @HostListener("window:resize", ["$event"])
  onWindowResize() {
    this.chart!.resize();
  }
}
