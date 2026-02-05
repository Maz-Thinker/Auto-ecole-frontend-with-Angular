import { Component, inject } from '@angular/core';
import { LoginService, User } from '../../services/login/login-service';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  router=inject(Router);
  service=inject(LoginService);
  test=false;
  ch="";

  /*formControllers */

  nomControl=new FormControl('',[Validators.required]);
  prenomControl=new FormControl('',[Validators.required]);
  dateNaissanceControl=new FormControl('',[Validators.required]);//age min 16 ans
  nationaliteControl=new FormControl('',[Validators.required]);
  adresseControl=new FormControl('',[Validators.required]);
  telephoneControl=new FormControl('',[Validators.required,Validators.minLength(8),Validators.maxLength(8),Validators.pattern(/^[0-9]*$/)]);
  cinControl=new FormControl('',[Validators.required,Validators.minLength(8),Validators.maxLength(8),Validators.pattern(/^[0-9]*$/)]);
  emailControl=new FormControl('',[Validators.required,Validators.email]);
  mdpControl=new FormControl('',[Validators.required,Validators.minLength(8)]);

  
  showPassword=false;
  togglePasswordVisibility(){
      this.showPassword=!this.showPassword;
  }

  signUp(){
    if( this.nomControl.valid && this.prenomControl.valid && this.dateNaissanceControl.valid && this.nationaliteControl.valid  && this.adresseControl.valid && this.telephoneControl.valid && this.cinControl.valid && this.emailControl.valid && this.mdpControl.valid ){
      let w=this.service.existe(this.cinControl.value || "");



      
      if(w){
        this.test=true;
        this.ch="Un utilisateur pareil existe";

      }
      else{
            let user:User = {
                    nom: this.nomControl.value || '',
                    prenom: this.prenomControl.value || '',
                    dateNaissance: this.dateNaissanceControl.value || '',
                    nationalite: this.nationaliteControl.value || '',
                    adresse: this.adresseControl.value || '',
                    telephone: this.telephoneControl.value || '',
                    cin: this.cinControl.value || '',
                    email: this.emailControl.value || '',
                    mdp: this.mdpControl.value || '',
                    role:'user'
            };
            
            this.service.addUser(user);
            this.router.navigate(['login']);
      }

    }
  
    else{
      this.test=true;
      this.ch="Veuillez respecter les regles de champ";
      this.reset();

    }


  }

  reset(){
      this.nomControl.reset('');
      this.prenomControl.reset('');
      this.dateNaissanceControl.reset('');
      this.nationaliteControl.reset('');
      this.adresseControl.reset('');
      this.telephoneControl.reset('');
      this.cinControl.reset('');
      this.emailControl.reset('');
      this.mdpControl.reset('');
      

  }

  back(){
    this.router.navigate(["login"]);

  }



}
