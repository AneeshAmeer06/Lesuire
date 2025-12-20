import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp?: Date;
}

export interface ContactInfo {
  phones: string[];
  emails: string[];
  address: string;
  whatsappNumber: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private contactInfo: ContactInfo = {
    phones: ['+91 98765 43210', '+91 98765 43211'],
    emails: ['info@leisurexholidays.com', 'support@leisurexholidays.com'],
    address: '123 Tourism Street, Travel City, TC 400007, India',
    whatsappNumber: '+91 98952 36817'
  };

  private messagesSubject = new BehaviorSubject<ContactMessage[]>([]);
  public messages$ = this.messagesSubject.asObservable();

  constructor() { }

  getContactInfo(): ContactInfo {
    return this.contactInfo;
  }

  updateContactInfo(info: Partial<ContactInfo>): void {
    this.contactInfo = { ...this.contactInfo, ...info };
  }

  submitMessage(message: ContactMessage): Observable<any> {
    return new Observable<any>(observer => {
      // Simulate API call
      const msg: ContactMessage = { ...message, timestamp: new Date() };
      const current = this.messagesSubject.value;
      this.messagesSubject.next([...current, msg]);
      
      // Simulate email sending
      const mailtoLink = `mailto:${this.contactInfo.emails[0]}?subject=Contact from ${encodeURIComponent(message.name)}&body=Name: ${encodeURIComponent(message.name)}%0DEmail: ${encodeURIComponent(message.email)}%0DPhone: ${encodeURIComponent(message.phone)}%0D%0DMessage:%0D${encodeURIComponent(message.message)}`;
      
      observer.next({ success: true, message: 'Message submitted successfully', mailtoLink });
      observer.complete();
    });
  }

  getMessages(): Observable<ContactMessage[]> {
    return this.messages$;
  }

  getWhatsAppLink(message?: string): string {
    const text = message || 'Hello Leisure X Holidays! I would like to know more about your packages.';
    return `https://wa.me/${this.contactInfo.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  }

  getMailToLink(email?: string, subject?: string, body?: string): string {
    const to = email || this.contactInfo.emails[0];
    const subj = subject || 'Inquiry about Leisure X Holidays';
    const msg = body || 'I am interested in your tour packages.';
    return `mailto:${to}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(msg)}`;
  }

  getTeleLink(phone?: string): string {
    return `tel:${phone || this.contactInfo.phones[0]}`;
  }
}
