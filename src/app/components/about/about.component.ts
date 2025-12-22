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
    { icon: '🌍', title: 'Global Destinations', description: 'Explore 50+ countries with our curated travel packages' },
    { icon: '💰', title: 'Best Price Guarantee', description: 'Competitive pricing with exclusive deals and discounts' },
    { icon: '👥', title: '24/7 Support', description: 'Expert travel consultants available around the clock' },
    { icon: '✈️', title: 'Seamless Planning', description: 'Hassle-free bookings with personalized itineraries' },
    { icon: '🏆', title: 'Award Winning', description: '10+ years of excellence in travel industry' },
    { icon: '🔐', title: 'Safe & Secure', description: 'Travel insurance and secure booking guarantee' }
  ];

  stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '50K+', label: 'Happy Travelers' },
    { number: '100+', label: 'Destinations' },
    { number: '24/7', label: 'Support' }
  ];

  constructor() { }
}
