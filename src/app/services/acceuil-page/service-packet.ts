import { Injectable } from '@angular/core';

export interface Pack {
  titre: string;
  description: string;
  prix: string;
}
@Injectable({
  providedIn: 'root',
})
export class ServicePacket {
 

  NosPacks: Pack[] = [
  {
    titre: 'Pack Chakeb 3al Code',
    description: 'Apprendre le code avec une durée illimitée de cours et d’exercices.',
    prix: '300 DT'
  },
  {
    titre: 'Pack Conduite',
    description: 'Couvre 24 heures de conduite et 8 heures de parking.',
    prix: '900 DT'
  },
  {
    titre: 'Pack El Permis Fel Maktoub',
    description: 'Cours illimités de code + 24 heures de conduite + 8 heures de parking.',
    prix: '1100 DT'
  },
  {
    titre: 'Code',
    description: 'Comprend une séance de code avec des exercices pratiques.',
    prix: '10 DT / séance'
  },
  {
    titre: 'Pack Conduite ',
    description: 'Comprend une heure de conduite ou de parking.',
    prix: '25 DT'
  }
];


  addPacks(el: Pack) {
    this.NosPacks.push(el);
  }

  deletePacks(el1: Pack) {
    this.NosPacks = this.NosPacks.filter(
      el => el.titre !== el1.titre
    );
  }

  updatePacks(el1: Pack) {
    const index = this.NosPacks.findIndex(
      el => el.titre === el1.titre
    );

    if (index !== -1) {
      this.NosPacks[index] = el1;
    }
  }

  returnAll() {
    return this.NosPacks;
  }
}


