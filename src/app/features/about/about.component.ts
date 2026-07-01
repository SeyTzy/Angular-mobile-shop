import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-accent/5">
      <div class="absolute inset-0 opacity-5">
        <div class="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      <div class="page-container section-padding relative">
        <div class="max-w-3xl mx-auto text-center">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">About Us</span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">Our mission is to make <span class="gradient-text">technology accessible</span> to everyone</h1>
          <p class="text-lg md:text-xl text-gray-600 leading-relaxed">At PhoneHub, we believe everyone deserves access to the best technology. Founded in 2020, we've grown from a small startup to a trusted destination for premium phones, tablets, wearables, and accessories.</p>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="section-padding border-b border-gray-100">
      <div class="page-container">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          @for (stat of stats; track stat.label) {
            <div class="text-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-sm transition-all">
              <p class="text-3xl md:text-4xl font-bold gradient-text mb-1">{{stat.value}}</p>
              <p class="text-sm text-gray-500 font-medium">{{stat.label}}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Story -->
    <section class="section-padding">
      <div class="page-container">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div class="space-y-4 text-gray-600 leading-relaxed">
              <p>PhoneHub was born from a simple idea: buying tech should be exciting, not overwhelming. Our founders, a group of tech enthusiasts, saw an opportunity to create a shopping experience that combines expert knowledge with exceptional service.</p>
              <p>What started as a small online store has grown into a trusted platform serving thousands of customers worldwide. We partner directly with leading brands like Apple, Samsung, Google, and OnePlus to bring you authentic products at competitive prices.</p>
              <p>Every product in our catalog is carefully selected, tested, and backed by our satisfaction guarantee. We're not just selling phones - we're connecting people with the technology that enhances their lives.</p>
            </div>
          </div>
          <div class="relative">
            <div class="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img src="https://picsum.photos/seed/about-story/600/450" alt="Our team at work" class="w-full h-full object-cover" loading="lazy">
            </div>
            <div class="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl gradient-bg flex items-center justify-center shadow-lg">
              <span class="material-icons text-white text-3xl">favorite</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="section-padding bg-gray-50">
      <div class="page-container">
        <div class="text-center mb-12">
          <h2 class="section-title">What We Stand For</h2>
          <p class="section-subtitle">Our core values drive everything we do</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (value of values; track value.title) {
            <div class="card p-6 text-center hover:-translate-y-1">
              <div class="w-14 h-14 mx-auto rounded-2xl gradient-bg flex items-center justify-center mb-4">
                <span class="material-icons text-white text-2xl">{{value.icon}}</span>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{value.title}}</h3>
              <p class="text-sm text-gray-500 leading-relaxed">{{value.description}}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="section-padding">
      <div class="page-container">
        <div class="text-center mb-12">
          <h2 class="section-title">Meet Our Team</h2>
          <p class="section-subtitle">Passionate people dedicated to your satisfaction</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (member of team; track member.name) {
            <div class="card p-6 text-center group hover:-translate-y-1">
              <div class="w-20 h-20 mx-auto rounded-full gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span class="text-white text-2xl font-bold">{{member.initials}}</span>
              </div>
              <h3 class="text-lg font-semibold text-gray-900">{{member.name}}</h3>
              <p class="text-sm text-primary font-medium mb-3">{{member.role}}</p>
              <p class="text-xs text-gray-500 leading-relaxed">{{member.bio}}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-gray-900">
      <div class="page-container text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Ready to find your perfect device?</h2>
        <p class="text-gray-400 mb-8 max-w-xl mx-auto">Browse our collection of premium smartphones and accessories with free shipping and 30-day returns.</p>
        <a routerLink="/shop" class="inline-flex px-8 py-3.5 rounded-xl gradient-bg text-white font-semibold hover:opacity-90 transition-all shadow-xl">Shop Now</a>
      </div>
    </section>
  `,
  styles: [`:host { display: contents; }`]
})
export default class AboutComponent {
  stats = [
    { value: '6+', label: 'Years in Business' },
    { value: '50K+', label: 'Customers Served' },
    { value: '100K+', label: 'Products Sold' },
    { value: '50+', label: 'Team Members' },
  ];

  values = [
    { icon: 'verified', title: 'Authenticity Guaranteed', description: 'Every product is 100% genuine, sourced directly from authorized distributors and manufacturers.' },
    { icon: 'local_shipping', title: 'Fast & Free Shipping', description: 'Free standard shipping on all orders. Express delivery options available for when you need it fast.' },
    { icon: 'support_agent', title: '24/7 Expert Support', description: 'Our knowledgeable team is available around the clock to help with questions, orders, and technical issues.' },
    { icon: 'replay', title: 'Hassle-Free Returns', description: 'Not satisfied? Return any item within 30 days for a full refund. No questions asked, no restocking fees.' },
  ];

  team = [
    { name: 'Alex Chen', initials: 'AC', role: 'CEO & Co-Founder', bio: 'Tech visionary with 15+ years in consumer electronics. Former Apple product manager.' },
    { name: 'Sarah Mitchell', initials: 'SM', role: 'CTO & Co-Founder', bio: 'Full-stack engineer passionate about building seamless e-commerce experiences.' },
    { name: 'David Park', initials: 'DP', role: 'Head of Operations', bio: 'Supply chain expert ensuring every order reaches you fast and in perfect condition.' },
    { name: 'Emily Rodriguez', initials: 'ER', role: 'Customer Experience Lead', bio: 'Dedicated to making every interaction with PhoneHub exceptional and memorable.' },
  ];
}
