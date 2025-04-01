import { NgModule } from "@angular/core";
import { PreloadAllModules, RouterModule, Routes } from "@angular/router";
import { NasaComponent } from "./components/nasa/nasa.component";
import { OmdbComponent } from "./components/omdb/omdb.component";
import { CountriesComponent } from "./components/countries/countries.component";
import { WeatherComponent } from "./components/weather/weather.component";
import { ServicesComponent } from "./components/services/services.component";

const routes: Routes = [
  { path: "", redirectTo: "nasa-photo-of-the-day", pathMatch: "full" },
  {
    path: "nasa-photo-of-the-day",
    component: NasaComponent,
  },
  {
    path: "omdb-app",
    component: OmdbComponent,
  },
  {
    path: "services",
    component: ServicesComponent,
  },
  {
    path: "countries-metrics",
    component: CountriesComponent,
  },
  {
    path: "weather-app",
    component: WeatherComponent,
  },
  {
    path: "**",
    redirectTo: "nasa-photo-of-the-day",
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}

export const routerComponents = [NasaComponent, OmdbComponent, WeatherComponent, CountriesComponent, ServicesComponent];
