import { HttpClient } from "@angular/common/http";
import { Injectable, OnDestroy } from "@angular/core";
import { BehaviorSubject, Subject } from "rxjs";
import { map, takeUntil } from "rxjs/operators";
import { NasaInterface } from "../interfaces/nasa.interface";
import { DateInterface } from "../interfaces/date.interface";

@Injectable({
  providedIn: "root",
})
export class NasaSearchService implements OnDestroy {
  private unsubscribe$ = new Subject<void>();
  chosenDate?: DateInterface;
  result: NasaInterface[] = [];
  datePickerStatus: boolean = false;
  dateSource$ = new BehaviorSubject<DateInterface>(this.chosenDate!);
  mediaSource$ = new BehaviorSubject<NasaInterface[]>([]);
  private datePickerSource$ = new BehaviorSubject<boolean>(this.datePickerStatus);

  dataPickerCurrentVal = this.datePickerSource$.asObservable();

  constructor(private _http: HttpClient) {}

  changeDatePickerVal(newVal: boolean) {
    this.datePickerSource$.next(newVal);
    return newVal;
  }

  // private apiUrl = "http://localhost:3000/api/nasa";
  private localUrl = "https://api.nasa.gov/planetary/apod?api_key=lNDAlgsfTbQIuCybMOJaKKKdz5tEg1XYem5fydJm";

  fetchData(time: number) {
    const d = new Date(time);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const date = `${year}-${month}-${day}`;
    this.dateSource$.next({ year: year, month: month, day: day });

    this._http
      .get<NasaInterface[]>(`${this.localUrl}&date=${date}`)
      .pipe(
        takeUntil(this.unsubscribe$),
        map((data) => {
          this.result = data;
        })
      )
      .subscribe(() => {
        console.log(this.result);
        this.mediaSource$.next(this.result);
      });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
