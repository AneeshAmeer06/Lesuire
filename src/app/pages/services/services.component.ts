import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {
  services = [
    {
      icon: '📋',
      title: 'Visa Assistance',
      description: 'Expert guidance and support for visa applications to multiple countries. We handle documentation, application processing, and follow-ups to ensure smooth approval.',
      details: ['Document Verification', 'Application Guidance', 'Interview Preparation', 'Approval Follow-up']
    },
    {
      icon: '✈️',
      title: 'Flight Tickets',
      description: 'Best deals on domestic and international flights. Book with confidence with our competitive pricing and flexible booking options.',
      details: ['Domestic Flights', 'International Flights', 'Best Price Guarantee', 'Flexible Cancellation']
    },
    {
      icon: '💱',
      title: 'Foreign Money Exchange',
      description: 'Convenient currency exchange services at competitive rates. Get the best value for your money before traveling.',
      details: ['Competitive Rates', 'Multiple Currencies', 'Quick Processing', 'Travel Cards']
    },
    {
      icon: '🚗',
      title: 'Premium Car Rentals',
      description: 'Luxury and comfort car rental services for your travel needs. Professional drivers and well-maintained fleet.',
      details: ['Sedan & SUVs', 'Professional Drivers', 'Airport Pickup', 'Flexible Rental Terms']
    },
    {
      icon: '🚌',
      title: 'Bus Services',
      description: 'Comfortable and affordable bus travel for group tours. Premium coaches with modern amenities for safe journeys.',
      details: ['Long Distance Routes', 'Group Bookings', 'Modern Coaches', 'Safety First']
    },
    {
      icon: '🚕',
      title: 'Cab Service',
      description: 'On-demand cab service for local travel. Safe, reliable, and affordable transportation at your convenience.',
      details: ['24/7 Availability', 'Trained Drivers', 'Transparent Pricing', 'GPS Tracking']
    },
    {
      icon: '🏖️',
      title: 'Domestic & International Tours',
      description: 'Customized tour packages to explore beautiful destinations across India and the world. All-inclusive travel solutions.',
      details: ['Customized Itineraries', 'All-Inclusive Packages', 'Expert Guides', 'Best Accommodations']
    },
    {
      icon: '⛵',
      title: 'House Boat Stays',
      description: 'Unique luxury experiences on backwaters. Premium houseboat accommodation with world-class amenities.',
      details: ['Luxury Houseboats', 'Backwater Tours', 'All Meals Included', 'Scenic Views']
    },
    {
      icon: '🎉',
      title: 'Event Management',
      description: 'Complete event planning and management services. From weddings to corporate events, we handle everything.',
      details: ['Wedding Planning', 'Corporate Events', 'Destination Events', 'End-to-End Coordination']
    }
  ];

  domesticDestinations = [
    { name: 'Goa', emoji: '🏖️', description: 'Beaches and nightlife' },
    { name: 'Munnar', emoji: '🏔️', description: 'Tea plantations' },
    { name: 'Thekkadi', emoji: '🦁', description: 'Wildlife sanctuary' },
    { name: 'Vagamon', emoji: '🌲', description: 'Hill station' },
    { name: 'Kumarakom', emoji: '🚣', description: 'Backwater paradise' },
    { name: 'Varkala', emoji: '🏝️', description: 'Cliff beach' },
    { name: 'Kovalam', emoji: '🌊', description: 'Beach destination' },
    { name: 'Madurai', emoji: '🛕', description: 'Temple city' },
    { name: 'Chennai', emoji: '🏙️', description: 'Coastal metro' },
    { name: 'Pondicherry', emoji: '🎨', description: 'French heritage' },
    { name: 'Ooty', emoji: '🌸', description: 'Queen of hills' },
    { name: 'Mysore', emoji: '👑', description: 'Palace city' },
    { name: 'Kodaikanal', emoji: '⛰️', description: 'Hill resort' },
    { name: 'Chettinad', emoji: '🏛️', description: 'Heritage town' },
    { name: 'Tenkasi', emoji: '🌄', description: 'Temple tourist spot' }
  ];

  internationalDestinations = [
    { name: 'Maldives', flag: '🇲🇻', description: 'Tropical paradise with pristine beaches' },
    { name: 'Bali', flag: '🇮🇩', description: 'Exotic island with temples and rice fields' },
    { name: 'Malaysia', flag: '🇲🇾', description: 'Modern cities and natural beauty' },
    { name: 'Thailand', flag: '🇹🇭', description: 'Buddhist temples and vibrant culture' },
    { name: 'Dubai', flag: '🇦🇪', description: 'Luxury shopping and desert adventures' },
    { name: 'Azerbaijan', flag: '🇦🇿', description: 'Ancient culture and oil fire mountains' },
    { name: 'Egypt', flag: '🇪🇬', description: 'Pyramids and ancient heritage' },
    { name: 'Georgia', flag: '🇬🇪', description: 'Mountains and wine country' },
    { name: 'Armenia', flag: '🇦🇲', description: 'Historic monasteries and landscapes' },
    { name: 'Kazakhstan', flag: '🇰🇿', description: 'Vast steppes and cultural blend' },
    { name: 'Vietnam', flag: '🇻🇳', description: 'Ha Long Bay and vibrant cities' },
    { name: 'Lakshadweep', flag: '🇮🇳', description: 'Island paradise with coral reefs' },
    { name: 'Andaman & Nicobar', flag: '🇮🇳', description: 'Tropical islands and beaches' }
  ];

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const section = params['section'];
      const service = params['service'];
      
      if (section === 'domestic') {
        setTimeout(() => {
          const element = document.getElementById('domestic-section');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else if (section === 'international') {
        setTimeout(() => {
          const element = document.getElementById('international-section');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else if (service) {
        setTimeout(() => {
          const element = document.getElementById('service-' + service);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    });
  }

  sanitizeTitle(title: string): string {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and');
  }
}
