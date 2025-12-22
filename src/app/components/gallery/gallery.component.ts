import { Component, OnInit, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { TourService, GalleryItem } from '../../services/tour.service';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  @ViewChildren('galleryItem') galleryItemRefs!: QueryList<ElementRef>;
  galleryItems: GalleryItem[] = [];
  selectedItem: GalleryItem | null = null;
  selectedIndex: number = -1;
  hoverTimeout: any;

  // Carousel properties
  currentSlide: number = 0;
  carouselGalleryItems: GalleryItem[] = [];
  itemsPerView: number = 4;
  maxSlides: number = 0;
  isAnimating: boolean = false;

  constructor(private tourService: TourService) { }

  ngOnInit(): void {
    this.tourService.getGallery().subscribe(items => {
      this.galleryItems = items;
      this.carouselGalleryItems = items;
      this.calculateMaxSlides();
      this.updateItemsPerView();
      setTimeout(() => this.observeGalleryItems(), 100);
    });
    
    // Update carousel on window resize
    window.addEventListener('resize', () => {
      this.updateItemsPerView();
      this.calculateMaxSlides();
    });
  }

  updateItemsPerView(): void {
    const width = window.innerWidth;
    if (width <= 480) {
      this.itemsPerView = 1; // Mobile: 1 item
    } else if (width <= 600) {
      this.itemsPerView = 2; // Small tablet: 2 items
    } else if (width <= 768) {
      this.itemsPerView = 3; // Tablet: 3 items
    } else {
      this.itemsPerView = 4; // Desktop: 4 items
    }
  }

  calculateMaxSlides(): void {
    this.maxSlides = Math.max(0, this.carouselGalleryItems.length - this.itemsPerView);
  }

  getCarouselTransform(): string {
    const offset = this.currentSlide * (100 / this.itemsPerView);
    return `translateX(-${offset}%)`;
  }

  nextSlide(): void {
    if (this.currentSlide < this.maxSlides && !this.isAnimating) {
      this.isAnimating = true;
      this.currentSlide++;
      setTimeout(() => {
        this.isAnimating = false;
      }, 500);
    }
  }

  prevSlide(): void {
    if (this.currentSlide > 0 && !this.isAnimating) {
      this.isAnimating = true;
      this.currentSlide--;
      setTimeout(() => {
        this.isAnimating = false;
      }, 500);
    }
  }

  observeGalleryItems(): void {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            (entry.target as HTMLElement).classList.add('item-visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    document.querySelectorAll('.gallery-item').forEach(item => {
      observer.observe(item);
    });
  }

  openImageOnHover(item: GalleryItem, index: number): void {
    // Clear any pending timeout
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      this.selectedItem = item;
      this.selectedIndex = index;
      document.body.style.overflow = 'hidden';
    }, 300);
  }

  closeImageOnLeave(): void {
    // Close if mouse leaves the item after 500ms
    this.hoverTimeout = setTimeout(() => {
      this.selectedItem = null;
      this.selectedIndex = -1;
      document.body.style.overflow = 'auto';
    }, 500);
  }

  cancelClose(): void {
    // Cancel the close timeout when hovering over the modal
    clearTimeout(this.hoverTimeout);
  }

  closeImage(): void {
    this.selectedItem = null;
    this.selectedIndex = -1;
    document.body.style.overflow = 'auto';
    clearTimeout(this.hoverTimeout);
  }

  nextImage(): void {
    if (this.selectedIndex < this.galleryItems.length - 1) {
      this.selectedIndex++;
      this.selectedItem = this.galleryItems[this.selectedIndex];
    }
  }

  prevImage(): void {
    if (this.selectedIndex > 0) {
      this.selectedIndex--;
      this.selectedItem = this.galleryItems[this.selectedIndex];
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeImage();
    } else if (event.key === 'ArrowRight') {
      this.nextImage();
    } else if (event.key === 'ArrowLeft') {
      this.prevImage();
    }
  }

  handleImageError(event: any): void {
    // Use a simple gray background instead of placeholder service
    event.target.style.backgroundColor = '#e0e0e0';
    event.target.style.backgroundImage = 'linear-gradient(45deg, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%, #ddd), linear-gradient(45deg, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%, #ddd)';
    event.target.style.backgroundSize = '20px 20px';
    event.target.style.backgroundPosition = '0 0, 10px 10px';
  }
}
