import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  heroTitle = 'Your Gateway to Unforgettable Adventures';
  heroSubtitle = 'Explore the world\'s most beautiful destinations with Leisure X Holidays';

  constructor() { }

  scrollToPackages(): void {
    const element = document.querySelector('#packages');
    element?.scrollIntoView({ behavior: 'smooth' });
  }
}
