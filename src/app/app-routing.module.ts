import { NgModule } from "@angular/core";
import { PreloadAllModules, RouterModule, Routes } from "@angular/router";
import { NasaComponent } from "./components/nasa/nasa.component";

const routes: Routes = [
  { path: "", redirectTo: "services", pathMatch: "full" },
  {
    path: "nasa-photo-of-the-day",
    component: NasaComponent,
  },
  {
    path: "**",
    redirectTo: "nasa-photo-of-the-day",
  },
];

export const routingComponents = [NasaComponent];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
