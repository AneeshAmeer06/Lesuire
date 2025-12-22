import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services-grid',
  templateUrl: './services-grid.component.html',
  styleUrls: ['./services-grid.component.css']
})
export class ServicesGridComponent implements OnInit {
  services = [
    {
      icon: '🇮🇳',
      title: 'Domestic Destinations',
      description: 'Explore beautiful places across India with our curated domestic travel packages.',
      color: '#1967d2',
      isDestination: true,
      type: 'domestic'
    },
    {
      icon: '🌍',
      title: 'International Destinations',
      description: 'Discover amazing international destinations with complete travel assistance and support.',
      color: '#ff9800',
      isDestination: true,
      type: 'international'
    },
    {
      icon: '📋',
      title: 'Visa Assistance',
      description: 'Expert guidance for visa applications to multiple countries with document verification and approval follow-ups.',
      color: '#667eea',
      serviceId: 'visa-assistance'
    },
    {
      icon: '✈️',
      title: 'Flight Tickets',
      description: 'Best deals on domestic and international flights with flexible booking options and competitive pricing.',
      color: '#764ba2',
      serviceId: 'flight-tickets'
    },
    {
      icon: '💱',
      title: 'Money Exchange',
      description: 'Convenient foreign currency exchange at competitive rates for hassle-free travel.',
      color: '#667eea',
      serviceId: 'foreign-money-exchange'
    },
    {
      icon: '🚗',
      title: 'Premium Car Rentals',
      description: 'Luxury vehicle rental services with professional drivers and flexible terms for comfortable travel.',
      color: '#764ba2',
      serviceId: 'premium-car-rentals'
    },
    {
      icon: '🚌',
      title: 'Bus Services',
      description: 'Comfortable and affordable group bus travel with modern coaches and professional service.',
      color: '#667eea',
      serviceId: 'bus-services'
    },
    {
      icon: '🚕',
      title: 'Cab Service',
      description: 'On-demand cab service available 24/7 with trained drivers and transparent pricing.',
      color: '#764ba2',
      serviceId: 'cab-service'
    }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  viewAllServices(): void {
    this.router.navigate(['/services']);
  }

  navigateToDestinations(type: string): void {
    this.router.navigate(['/services'], { queryParams: { section: type } });
  }

  navigateToService(serviceId: string): void {
    this.router.navigate(['/services'], { queryParams: { service: serviceId } });
  }
}
