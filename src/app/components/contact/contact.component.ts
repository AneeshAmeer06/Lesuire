import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService, ContactMessage, ContactInfo } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  contactInfo!: ContactInfo;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) { }

  getInstagramLink(): string | null {
    return this.contactService.getInstagramLink();
  }

  ngOnInit(): void {
    this.initializeForm();
    this.contactInfo = this.contactService.getContactInfo();
  }

  initializeForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    const message: ContactMessage = this.contactForm.value;
    this.contactService.submitMessage(message).subscribe(
      (response: any) => {
        if (response.mailtoLink) {
          window.location.href = response.mailtoLink;
        }
        this.contactForm.reset();
        this.submitted = false;
        alert('Thank you for contacting us! We will respond shortly.');
      },
      (error: any) => {
        alert('Error submitting form. Please try again.');
      }
    );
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
}
