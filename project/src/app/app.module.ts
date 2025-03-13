import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { CalendarComponent } from "./components/date-picker/date-picker.component";
import { WindowRef } from "./windowRef";
import { NasaHeaderComponent } from "./components/header/header.component";
import { NasaSearchComponent } from "./components/seachbar/search.component";
import { NasaPhotoBodyComponent } from "./components/photo-body/photo-body.component";
import { provideHttpClient } from "@angular/common/http";

@NgModule({
  declarations: [AppComponent, CalendarComponent, NasaHeaderComponent, NasaSearchComponent, NasaPhotoBodyComponent],
  bootstrap: [AppComponent],
  imports: [BrowserModule],
  providers: [WindowRef, provideHttpClient()],
})
export class AppModule {}
