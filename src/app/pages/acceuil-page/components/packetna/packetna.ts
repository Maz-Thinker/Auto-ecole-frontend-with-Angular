import { Component, inject, Inject } from '@angular/core';
import { Pack, ServicePacket } from '../../../../services/acceuil-page/service-packet';
import { ServiceCard } from "../service-card/service-card";

@Component({
  selector: 'app-packetna',
  imports: [ServiceCard],
  templateUrl: './packetna.html',
  styleUrl: './packetna.css',
})
export class Packetna {
      
      service=inject(ServicePacket);
      nosPacks:Pack[]=this.service.returnAll();

      /*supp avec outptut */
      delete(P:Pack){
        this.service.deletePacks(P);
        this.nosPacks=this.service.returnAll();

      }
}
