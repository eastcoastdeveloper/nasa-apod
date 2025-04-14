import { DOCUMENT } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, ElementRef, HostListener, Inject, OnInit, ViewChild } from "@angular/core";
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
  titleQuery?: string;
  yearQuery?: string;
  layout = "inline";
  currentMovie = 0;
  lightbox = false;
  movieNotFound: boolean = false;
  windowWidth: number;
  menuOpen: boolean = false;

  // prettier-ignore
  randomMovies: string[] = [
    "Before Sunrise", "Reservoir Dogs", "Groundhog Day", "Paddington", "Amélie", "Brokeback Mountain", "Donnie Darko", "Black Panther", "The Godfather",
    "The Shawshank Redemption", "The Empire Strikes Back", "Titanic", "Shiri", "The Lord of the Rings", "Mad Max 2", "Die Hard", "Pinnochio",
    "Man with a Movie Camera", "Mirror", "Viridiana", "The Executioner", "Anatha Rathiriya", "Pura Handa Kaluwara", "Close Up", "The Commitments",
    "The Quiet Girl", "Giv'at Halfon Eina Ona", "Avanti Popolo", "Bicycle Thieves", "The Phantom Carriage", "Persona", "Rocky", "Superman", "The Dark Knight",
    "Himala", "Inception", "Avatar", "Pulp Fiction", "The Matrix", "Forrest Gump", "Jurrasic Park"
  ];

  constructor(private _http: HttpClient, private _localStorageService: LocalStorageService, @Inject(DOCUMENT) private _document: Document) {
    this.windowWidth = window.innerWidth;
  }

  @HostListener("window:resize", ["$event.target.innerWidth"])
  onResize(width: number) {
    this.windowWidth = width;
  }

  ngOnInit(): void {
    this.isThereStorage();
  }

  navigateToHome() {
    this._document.location.href = "https://frontenddevelopment.tech/";
  }

  isThereStorage() {
    const storage = this._localStorageService.getData("omdb");
    if (storage != "") {
      const parsed = JSON.parse(storage);
      this.dataArr = parsed[0];
    } else {
      this.generateMovies();
    }
    this.removeDuplicates();
    console.log(this.dataArr);
  }

  removeDuplicates() {
    // Used as index in the modified string
    let result = "";
    let seen = new Set();

    // Traverse through all characters
    for (let i = 0; i < this.dataArr.length; i++) {
      let char = this.dataArr[i];

      // Check if s[i] is present before it
      if (!seen.has(char)) {
        result += char;
        seen.add(char);
      }
    }

    return result;
  }

  generateMovies() {
    const randomMovies = this.getRandomMovies(8);
    Promise.all(randomMovies.map((movie: string) => this.fetchMultipleFlicks(movie)))
      .then((results) => {
        console.log(results);
      })
      .catch((error) => {
        console.error("Error fetching movies:", error);
      });
  }

  // Helper function to get 8 random movies
  getRandomMovies(count: number) {
    const shuffledMovies = this.randomMovies.sort(() => 0.5 - Math.random());
    return shuffledMovies.slice(0, count);
  }

  // prettier-ignore
  fetchMultipleFlicks(movie: string) {
    this._http.get<Movie>(this.baseUrl + movie + this.key).pipe(takeUntil(this.unsubscribe$))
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
  }

  fetchResults(movie?: string, year?: number) {
    if (this.titleQuery) {
      movie = this.title!.nativeElement.value;
    }

    if (this.year) {
      year = this.yearQuery = this.year!.nativeElement.value;
    }

    this._http
      .get<Movie>(this.baseUrl + movie + "&y=" + year + this.key)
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
    this.removeDuplicates();
  }

  previousFlick() {
    this.currentMovie > 0 ? this.currentMovie-- : "";
  }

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
