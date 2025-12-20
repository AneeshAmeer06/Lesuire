import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.css']
})
export class NewsletterComponent implements OnInit {
  newsletterForm!: FormGroup;
  submitted = false;
  subscriptionMessage = '';

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() {
    return this.newsletterForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.newsletterForm.invalid) {
      return;
    }

    // Simulate form submission
    const email = this.newsletterForm.get('email')?.value;
    
    // Here you would typically call a service to submit to backend
    console.log('Newsletter subscription:', email);
    
    this.subscriptionMessage = 'Thank you for subscribing! Check your email for confirmation.';
    this.newsletterForm.reset();
    this.submitted = false;

    // Clear message after 5 seconds
    setTimeout(() => {
      this.subscriptionMessage = '';
    }, 5000);
  }
}
