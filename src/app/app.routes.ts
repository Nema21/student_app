import { Routes } from '@angular/router';
import { ProfileComponent } from './comps/profile/profile.component';
import { RegisterComponent } from './comps/register/register.component';
import { HomeComponent } from './comps/home/home.component';
import { AboutComponent } from './comps/about/about.component';

export const routes: Routes = [
    {path: 'home', component:HomeComponent},
    {path:'profile', component:ProfileComponent},
    {path:'register', component:RegisterComponent},
    {path: 'about', component:AboutComponent},
    {path:'**',redirectTo:''}
];
