import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent {
    name: string='Amiten, Levie';
    email: string='20240106@s.ubaguio.edu';
    age: number=21;
    course: string='BSIT';
    school: string='University Of Baguio';
}

