import { Component, OnInit } from '@angular/core';
import { TourService, GalleryItem } from '../../services/tour.service';

@Component({
  selector: 'app-gallery-page',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryPageComponent implements OnInit {
  galleryItems: GalleryItem[] = [];
  selectedItem: GalleryItem | null = null;
  selectedIndex: number = -1;
  hoverTimeout: any;

  constructor(private tourService: TourService) {}

  ngOnInit(): void {
    this.tourService.getGallery().subscribe(items => {
      this.galleryItems = items;
    });
  }

  openImageOnHover(item: GalleryItem, index: number): void {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      this.selectedItem = item;
      this.selectedIndex = index;
    }, 300);
  }

  closeImage(): void {
    this.selectedItem = null;
    this.selectedIndex = -1;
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

  handleImageError(event: any): void {
    // Handle image loading errors
  }
}
