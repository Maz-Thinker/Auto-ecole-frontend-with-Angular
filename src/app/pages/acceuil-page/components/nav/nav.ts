import { Component, HostListener, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class Nav {
  isMobile = false;
  menuOpen = false;

  // Méthode SIMPLE et SÛRE pour scroller
  goTo(sectionId: string) {
    // Fermer le menu sur mobile
    this.closeMenu();
    
    // Scroller vers la section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',  // Animation fluide
        block: 'start'       // Aligner en haut
      });
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('window:resize')
  onResize() {
    this.checkIfMobile();
  }

  checkIfMobile() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) {
      this.menuOpen = false;
    }
  }

  ngOnInit() {
    this.checkIfMobile();
  }


  /*logout */
  router=inject(Router);
  logOut(){
    this.router.navigate(['login']);
  }
}