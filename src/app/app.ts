import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from "./pages/acceuil-page/components/nav/nav";
import { Acceuil } from "./pages/acceuil-page/components/acceuil/acceuil";
import { AccueilPage } from "./pages/acceuil-page/accueil-page";
import { Packetna } from "./pages/acceuil-page/components/packetna/packetna";
import { ServiceCard } from "./pages/acceuil-page/components/service-card/service-card";
import { Login } from "./pages/login/login";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, Acceuil, AccueilPage, Packetna, ServiceCard, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('autoecole-frontend');
}
