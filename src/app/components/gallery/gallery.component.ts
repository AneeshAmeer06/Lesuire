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

  constructor(private tourService: TourService) { }

  ngOnInit(): void {
    this.tourService.getGallery().subscribe(items => {
      this.galleryItems = items;
      setTimeout(() => this.observeGalleryItems(), 100);
    });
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
    
    // Open image after 300ms delay on hover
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
    // Placeholder image when original fails to load
    const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="600"%3E%3Crect fill="%23e0e0e0" width="600" height="600"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="24" fill="%23666" text-anchor="middle" dy=".3em"%3EImage Not Available%3C/text%3E%3C/svg%3E';
    event.target.src = placeholderImage;
  }
}
