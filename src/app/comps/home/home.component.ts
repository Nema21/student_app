import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title: string = 'Student App';
  version: number = 1.0;
  isLive: boolean = true;
  description: string = 'This application demonstrate Angular fundamentals';
}
