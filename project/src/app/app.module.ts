import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { WindowRef } from "./windowRef";
import { provideHttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AppRoutingModule, routerComponents } from "./app-routing.module";
import { DatePickerComponent } from "./components/date-picker/date-picker.component";
import { MobileMenuComponent } from "./components/mobile-menu/mobile-menu.component";
import { MenuItemsComponent } from "./components/menu-items/menu-items.component";

@NgModule({
  declarations: [AppComponent, routerComponents, DatePickerComponent],
  bootstrap: [AppComponent],
  imports: [CommonModule, BrowserModule, RouterModule, AppRoutingModule, MobileMenuComponent, MenuItemsComponent],
  providers: [WindowRef, provideHttpClient()],
})
export class AppModule {}
