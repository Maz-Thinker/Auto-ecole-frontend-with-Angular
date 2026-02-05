import { Component, inject } from '@angular/core';
import { FormControl,ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService, User } from '../../services/login/login-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  router=inject(Router);
  service=inject(LoginService);

  emailControl=new FormControl('',[Validators.required,Validators.email]);
  mdpControl=new FormControl('',[Validators.required,Validators.minLength(6)]);

  /*reset */
  reset(){
    this.emailControl.setValue('');
    this.mdpControl.setValue('');
    this.controller1=false;
    this.controller2=false;
    this.controller3=false;
    this.ch1="";
    this.ch2="";
    this.ch3="";
  }

  /*login*/
  controller1=false;
  controller2=false;
  controller3=false;
  ch1="";
  ch2="";
  ch3="";

  login(){
    
    const Email=this.emailControl.value;
    const Mdp=this.mdpControl.value;

    this.controller1=this.verif1();
    this.controller2=this.verif2();

    
   
    
    if(!this.controller1 && !this.controller2 && Email && Mdp){
         const currentUser={email:Email,mdp:Mdp};
         let w=this.service.findUser(currentUser);
         if(w){
          this.router.navigate(['acceuilPage']);
         }
         else{
           this.emailControl.setValue("");
           this.mdpControl.setValue("");
           this.controller3=true;
           this.ch3="User not found";


         }

    }
    else{
           this.emailControl.setValue("");
           this.mdpControl.setValue("");
           
    }
      

  }

  /*verif email */
  verif1():boolean{
    if(this.emailControl.hasError('required')){
      this.ch1="Champ email ne doit pas etre vide";
      return true;
    }
    if(this.emailControl.hasError('email')){
      this.ch1="Format email non respecte"
      return true;
    }
    else{
      return false;
    }
  }

  /*verif password */
  verif2():boolean{
    if(this.mdpControl.hasError('required')){
      this.ch2="Champ mot de passe ne doit pas etre vide";
      return true;
    }
    
    else{
      return false;
    }
  }

  /*sign up */
  signUp(){
    this.router.navigate(['signUp']);
  }

}
