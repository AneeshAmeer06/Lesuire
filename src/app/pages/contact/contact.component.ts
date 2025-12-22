import { Component, OnInit } from '@angular/core';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactPageComponent implements OnInit {
  contactInfo: any;

  constructor(private contactService: ContactService) { }

  ngOnInit(): void {
    this.contactInfo = this.contactService.getContactInfo();
  }

  getWhatsAppLink(): string {
    return this.contactService.getWhatsAppLink();
  }

  getMailToLink(): string {
    return this.contactService.getMailToLink();
  }

  getTeleLink(phone: string): string {
    return this.contactService.getTeleLink(phone);
  }

  getInstagramLink(): string | null {
    return this.contactService.getInstagramLink();
  }
}
