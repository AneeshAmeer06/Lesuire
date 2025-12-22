import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Components
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturesComponent } from './components/features/features.component';
import { PackagesComponent } from './components/packages/packages.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { NewsletterComponent } from './components/newsletter/newsletter.component';
import { FooterComponent } from './components/footer/footer.component';

// New page components
import { AboutPageComponent } from './pages/about/about.component';
import { GalleryPageComponent } from './pages/gallery/gallery.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactPageComponent } from './pages/contact/contact.component';
import { HomePageComponent } from './pages/home/home.component';

// Utility components
import { LoaderComponent } from './components/loader/loader.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { ServicesGridComponent } from './components/services-grid/services-grid.component';

// Services
import { TourService } from './services/tour.service';
import { ContactService } from './services/contact.service';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    FeaturesComponent,
    PackagesComponent,
    GalleryComponent,
    AboutComponent,
    ContactComponent,
    NewsletterComponent,
    FooterComponent,
    AboutPageComponent,
    GalleryPageComponent,
    ServicesComponent,
    ContactPageComponent,
    HomePageComponent,
    LoaderComponent,
    ChatbotComponent,
    ServicesGridComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [TourService, ContactService],
  bootstrap: [AppComponent]
})
export class AppModule { }
