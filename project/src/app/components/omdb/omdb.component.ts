import { HttpClient } from "@angular/common/http";
import { Component, ElementRef, HostListener, OnInit, ViewChild } from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { Movie } from "src/app/interfaces/omdb-payload";
import { LocalStorageService } from "src/app/services/local-storage.service";

@Component({
  selector: "app-omdb",
  templateUrl: "./omdb.component.html",
  styleUrl: "./omdb.component.scss",
  standalone: false,
})
export class OmdbComponent implements OnInit {
  @ViewChild("title", { static: false }) title?: ElementRef;
  @ViewChild("year", { static: false }) year?: ElementRef;

  private unsubscribe$ = new Subject<void>();
  private baseUrl = "https://www.omdbapi.com/?t=";
  private key = "&apikey=2a8aca86";
  protected dataArr: any = [];
  localStorageObject: Movie[] = [];
  layout = "inline";
  currentMovie = 0;
  lightbox = false;
  movieNotFound: boolean = false;
  windowWidth: number;
  menuOpen: boolean = false;

  constructor(private _http: HttpClient, private _localStorageService: LocalStorageService) {
    this.windowWidth = window.innerWidth;
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  ngOnInit(): void {
    this.isThereStorage();
  }

  isThereStorage() {
    const storage = this._localStorageService.getData("omdb");
    if (storage != "") {
      const parsed = JSON.parse(storage);
      this.dataArr = parsed[0];
    }
  }

  // Return all episodes by using just the "Season" parameter:
  // http://www.omdbapi.com/?t=Game of Thrones&Season=1
  queryOne: string = "?t=Game of Thrones&Season=1";

  // Season+Episode search parameters added:
  // http://www.omdbapi.com/?t=Game of Thrones&Season=1&Episode=1
  queryTwo: string = "?t=Game of Thrones&Season=1&Episode=2";

  titleQuery: string = "?t=The Godfather";
  yearQuery?: string;
  // //queryThree:string = '?t=The Godfather&plot=short';
  // //queryThree:string = '?t=The Godfather&y=1974';

  fetchResults() {
    this.titleQuery = this.title!.nativeElement.value;
    this.yearQuery = this.year!.nativeElement.value;

    this._http
      .get<Movie>(this.baseUrl + this.titleQuery + "&y=" + this.yearQuery + this.key)
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: any) => {
        if (data.hasOwnProperty("Title")) {
          this.movieNotFound = false;
          this.dataArr.unshift(data);
          this.localStorageObject.push(this.dataArr);
          this._localStorageService.saveData("omdb", JSON.stringify(this.localStorageObject));
        } else {
          this.movieNotFound = true;
          setTimeout(() => {
            this.movieNotFound = false;
          }, 5000);
        }
      });

    this.title!.nativeElement.value = "";
    this.year!.nativeElement.value = "";
  }

  previousFlick() {
    this.currentMovie > 0 ? this.currentMovie-- : "";
  }

  // toggleMenu(e: any) {
  //   this.menuOpen = e;
  // }

  nextFlick() {
    this.dataArr.length > this.currentMovie ? this.currentMovie++ : "";
  }

  setLayout(val: string) {
    this.layout = val;
  }

  openLightbox(i: number) {
    this.currentMovie = i;
    this.lightbox = true;
  }

  closeLightbox() {
    this.lightbox = false;
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
