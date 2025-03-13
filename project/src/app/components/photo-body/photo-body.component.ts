import { ChangeDetectorRef, Component, OnDestroy, OnInit } from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { GlobalFeaturesService } from "src/app/services/global-features.service";
import { NasaSearchService } from "../../services/nasa.service";

@Component({
  selector: "app-photo-body",
  templateUrl: "photo-body.component.html",
  styleUrls: ["photo-body.component.scss"],
  standalone: false,
})
export class NasaPhotoBodyComponent implements OnInit, OnDestroy {
  private unsubscribe$ = new Subject<void>();
  categoryMenuStatus: boolean | undefined;
  fullExplanation: boolean = false;
  datePickerStatus: boolean | undefined;
  explanation?: string = "";
  searchQuery: any[] = [];
  backgroundImage: string | undefined;
  result: any[] = [];
  videoURL: string | undefined;
  mediaType?: string;

  constructor(private _nasa: NasaSearchService, private _cd: ChangeDetectorRef, private _globalFeatures: GlobalFeaturesService) {}

  ngOnInit(): void {
    this._nasa.mediaSource$.pipe(takeUntil(this.unsubscribe$)).subscribe((currentVal: any) => {
      console.log(currentVal);

      this.explanation = currentVal.explanation;
      this.backgroundImage = currentVal.url;
      this.mediaType = currentVal.media_type;
      this.mediaType === "video" ? this.createURL(currentVal) : "";
      Object.keys(currentVal).length > 0 ? this.result.push(currentVal) : "";
      console.log(this.backgroundImage);
    });

    this._nasa.dataPickerCurrentVal.pipe(takeUntil(this.unsubscribe$)).subscribe((currentVal) => {
      console.log(currentVal);
      this.datePickerStatus = currentVal;
    });

    this._globalFeatures.categoryNavigationMenu$.pipe(takeUntil(this.unsubscribe$)).subscribe((val) => {
      val ? (this.fullExplanation = false) : "";
    });
  }

  createURL(val: any) {
    const url = val.url;
    const startStr = url.search("embed");
    const endStr = url.search("/?rel");
    this.videoURL = url.slice(startStr + 6, endStr - 1);
  }

  getUrl() {
    return "url('" + this.backgroundImage + "')";
  }

  closeCalendar() {
    this._nasa.changeDatePickerVal(false);
  }

  showText() {
    this.fullExplanation = !this.fullExplanation;
    this._nasa.changeDatePickerVal(false);
  }

  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
