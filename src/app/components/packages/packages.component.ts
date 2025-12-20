import { Component, OnInit, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { TourService, Package } from '../../services/tour.service';

@Component({
  selector: 'app-packages',
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.css']
})
export class PackagesComponent implements OnInit {
  @ViewChildren('packageCard') packageCards!: QueryList<ElementRef>;
  packages: Package[] = [];
  currentSlide = 0;
  itemsPerView = 3;
  maxSlides = 0;

  constructor(private tourService: TourService) { }

  ngOnInit(): void {
    this.tourService.getPackages().subscribe(packages => {
      this.packages = packages;
      this.calculateMaxSlides();
      setTimeout(() => this.observeCards(), 100);
    });
    this.updateItemsPerView();
    window.addEventListener('resize', () => this.updateItemsPerView());
  }

  observeCards(): void {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            (entry.target as HTMLElement).classList.add('card-visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    this.packageCards.forEach(card => {
      observer.observe(card.nativeElement);
    });
  }

  updateItemsPerView(): void {
    const width = window.innerWidth;
    if (width <= 480) {
      this.itemsPerView = 1;
    } else if (width <= 768) {
      this.itemsPerView = 2;
    } else {
      this.itemsPerView = 3;
    }
    this.calculateMaxSlides();
  }

  calculateMaxSlides(): void {
    this.maxSlides = Math.max(0, this.packages.length - this.itemsPerView);
  }

  nextSlide(): void {
    if (this.currentSlide < this.maxSlides) {
      this.currentSlide++;
    }
  }

  prevSlide(): void {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  getTransformValue(): string {
    const cardWidth = 100 / this.itemsPerView;
    return `translateX(-${this.currentSlide * cardWidth}%)`;
  }

  scrollToContact(): void {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  }

  handleImageError(event: any): void {
    // Placeholder image when original fails to load
    const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e0e0e0" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="20" fill="%23666" text-anchor="middle" dy=".3em"%3EImage Not Available%3C/text%3E%3C/svg%3E';
    event.target.src = placeholderImage;
  }
}
