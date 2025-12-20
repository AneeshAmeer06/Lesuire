import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  aboutText1 = 'Welcome to Leisure X Holidays, your trusted partner in creating unforgettable travel experiences. With years of expertise in the tourism industry, we specialize in crafting customized tour packages tailored to your preferences and budget.';
  
  aboutText2 = 'Our mission is to make international and domestic travel accessible, affordable, and extraordinary for everyone. We handle all the details – accommodation, transportation, sightseeing, and travel insurance – so you can focus on enjoying your adventure.';

  features = [
    'Exclusive destination packages',
    'Competitive pricing',
    '24/7 customer support',
    'Personalized itineraries'
  ];

  constructor() { }
}
