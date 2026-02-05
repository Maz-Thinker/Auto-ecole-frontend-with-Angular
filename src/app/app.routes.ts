import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { AccueilPage } from './pages/acceuil-page/accueil-page';
import { Acceuil } from './pages/acceuil-page/components/acceuil/acceuil';
import { Apropos } from './pages/acceuil-page/components/apropos/apropos';
import { Packetna } from './pages/acceuil-page/components/packetna/packetna';
import { Contact } from './pages/acceuil-page/components/contact/contact';
import { SignUp } from './pages/sign-up/sign-up';

export const routes: Routes = [
    {path:'login',component:Login},
    {path:'acceuilPage',component:AccueilPage},
    {path:'acceuilPage/acceuil',component:Acceuil},
    {path:'acceuilPage/aPropos',component:Apropos},
    {path:'acceuilPage/nosTarifs',component:Packetna},
    {path:'acceuilPage/contact',component:Contact},
    {path:'signUp',component:SignUp},
    

    {path:'',redirectTo:'login',pathMatch:'full'}
    

];
