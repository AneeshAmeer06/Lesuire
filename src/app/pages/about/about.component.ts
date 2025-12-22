import { Component } from '@angular/core';

@Component({
  selector: 'app-about-page',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutPageComponent {
  aboutText1 = 'Welcome to Leisure X Holidays, your trusted partner in creating unforgettable travel experiences. With years of expertise in the tourism industry, we specialize in crafting customized tour packages tailored to your preferences and budget.';
  
  aboutText2 = 'Our mission is to make international and domestic travel accessible, affordable, and extraordinary for everyone. We handle all the details – accommodation, transportation, sightseeing, and travel insurance – so you can focus on enjoying your adventure.';

  features = [
    { icon: '🌍', title: 'Global Destinations', description: 'Access to 50+ destinations worldwide' },
    { icon: '💰', title: 'Best Price Guarantee', description: 'Competitive rates with exclusive discounts' },
    { icon: '👥', title: '24/7 Customer Support', description: 'Expert help whenever you need it' },
    { icon: '✈️', title: 'Personalized Itineraries', description: 'Custom travel plans for your needs' },
    { icon: '🏆', title: 'Expert Consultants', description: '10+ years industry experience' },
    { icon: '🔐', title: 'Safe & Secure', description: 'Travel insurance and secure bookings' }
  ];

  values = [
    { icon: '⭐', title: 'Excellence', description: 'Delivering exceptional quality in every detail' },
    { icon: '🤝', title: 'Trust & Integrity', description: 'Honest communication and transparent pricing' },
    { icon: '💡', title: 'Innovation', description: 'Creating unique and memorable experiences' },
    { icon: '❤️', title: 'Passion', description: 'We genuinely love what we do' }
  ];

  teamMembers = [
    { name: 'Arun Kumar', position: 'Founder & Travel Expert', icon: '👨‍💼', experience: '12+ years' },
    { name: 'Priya Sharma', position: 'Lead Travel Consultant', icon: '👩‍💼', experience: '8+ years' },
    { name: 'Raj Patel', position: 'Customer Experience Manager', icon: '👨‍💼', experience: '7+ years' },
    { name: 'Neha Singh', position: 'Destination Specialist', icon: '👩‍💼', experience: '6+ years' }
  ];

  milestones = [
    { year: '2015', event: 'Founded Leisure X Holidays', description: 'Started with a passion for travel' },
    { year: '2017', event: '10,000+ Happy Customers', description: 'Reached our first major milestone' },
    { year: '2020', event: 'Expanded to 50+ Destinations', description: 'Grew our global reach' },
    { year: '2024', event: '50,000+ Travelers Served', description: 'Celebrating success and growth' }
  ];

  testimonials = [
    { name: 'Rajesh Kumar', location: 'Mumbai, India', text: 'Leisure X Holidays made my family vacation absolutely magical. Their attention to detail was impeccable!', rating: 5 },
    { name: 'Sarah Johnson', location: 'London, UK', text: 'Best travel agency I\'ve worked with. The team is professional, friendly, and incredibly helpful.', rating: 5 },
    { name: 'Maria Garcia', location: 'Barcelona, Spain', text: 'They took care of everything. I just had to enjoy my adventure. Highly recommended!', rating: 5 }
  ];
}

