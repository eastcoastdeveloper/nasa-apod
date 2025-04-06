import { Component, ElementRef, HostListener, ViewChild } from "@angular/core";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

@Component({
  selector: "app-doughnut-chart",
  templateUrl: "./doughnut-chart.component.html",
  styleUrl: "./doughnut-chart.component.scss",
  standalone: false,
})
export class DoughnutChartComponent {
  @ViewChild("doughnutChart1") doughnutChart1!: ElementRef;
  @ViewChild("doughnutChart2") doughnutChart2!: ElementRef;
  chart1?: Chart;
  chart2?: Chart;
  ngAfterViewInit() {
    this.createDoughnutChart1();
  }
  createDoughnutChart1() {
    const ctx = this.doughnutChart1.nativeElement.getContext("2d");
    const data = {
      labels: ["DOT", "DOJ", "DOD"],
      datasets: [
        {
          data: [150, 100, 125, 175],
          backgroundColor: ["rgba(2, 169, 247, 1)", "rgb(212,240,252)", "rgb(3, 86, 122)"],
          borderColor: ["rgb(1, 48, 63)", "rgb(1, 48, 63)", "rgb(1, 48, 63))"],
          borderWidth: 1,
        },
      ],
    };
    this.chart1 = new Chart(ctx, {
      type: "doughnut",
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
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
    if (this.chart1) {
      this.chart1.resize();
    }
  }
}
