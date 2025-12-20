import { Component, OnInit } from '@angular/core';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  currentYear: number;
  
  footerSections: FooterSection[] = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Packages', href: '/packages' },
        { label: 'Gallery', href: '/gallery' },
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' }
      ]
    },
    {
      title: 'Services',
      links: [
        { label: 'Domestic Tours', href: '#packages' },
        { label: 'International Tours', href: '#packages' },
        { label: 'Customized Packages', href: '#contact' },
        { label: 'Group Tours', href: '#contact' },
        { label: 'Honeymoon Specials', href: '#packages' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms & Conditions', href: '#' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Careers', href: '#' }
      ]
    }
  ];

  socialLinks = [
    { icon: 'fab fa-facebook-f', href: 'https://facebook.com', label: 'Facebook' },
    { icon: 'fab fa-twitter', href: 'https://twitter.com', label: 'Twitter' },
    { icon: 'fab fa-instagram', href: 'https://instagram.com', label: 'Instagram' },
    { icon: 'fab fa-whatsapp', href: 'https://wa.me/', label: 'WhatsApp' }
  ];

  constructor() {
    this.currentYear = new Date().getFullYear();
  }

  ngOnInit(): void {
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
