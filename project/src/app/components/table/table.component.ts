import { Component } from "@angular/core";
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

  constructor(private _http: HttpClient) {
    this.tableDataReq();
  }

  tableDataReq() {
    return this._http
      .get<CarsResponse[]>("../../../assets/cars.json")
      .pipe(
        tap({
          next: (data: any) => {
            this.cars = data;
          },
          error: (err: any) => console.log(err),
          complete: () => console.log("request successful"),
        })
      )
      .subscribe((val) => {
        this.cars = val;
      });
  }
}
