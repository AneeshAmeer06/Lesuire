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
    { id: 1, alt: 'Santorini Greece - White Buildings with Blue Domes', imageId: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 2, alt: 'Bali Rice Terraces - Lush Green Landscape', imageId: 'https://images.unsplash.com/photo-1537225228614-56cc894b8b4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 3, alt: 'Maldives Underwater Coral Reef', imageId: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 4, alt: 'Swiss Alps Mountain Peak at Sunrise', imageId: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 5, alt: 'Tokyo City Lights at Night', imageId: 'https://images.unsplash.com/photo-1540959375944-7049f642e9cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 6, alt: 'Amazon Rainforest River and Wildlife', imageId: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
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
