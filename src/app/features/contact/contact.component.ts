import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary/5 via-white to-accent/5 border-b border-gray-100">
      <div class="page-container section-padding text-center">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">Get in Touch</span>
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">We'd love to hear from you</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">Have a question about a product, need help with an order, or just want to say hello? We're here to help.</p>
      </div>
    </section>

    <section class="section-padding">
      <div class="page-container">
        <div class="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <!-- Form -->
          <div class="lg:col-span-2">
            <div class="card p-6 md:p-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-5">
                <div class="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <input id="name" type="text" formControlName="name" class="input-field" placeholder="John Doe">
                    @if (contactForm.get('name')?.invalid && contactForm.get('name')?.touched) {
                      <p class="text-xs text-error mt-1">Name is required</p>
                    }
                  </div>
                  <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                    <input id="email" type="email" formControlName="email" class="input-field" placeholder="john@example.com">
                    @if (contactForm.get('email')?.invalid && contactForm.get('email')?.touched) {
                      <p class="text-xs text-error mt-1">Valid email is required</p>
                    }
                  </div>
                </div>
                <div>
                  <label for="subject" class="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                  <select id="subject" formControlName="subject" class="select-field">
                    <option value="" disabled>Select a subject</option>
                    @for (opt of subjectOptions; track opt.value) {
                      <option [value]="opt.value">{{opt.label}}</option>
                    }
                  </select>
                  @if (contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched) {
                    <p class="text-xs text-error mt-1">Please select a subject</p>
                  }
                </div>
                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea id="message" formControlName="message" rows="5" class="textarea-field" placeholder="How can we help you?"></textarea>
                  @if (contactForm.get('message')?.invalid && contactForm.get('message')?.touched) {
                    <p class="text-xs text-error mt-1">Message is required (minimum 10 characters)</p>
                  }
                </div>
                <button type="submit" [disabled]="contactForm.invalid || submitted" class="btn-primary w-full sm:w-auto">
                  @if (submitted) {
                    <span class="flex items-center gap-2"><span class="material-icons text-lg">check</span> Message Sent!</span>
                  } @else {
                    <span class="flex items-center gap-2">Send Message <span class="material-icons text-lg">send</span></span>
                  }
                </button>
              </form>
            </div>
          </div>

          <!-- Info Sidebar -->
          <div class="space-y-6">
            @for (info of contactInfo; track info.label) {
              <div class="card p-5 flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                  <span class="material-icons text-white">{{info.icon}}</span>
                </div>
                <div>
                  <h3 class="text-sm font-semibold text-gray-900 mb-1">{{info.label}}</h3>
                  @for (line of info.lines; track line) {
                    <p class="text-sm text-gray-500">{{line}}</p>
                  }
                </div>
              </div>
            }

            <!-- Map Placeholder -->
            <div class="card overflow-hidden">
              <div class="aspect-[16/9] bg-gray-100 flex items-center justify-center">
                <div class="text-center">
                  <span class="material-icons text-4xl text-gray-300 mb-2">map</span>
                  <p class="text-sm text-gray-400">Map Loading...</p>
                </div>
              </div>
            </div>

            <!-- Social -->
            <div class="card p-5">
              <h3 class="text-sm font-semibold text-gray-900 mb-3">Follow Us</h3>
              <div class="flex gap-3">
                <a href="#" class="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-primary/10 transition-all group" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" class="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-primary/10 transition-all group" aria-label="X">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" class="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-primary/10 transition-all group" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a href="#" class="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-primary/10 transition-all group" aria-label="YouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`:host { display: contents; }`]
})
export default class ContactComponent {
  private fb = inject(FormBuilder);
  submitted = false;

  subjectOptions = [
    { value: 'order', label: 'Order Inquiry' },
    { value: 'shipping', label: 'Shipping Question' },
    { value: 'returns', label: 'Returns & Refunds' },
    { value: 'product', label: 'Product Question' },
    { value: 'support', label: 'Technical Support' },
    { value: 'feedback', label: 'Feedback & Suggestions' },
    { value: 'other', label: 'Other' },
  ];

  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  contactInfo = [
    {
      icon: 'location_on',
      label: 'Our Location',
      lines: ['123 Tech Street, Suite 400', 'San Francisco, CA 94105'],
    },
    {
      icon: 'phone',
      label: 'Phone',
      lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
    },
    {
      icon: 'mail',
      label: 'Email',
      lines: ['support@phonehub.com', 'press@phonehub.com'],
    },
    {
      icon: 'schedule',
      label: 'Business Hours',
      lines: ['Mon - Fri: 8:00 AM - 8:00 PM', 'Sat - Sun: 10:00 AM - 6:00 PM'],
    },
  ];

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.submitted = true;
    }
  }
}
