import { Component, OnInit, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface Feature {
  icon?: string;
  iconSvg?: SafeHtml | string;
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
  features: Feature[] = [];

  private rawFeatures = [
    {
      key: 'globe',
      title: 'Worldwide Destinations',
      description: 'Explore exotic locations across the globe'
    },
    {
      key: 'dollar',
      title: 'Best Rates',
      description: 'Affordable packages without compromising quality'
    },
    {
      key: 'users',
      title: 'Expert Team',
      description: 'Professional travel consultants at your service'
    },
    {
      key: 'check',
      title: 'Customizable',
      description: 'Tailor-made packages for your preferences'
    }
  ];

  constructor(private sanitizer: DomSanitizer) { 
    this.setupFeatures();
  }

  private setupFeatures(): void {
    this.features = this.rawFeatures.map(f => ({
      title: f.title,
      description: f.description,
      iconSvg: this.sanitizer.bypassSecurityTrustHtml(this.getSvgForKey(f.key))
    }));
  }

  private getSvgForKey(key: string): string {
    // Simple, lightweight SVGs for reliable rendering
    switch (key) {
      case 'globe':
        return `
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="white" opacity="0.06"/>
            <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="white" stroke-opacity="0.9" stroke-width="1"/>
            <path d="M2 12h20M12 2c2.5 3 2.5 9 0 14M12 22c2.5-3 2.5-9 0-14" stroke="white" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;
      case 'dollar':
        return `
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 1v22" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M17 7a4 4 0 00-8 0c0 2 4 2 4 4s-4 2-4 4a4 4 0 008 0" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;
      case 'users':
        return `
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="8" cy="8" r="3" fill="white"/>
            <path d="M2 20c1-4 6-6 10-6s9 2 10 6" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="18" cy="7" r="2" fill="white" opacity="0.95"/>
          </svg>`;
      case 'check':
        return `
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="white" opacity="0.06"/>
            <path d="M6 12l4 4 8-8" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;
      default:
        return `<svg width="40" height="40" xmlns="http://www.w3.org/2000/svg"></svg>`;
    }
  }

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
