import { Component, inject, input, output } from '@angular/core';
import { Pack, ServicePacket } from '../../../../services/acceuil-page/service-packet';

@Component({
  selector: 'app-service-card',
  imports: [],
  templateUrl: './service-card.html',
  styleUrl: './service-card.css',
})
export class ServiceCard {
   
      Pack=input<Pack>();
    
      service=inject(ServicePacket);
      emetteur1=output<Pack>();
      delete() {
        const P=this.Pack();
        if(P){
          this.emetteur1.emit(P);
        }
        
      }
      update() {
      }
     

}
