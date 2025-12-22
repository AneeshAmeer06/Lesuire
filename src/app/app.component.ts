import { Component, OnInit } from '@angular/core';
import { Router, NavigationStart, NavigationEnd } from '@angular/router';
import { LoaderService } from './services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Leisure X Holidays';
  isLoading$ = this.loaderService.isLoading$;

  constructor(
    private loaderService: LoaderService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Show loader on initial page load for 2 seconds
    this.loaderService.show();
    setTimeout(() => {
      this.loaderService.hide();
    }, 2000);

    // Show loader on navigation
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loaderService.show();
      } else if (event instanceof NavigationEnd) {
        setTimeout(() => {
          this.loaderService.hide();
        }, 300);
      }
    });
  }
}
