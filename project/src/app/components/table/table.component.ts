import { Component, HostListener } from "@angular/core";
import { CarsResponse } from "./cars.interface";
import { HttpClient } from "@angular/common/http";
import { tap } from "rxjs/operators";

@Component({
  selector: "app-table",
  templateUrl: "./table.component.html",
  styleUrl: "./table.component.scss",
  standalone: false,
})
export class TableComponent {
  cars: CarsResponse[] = [];
  p: any;
  sortMake: boolean = false;
  sortModel: boolean = false;
  windowWidth: number;

  constructor(private _http: HttpClient) {
    this.tableDataReq();
    this.windowWidth = window.innerWidth;
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  sortCarMake() {
    this.sortMake = !this.sortMake;
    if (this.sortMake) {
      // Sort in ascending order
      this.cars.sort((a, b) => {
        if (typeof a.make === "string" && typeof b.make === "string") {
          return a.make.localeCompare(b.make);
        } else if (typeof a.make === "number" && typeof b.make === "number") {
          return a.make - b.make;
        } else {
          throw new Error(`Unsupported types for sorting: ${typeof a.make} and ${typeof b.make}`);
        }
      });
    } else {
      // Sort in descending order
      this.cars.sort((a, b) => {
        if (typeof a.make === "string" && typeof b.make === "string") {
          return b.make.localeCompare(a.make);
        } else if (typeof a.make === "number" && typeof b.make === "number") {
          return b.make - a.make;
        } else {
          throw new Error(`Unsupported types for sorting: ${typeof a.make} and ${typeof b.make}`);
        }
      });
    }
  }

  sortCarModel() {
    this.sortModel = !this.sortModel;
    if (this.sortModel) {
      // Sort in ascending order
      this.cars.sort((a, b) => {
        if (typeof a.model === "string" && typeof b.model === "string") {
          return a.model.localeCompare(b.model);
        } else if (typeof a.model === "number" && typeof b.model === "number") {
          return a.model - b.model;
        } else {
          throw new Error(`Unsupported types for sorting: ${typeof a.model} and ${typeof b.model}`);
        }
      });
    } else {
      // Sort in descending order
      this.cars.sort((a, b) => {
        if (typeof a.model === "string" && typeof b.model === "string") {
          return b.model.localeCompare(a.model);
        } else if (typeof a.model === "number" && typeof b.model === "number") {
          return b.model - a.model;
        } else {
          throw new Error(`Unsupported types for sorting: ${typeof a.model} and ${typeof b.model}`);
        }
      });
    }
  }

  tableDataReq() {
    return this._http
      .get<CarsResponse[]>("../../../assets/cars.json")
      .pipe(
        tap({
          next: (data: any) => {
            this.cars = data;
            this.sortCarMake();
          },
          error: (err: any) => console.log(err),
        })
      )
      .subscribe((val) => {
        this.cars = val;
      });
  }
}
