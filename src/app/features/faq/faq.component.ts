import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [NgClass],
  template: `
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary/5 via-white to-accent/5 border-b border-gray-100">
      <div class="page-container section-padding text-center">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">FAQ</span>
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">Frequently Asked Questions</h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to know about shopping at PhoneHub. Can't find what you're looking for? <a routerLink="/contact" class="text-primary font-medium hover:underline">Contact us</a>.</p>
      </div>
    </section>

    <section class="section-padding">
      <div class="page-container max-w-3xl">
        <!-- Category Filter -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button (click)="activeCategory.set('all')" class="px-4 py-2 rounded-xl text-sm font-medium transition-all" [ngClass]="activeCategory() === 'all' ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">All</button>
          @for (cat of categories; track cat) {
            <button (click)="activeCategory.set(cat)" class="px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all" [ngClass]="activeCategory() === cat ? 'bg-primary text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">{{cat}}</button>
          }
        </div>

        <!-- Accordion -->
        <div class="space-y-3">
          @for (item of filteredItems; track item.question; let i = $index) {
            <div class="card overflow-hidden">
              <button (click)="toggleItem(i)" class="w-full flex items-center justify-between p-5 text-left transition-all hover:bg-gray-50">
                <span class="text-sm font-semibold text-gray-900 pr-4">{{item.question}}</span>
                <span class="material-icons shrink-0 transition-transform duration-300" [ngClass]="{'rotate-180': openItemIndex() === i}">expand_more</span>
              </button>
              @if (openItemIndex() === i) {
                <div class="px-5 pb-5">
                  <p class="text-sm text-gray-600 leading-relaxed">{{item.answer}}</p>
                </div>
              }
            </div>
          }
        </div>

        @if (filteredItems.length === 0) {
          <div class="text-center py-12">
            <span class="material-icons text-5xl text-gray-300 mb-3">search_off</span>
            <p class="text-gray-500">No questions found for this category.</p>
          </div>
        }

        <!-- Still have questions -->
        <div class="mt-12 text-center p-8 rounded-2xl bg-gray-50">
          <span class="material-icons text-3xl text-primary mb-3">support_agent</span>
          <h3 class="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
          <p class="text-gray-500 mb-6">Our support team is here to help you with anything you need.</p>
          <a routerLink="/contact" class="btn-primary">Contact Support</a>
        </div>
      </div>
    </section>
  `,
  styles: [`:host { display: contents; }`]
})
export default class FaqComponent {
  activeCategory = signal<string>('all');
  openItemIndex = signal<number | null>(null);

  categories = ['orders', 'shipping', 'returns', 'payment', 'products', 'account'];

  faqItems: FaqItem[] = [
    { question: 'How do I place an order?', answer: 'Simply browse our catalog, add items to your cart, proceed to checkout, enter your shipping details, and complete payment. You\'ll receive an order confirmation email within minutes.', category: 'orders' },
    { question: 'Can I modify or cancel my order?', answer: 'You can modify or cancel your order within 1 hour of placing it. Contact our support team immediately with your order number and we\'ll help you make changes.', category: 'orders' },
    { question: 'How do I track my order?', answer: 'Once your order ships, you\'ll receive a tracking number via email. You can also track your order directly from your account dashboard under "My Orders".', category: 'orders' },
    { question: 'What shipping options do you offer?', answer: 'We offer free standard shipping (5-8 business days), express shipping (2-3 business days, $9.99), and overnight shipping (next business day, $19.99). International shipping is available starting at $14.99.', category: 'shipping' },
    { question: 'Do you ship internationally?', answer: 'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination. Duties and taxes may apply for international orders.', category: 'shipping' },
    { question: 'How long does shipping take?', answer: 'Standard shipping takes 5-8 business days within the US. Express shipping takes 2-3 business days, and overnight shipping arrives the next business day. International orders typically take 7-14 business days.', category: 'shipping' },
    { question: 'What is your return policy?', answer: 'We offer a 30-day hassle-free return policy from the date of delivery. Items must be in original condition with all accessories and packaging. Simply initiate a return from your account or contact our support team.', category: 'returns' },
    { question: 'How do I return an item?', answer: 'Log into your account, go to "My Orders", select the item you want to return, and click "Return Item". Print the prepaid return label, pack the item securely, and drop it off at any authorized shipping location.', category: 'returns' },
    { question: 'When will I get my refund?', answer: 'Refunds are processed within 5-7 business days after we receive and inspect your return. The money will be credited back to your original payment method. You\'ll receive a confirmation email once processed.', category: 'returns' },
    { question: 'What payment methods do you accept?', answer: 'We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are encrypted and secure.', category: 'payment' },
    { question: 'Is it safe to use my credit card?', answer: 'Absolutely. We use industry-standard SSL encryption to protect your payment information. We are PCI DSS compliant and never store full credit card details on our servers.', category: 'payment' },
    { question: 'Do you offer installment plans?', answer: 'Yes, we partner with Affirm and Klarna to offer buy now, pay later options. You can split your purchase into 4 interest-free installments or choose longer-term financing at checkout.', category: 'payment' },
    { question: 'Are your products authentic?', answer: 'Every product we sell is 100% genuine and sourced directly from authorized distributors and manufacturers. We provide a warranty on all products and never sell counterfeit items.', category: 'products' },
    { question: 'Do your products come with a warranty?', answer: 'Yes, every product comes with at least a 1-year manufacturer\'s warranty. We also offer extended warranty plans through our PhoneHub Protection program at checkout.', category: 'products' },
    { question: 'Can I buy a phone without a contract?', answer: 'Yes, all our phones are sold unlocked and contract-free. You can use them with any compatible carrier of your choice. Simply insert your SIM card and you\'re ready to go.', category: 'products' },
    { question: 'How do I create an account?', answer: 'Click on the "Account" icon in the top right corner, select "Create Account", and fill in your details. You can also sign up using your Google or Apple account for faster registration.', category: 'account' },
    { question: 'How do I reset my password?', answer: 'Click "Forgot Password" on the login page, enter your email address, and we\'ll send you a password reset link. The link expires in 1 hour for security purposes.', category: 'account' },
    { question: 'How do I delete my account?', answer: 'You can delete your account from your account settings under "Privacy & Security". Please note that this action is irreversible and will permanently remove your order history and saved information.', category: 'account' },
  ];

  get filteredItems(): FaqItem[] {
    if (this.activeCategory() === 'all') return this.faqItems;
    return this.faqItems.filter(item => item.category === this.activeCategory());
  }

  toggleItem(index: number): void {
    this.openItemIndex.set(this.openItemIndex() === index ? null : index);
  }
}
