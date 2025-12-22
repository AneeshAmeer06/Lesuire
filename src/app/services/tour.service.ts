import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Package {
  id: number;
  name: string;
  duration: string;
  price: string;
  description: string;
  imageId: string;
}

export interface GalleryItem {
  id: number;
  alt: string;
  imageId: string;
}

@Injectable({
  providedIn: 'root'
})
export class TourService {
  
  private packages: Package[] = [
    {
      id: 1,
      name: 'Dubai Experience',
      duration: '5N / 6D',
      price: '₹29,999',
      description: 'Explore the luxury and adventure of Dubai with premium accommodations and guided tours.',
      imageId: 'https://images.unsplash.com/photo-1512453475868-bada3e89f288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      name: 'Maldives Paradise',
      duration: '4N / 5D',
      price: '₹34,999',
      description: 'Relax in turquoise waters and white sandy beaches of the Maldives.',
      imageId: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      name: 'Kerala Backwaters',
      duration: '3N / 4D',
      price: '₹18,999',
      description: 'Experience the serene beauty of Kerala\'s backwaters and houseboat journey.',
      imageId: 'https://images.unsplash.com/photo-1506704720897-c6b0b8ef6dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 4,
      name: 'Bali Getaway',
      duration: '4N / 5D',
      price: '₹24,999',
      description: 'Discover temples, rice terraces, and beautiful beaches in Bali.',
      imageId: 'https://images.unsplash.com/photo-1537225228614-56cc894b8b4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 5,
      name: 'European Adventure',
      duration: '10N / 11D',
      price: '₹89,999',
      description: 'Visit iconic European cities including Paris, Rome, and Barcelona.',
      imageId: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 6,
      name: 'Thailand Bliss',
      duration: '4N / 5D',
      price: '₹22,999',
      description: 'Experience the vibrant culture and stunning islands of Thailand.',
      imageId: 'https://images.unsplash.com/photo-1552520514-c4cf17b72925?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ];

  private gallery: GalleryItem[] = [
    { id: 1, alt: 'Travel Destination 1', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.20.46 AM.jpeg' },
    { id: 2, alt: 'Travel Destination 2', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.22.10 AM.jpeg' },
    { id: 3, alt: 'Travel Destination 3', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.27.22 AM.jpeg' },
    { id: 4, alt: 'Travel Destination 4', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.27.23 AM.jpeg' },
    { id: 5, alt: 'Travel Destination 5', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.39 AM (1).jpeg' },
    { id: 6, alt: 'Travel Destination 6', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.39 AM (2).jpeg' },
    { id: 7, alt: 'Travel Destination 7', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.39 AM (3).jpeg' },
    { id: 8, alt: 'Travel Destination 8', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.39 AM.jpeg' },
    { id: 9, alt: 'Travel Destination 9', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.40 AM (1).jpeg' },
    { id: 10, alt: 'Travel Destination 10', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.40 AM (2).jpeg' },
    { id: 11, alt: 'Travel Destination 11', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.40 AM.jpeg' },
    { id: 12, alt: 'Travel Destination 12', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.41 AM (1).jpeg' },
    { id: 13, alt: 'Travel Destination 13', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.41 AM (2).jpeg' },
    { id: 14, alt: 'Travel Destination 14', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.41 AM.jpeg' },
    { id: 15, alt: 'Travel Destination 15', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.42 AM (1).jpeg' },
    { id: 16, alt: 'Travel Destination 16', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.42 AM (2).jpeg' },
    { id: 17, alt: 'Travel Destination 17', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.42 AM (3).jpeg' },
    { id: 18, alt: 'Travel Destination 18', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.42 AM.jpeg' },
    { id: 19, alt: 'Travel Destination 19', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.43 AM (1).jpeg' },
    { id: 20, alt: 'Travel Destination 20', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.43 AM (2).jpeg' },
    { id: 21, alt: 'Travel Destination 21', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.43 AM.jpeg' },
    { id: 22, alt: 'Travel Destination 22', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.44 AM (1).jpeg' },
    { id: 23, alt: 'Travel Destination 23', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.44 AM (2).jpeg' },
    { id: 24, alt: 'Travel Destination 24', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.44 AM.jpeg' },
    { id: 25, alt: 'Travel Destination 25', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.45 AM (1).jpeg' },
    { id: 26, alt: 'Travel Destination 26', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.45 AM (2).jpeg' },
    { id: 27, alt: 'Travel Destination 27', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.45 AM (3).jpeg' },
    { id: 28, alt: 'Travel Destination 28', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.45 AM.jpeg' },
    { id: 29, alt: 'Travel Destination 29', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.46 AM (1).jpeg' },
    { id: 30, alt: 'Travel Destination 30', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.46 AM (2).jpeg' },
    { id: 31, alt: 'Travel Destination 31', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.46 AM.jpeg' },
    { id: 32, alt: 'Travel Destination 32', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.47 AM (1).jpeg' },
    { id: 33, alt: 'Travel Destination 33', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.47 AM (2).jpeg' },
    { id: 34, alt: 'Travel Destination 34', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.47 AM.jpeg' },
    { id: 35, alt: 'Travel Destination 35', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.48 AM (1).jpeg' },
    { id: 36, alt: 'Travel Destination 36', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.48 AM (2).jpeg' },
    { id: 37, alt: 'Travel Destination 37', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.48 AM.jpeg' },
    { id: 38, alt: 'Travel Destination 38', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.49 AM (1).jpeg' },
    { id: 39, alt: 'Travel Destination 39', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.49 AM (2).jpeg' },
    { id: 40, alt: 'Travel Destination 40', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.49 AM (3).jpeg' },
    { id: 41, alt: 'Travel Destination 41', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.49 AM.jpeg' },
    { id: 42, alt: 'Travel Destination 42', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.50 AM (1).jpeg' },
    { id: 43, alt: 'Travel Destination 43', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.50 AM (2).jpeg' },
    { id: 44, alt: 'Travel Destination 44', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.50 AM.jpeg' },
    { id: 45, alt: 'Travel Destination 45', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.51 AM (1).jpeg' },
    { id: 46, alt: 'Travel Destination 46', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.51 AM (2).jpeg' },
    { id: 47, alt: 'Travel Destination 47', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.51 AM (3).jpeg' },
    { id: 48, alt: 'Travel Destination 48', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.51 AM.jpeg' },
    { id: 49, alt: 'Travel Destination 49', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.52 AM (1).jpeg' },
    { id: 50, alt: 'Travel Destination 50', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.52 AM (2).jpeg' },
    { id: 51, alt: 'Travel Destination 51', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.52 AM.jpeg' },
    { id: 52, alt: 'Travel Destination 52', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.53 AM (1).jpeg' },
    { id: 53, alt: 'Travel Destination 53', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.53 AM (2).jpeg' },
    { id: 54, alt: 'Travel Destination 54', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.53 AM.jpeg' },
    { id: 55, alt: 'Travel Destination 55', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.54 AM (1).jpeg' },
    { id: 56, alt: 'Travel Destination 56', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.54 AM (2).jpeg' },
    { id: 57, alt: 'Travel Destination 57', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.54 AM (3).jpeg' },
    { id: 58, alt: 'Travel Destination 58', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.54 AM.jpeg' },
    { id: 59, alt: 'Travel Destination 59', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.55 AM (1).jpeg' },
    { id: 60, alt: 'Travel Destination 60', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.55 AM (2).jpeg' },
    { id: 61, alt: 'Travel Destination 61', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.55 AM.jpeg' },
    { id: 62, alt: 'Travel Destination 62', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.56 AM (1).jpeg' },
    { id: 63, alt: 'Travel Destination 63', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.56 AM (2).jpeg' },
    { id: 64, alt: 'Travel Destination 64', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.56 AM.jpeg' },
    { id: 65, alt: 'Travel Destination 65', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.57 AM (1).jpeg' },
    { id: 66, alt: 'Travel Destination 66', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.57 AM.jpeg' },
    { id: 67, alt: 'Travel Destination 67', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.58 AM (1).jpeg' },
    { id: 68, alt: 'Travel Destination 68', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.58 AM (2).jpeg' },
    { id: 69, alt: 'Travel Destination 69', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.58 AM (3).jpeg' },
    { id: 70, alt: 'Travel Destination 70', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.58 AM.jpeg' },
    { id: 71, alt: 'Travel Destination 71', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.59 AM (1).jpeg' },
    { id: 72, alt: 'Travel Destination 72', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.59 AM (2).jpeg' },
    { id: 73, alt: 'Travel Destination 73', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.45.59 AM.jpeg' },
    { id: 74, alt: 'Travel Destination 74', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.00 AM (1).jpeg' },
    { id: 75, alt: 'Travel Destination 75', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.00 AM (2).jpeg' },
    { id: 76, alt: 'Travel Destination 76', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.00 AM (3).jpeg' },
    { id: 77, alt: 'Travel Destination 77', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.00 AM.jpeg' },
    { id: 78, alt: 'Travel Destination 78', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.01 AM (1).jpeg' },
    { id: 79, alt: 'Travel Destination 79', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.01 AM (2).jpeg' },
    { id: 80, alt: 'Travel Destination 80', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.01 AM (3).jpeg' },
    { id: 81, alt: 'Travel Destination 81', imageId: '/assets/hero/WhatsApp Image 2025-12-21 at 3.46.01 AM.jpeg' }
  ];

  private packagesSubject = new BehaviorSubject<Package[]>(this.packages);
  private gallerySubject = new BehaviorSubject<GalleryItem[]>(this.gallery);

  packages$ = this.packagesSubject.asObservable();
  gallery$ = this.gallerySubject.asObservable();

  constructor() { }

  getPackages(): Observable<Package[]> {
    return this.packages$;
  }

  getPackageById(id: number): Package | undefined {
    return this.packages.find(p => p.id === id);
  }

  addPackage(pkg: Package): void {
    const newPackages = [...this.packages, { ...pkg, id: this.packages.length + 1 }];
    this.packages = newPackages;
    this.packagesSubject.next(newPackages);
  }

  updatePackage(id: number, pkg: Partial<Package>): void {
    const index = this.packages.findIndex(p => p.id === id);
    if (index !== -1) {
      this.packages[index] = { ...this.packages[index], ...pkg };
      this.packagesSubject.next([...this.packages]);
    }
  }

  deletePackage(id: number): void {
    this.packages = this.packages.filter(p => p.id !== id);
    this.packagesSubject.next([...this.packages]);
  }

  getGallery(): Observable<GalleryItem[]> {
    return this.gallery$;
  }

  addGalleryItem(item: GalleryItem): void {
    const newGallery = [...this.gallery, { ...item, id: this.gallery.length + 1 }];
    this.gallery = newGallery;
    this.gallerySubject.next(newGallery);
  }
}
