import { Component, OnInit, ViewChildren, QueryList, ElementRef } from '@angular/core';

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.css']
})
export class FeaturesComponent implements OnInit {
  @ViewChildren('featureCard') featureCards!: QueryList<ElementRef>;
  features: Feature[] = [
    {
      icon: 'fas fa-globe',
      title: 'Worldwide Destinations',
      description: 'Explore exotic locations across the globe'
    },
    {
      icon: 'fas fa-dollar-sign',
      title: 'Best Rates',
      description: 'Affordable packages without compromising quality'
    },
    {
      icon: 'fas fa-users',
      title: 'Expert Team',
      description: 'Professional travel consultants at your service'
    },
    {
      icon: 'fas fa-check-circle',
      title: 'Customizable',
      description: 'Tailor-made packages for your preferences'
    }
  ];

  constructor() { }

  ngOnInit(): void {
    setTimeout(() => this.observeFeatures(), 100);
  }

  observeFeatures(): void {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            (entry.target as HTMLElement).classList.add('feature-visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    this.featureCards.forEach(card => {
      observer.observe(card.nativeElement);
    });
  }
}
