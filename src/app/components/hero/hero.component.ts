import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  heroTitle = 'Your Gateway to Unforgettable Adventures';
  heroSubtitle = 'Explore the world\'s most beautiful destinations with Leisure X Holidays';
  images: string[] = [
    'assets/hero/WhatsApp%20Image%202025-12-21%20at%203.20.46%20AM.jpeg',
    'assets/hero/WhatsApp%20Image%202025-12-21%20at%203.22.10%20AM.jpeg',
    'assets/hero/WhatsApp%20Image%202025-12-21%20at%203.27.22%20AM.jpeg',
    'assets/hero/WhatsApp%20Image%202025-12-21%20at%203.27.23%20AM.jpeg'
  ];
  currentIndex = 0;
  previousIndex = 0;
  private slideTimer?: any;

  constructor(private router: Router) { }

  ngOnInit(): void {
    // start automatic slideshow
    this.startSlideshow();
  }

  ngOnDestroy(): void {
    this.stopSlideshow();
  }

  private startSlideshow(): void {
    this.slideTimer = setInterval(() => {
        this.previousIndex = this.currentIndex;
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        // Clear previousIndex after animation duration to remove .previous class
        setTimeout(() => {
          this.previousIndex = this.currentIndex;
        }, 1100); // match CSS animation duration
    }, 5000);
  }

  private stopSlideshow(): void {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = undefined;
    }
  }

  scrollToPackages(): void {
    const element = document.querySelector('#packages');
    element?.scrollIntoView({ behavior: 'smooth' });
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }
}
