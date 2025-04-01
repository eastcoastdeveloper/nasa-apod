import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { WindowRef } from "./windowRef";
import { provideHttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common";
import { RouterLink, RouterModule } from "@angular/router";
import { AppRoutingModule, routerComponents } from "./app-routing.module";
import { DatePickerComponent } from "./components/date-picker/date-picker.component";
import { MobileMenuComponent } from "./components/mobile-menu/mobile-menu.component";
import { MenuItemsComponent } from "./components/menu-items/menu-items.component";
import { WebDesignComponent } from "./components/web-design/web-design.component";
import { FivePageWebsiteComponent } from "./components/five-page-website/five-page-website.component";
import { WordpressWebsiteComponent } from "./components/wordpress-website/wordpress-website.component";
import { SinglePageAppComponent } from "./components/single-page-app/single-page-app.component";
import { ComponentsComponent } from "./components/components/components.component";
import { AnimationComponent } from "./components/animation/animation.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { EnterpriseWebAppComponent } from "./components/enterprise-web-app/enterprise-web-app.component";
import { ScriptsComponent } from "./components/scripts/scripts.component";
import { ConsultingComponent } from "./components/consulting/consulting.component";
import { OtherComponent } from "./components/other/other.component";

@NgModule({
  declarations: [
    AppComponent,
    routerComponents,
    DatePickerComponent,
    WebDesignComponent,
    FivePageWebsiteComponent,
    WordpressWebsiteComponent,
    SinglePageAppComponent,
    ComponentsComponent,
    AnimationComponent,
    DashboardComponent,
    EnterpriseWebAppComponent,
    ScriptsComponent,
    ConsultingComponent,
    OtherComponent,
  ],
  bootstrap: [AppComponent],
  imports: [CommonModule, BrowserModule, RouterModule, RouterLink, AppRoutingModule, MobileMenuComponent, MenuItemsComponent],
  providers: [WindowRef, provideHttpClient()],
})
export class AppModule {}
