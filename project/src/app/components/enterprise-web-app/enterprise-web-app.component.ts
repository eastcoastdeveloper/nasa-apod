import { Component, Input } from "@angular/core";

@Component({
  selector: "app-enterprise-web-app",
  templateUrl: "./enterprise-web-app.component.html",
  styleUrl: "../../styles/services.scss",
  standalone: false,
})
export class EnterpriseWebAppComponent {
  @Input() active: boolean = false;
}
