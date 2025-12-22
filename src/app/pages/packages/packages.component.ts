import { Component, OnInit } from '@angular/core';
import { TourService, Package } from '../../services/tour.service';

@Component({
  selector: 'app-packages-page',
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.css']
})
export class PackagesPageComponent implements OnInit {
  packages: Package[] = [];

  constructor(private tourService: TourService) {}

  ngOnInit(): void {
    this.tourService.getPackages().subscribe(packages => {
      this.packages = packages;
    });
  }

  handleImageError(event: any): void {
    // Handle image loading errors
  }
}
