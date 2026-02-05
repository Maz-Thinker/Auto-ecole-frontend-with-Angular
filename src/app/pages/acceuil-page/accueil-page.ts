import { Component, inject } from '@angular/core';
import { Nav } from "./components/nav/nav";
import { Acceuil } from "./components/acceuil/acceuil";
import { ServiceCard } from "./components/service-card/service-card";
import { Packetna } from "./components/packetna/packetna";
import { Contact } from "./components/contact/contact";
import { Apropos } from "./components/apropos/apropos";
import { Router } from '@angular/router';

@Component({
  selector: 'app-accueil-page',
  imports: [Nav, Acceuil, Packetna, Contact, Apropos],
  templateUrl: './accueil-page.html',
  styleUrl: './accueil-page.css',
})
export class AccueilPage {
  

}
