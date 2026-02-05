import { Injectable } from '@angular/core';

export interface User {
  // Informations personnelles
  nom: string;
  prenom: string;
  dateNaissance: string; // ou Date si tu préfères
  nationalite: string;
  adresse: string;
  
  // Informations de contact
  telephone: string;
  cin: string;
  email: string;
  
  // Sécurité
  mdp: string;
  role: "user"|"admin";
}

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  

  Users: User[] = [
  {
    nom: 'Amine',
    prenom: 'Ben Ali',
    dateNaissance: '1995-03-15',
    nationalite: 'Marocaine',
    adresse: '123 Rue Mohammed V, Casablanca',
    telephone: '0612345678',
    cin: 'AB123456',
    email: 'amine@gmail.com',
    mdp: 'abc',
    role:"admin"
  },
  {
    nom: 'Samir',
    prenom: 'Lahcen',
    dateNaissance: '1985-08-22',
    nationalite: 'Marocaine',
    adresse: '45 Avenue Hassan II, Rabat',
    telephone: '0623456789',
    cin: 'CD789012',
    email: 'moniteur.samir@autoecolekarim.com',
    mdp: 'Moniteur2024',
    role:"user"
  },
  {
    nom: 'Lina',
    prenom: 'Mansouri',
    dateNaissance: '2002-11-05',
    nationalite: 'Marocaine',
    adresse: '78 Rue des Orangers, Marrakech',
    telephone: '0634567890',
    cin: 'EF345678',
    email: 'eleve.lina@gmail.com',
    mdp: 'LinaPass123',
    role:"user"
  },
  {
    nom: 'Karim',
    prenom: 'Essaid',
    dateNaissance: '1990-06-30',
    nationalite: 'Marocaine',
    adresse: '12 Boulevard Mohamed VI, Fès',
    telephone: '0645678901',
    cin: 'GH901234',
    email: 'karim.essaid@hotmail.com',
    mdp: 'Essaid@2024',
    role:"user"
  },
  {
    nom: 'Sarah',
    prenom: 'Tunis',
    dateNaissance: '2001-04-18',
    nationalite: 'Tunisienne',
    adresse: '34 Avenue Habib Bourguiba, Tunis',
    telephone: '0656789012',
    cin: 'IJ567890',
    email: 'sarah.tunis@gmail.com',
    mdp: 'SarahTunis1',
    role:"user"
  },
  {
    nom: 'Youssef',
    prenom: 'Ben Amor',
    dateNaissance: '1998-09-12',
    nationalite: 'Marocaine',
    adresse: '56 Rue Palestine, Tanger',
    telephone: '0667890123',
    cin: 'KL234567',
    email: 'youssef.benamor@yahoo.com',
    mdp: 'Youssef2024*',
    role:"user"
  },
  {
    nom: 'Amira',
    prenom: 'Sfax',
    dateNaissance: '2000-07-25',
    nationalite: 'Tunisienne',
    adresse: '89 Rue Hédi Chaker, Sfax',
    telephone: '0678901234',
    cin: 'MN890123',
    email: 'amira.sfax@gmail.com',
    mdp: 'AmiraSfax99',
    role:"user"
  },
  {
    nom: 'Mohamed',
    prenom: 'Dhawi',
    dateNaissance: '1988-12-03',
    nationalite: 'Marocaine',
    adresse: '23 Avenue des FAR, Agadir',
    telephone: '0689012345',
    cin: 'OP456789',
    email: 'mohamed.dhawi@outlook.com',
    mdp: 'Dhawi@1234',
    role:"user"
  },
  {
    nom: 'Fatma',
    prenom: 'Masmoudi',
    dateNaissance: '1993-02-14',
    nationalite: 'Marocaine',
    adresse: '67 Rue Ibn Khaldoun, Meknès',
    telephone: '0690123456',
    cin: 'QR012345',
    email: 'fatma.masmoudi@gmail.com',
    mdp: 'FatmaM2024',
    role:"user"
  },
  {
    nom: 'Ali',
    prenom: 'Bouzid',
    dateNaissance: '1997-10-08',
    nationalite: 'Marocaine',
    adresse: '90 Boulevard Anfa, Casablanca',
    telephone: '0601234567',
    cin: 'ST678901',
    email: 'ali.bouzid@yahoo.fr',
    mdp: 'BouzidAli2024',
    role:"user"
  }
];
 

  findUser(user:any){
    const p=this.Users.findIndex(el=>el.email==user.email && el.mdp==user.mdp);
    if(p!=-1){
      return true;
    }
    else{
      return false;
    }
  }

  addUser(el:User){
    this.Users.push(el);
  }
  existe(cin:string){
    let p=this.Users.findIndex(el=>el.cin==cin);
    if(p==-1){
      return false;

    }
    else{
      return true;
    }
  }


}
