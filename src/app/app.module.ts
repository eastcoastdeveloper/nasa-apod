import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { WindowRef } from "./windowRef";
import { provideHttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common";
import { RouterLink, RouterModule } from "@angular/router";
import { AppRoutingModule, routingComponents } from "./app-routing.module";
import { DatePickerComponent } from "./components/date-picker/date-picker.component";

import { NgxPaginationModule } from "ngx-pagination";
import { FormsModule } from "@angular/forms";

@NgModule({
  declarations: [AppComponent, routingComponents, DatePickerComponent],
  bootstrap: [AppComponent],
  imports: [CommonModule, BrowserModule, RouterModule, RouterLink, AppRoutingModule, NgxPaginationModule, FormsModule],
  providers: [WindowRef, provideHttpClient()],
})
export class AppModule {}
