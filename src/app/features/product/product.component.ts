import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, NgClass, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product, Review } from '../../models/product.model';
import { MOCK_REVIEWS } from '../../shared/constants/mock-data';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, NgClass, DatePipe, FormsModule, ProductCardComponent],
  template: `
    <!-- Breadcrumb -->
    <div class="page-container pt-6">
      <nav class="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <a routerLink="/" class="hover:text-primary transition-colors">Home</a>
        <span class="material-icons text-base">chevron_right</span>
        <a routerLink="/shop" class="hover:text-primary transition-colors">Shop</a>
        @if (product(); as p) {
          <span class="material-icons text-base">chevron_right</span>
          <span class="text-gray-900 font-medium truncate">{{p.name}}</span>
        }
      </nav>
    </div>

    @if (product(); as p) {
      <div class="page-container">
        <!-- Product Main Section -->
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <!-- Image Gallery -->
          <div class="space-y-4">
            <div class="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-slate-50 to-gray-100/60 border border-gray-200/80 flex items-center justify-center p-6 sm:p-8">
              <img [src]="p.images[selectedImageIndex()] || p.thumbnail" [alt]="p.name" class="max-h-full max-w-full object-contain drop-shadow-xl transition-all duration-300" loading="eager">
              @if (p.discountPercentage) {
                <span class="badge-sale text-sm px-3 py-1.5">-{{p.discountPercentage}}%</span>
              }
              @if (p.isNew && !p.discountPercentage) {
                <span class="badge-new text-sm px-3 py-1.5">New</span>
              }
              @if (p.stock === 0) {
                <div class="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center">
                  <span class="bg-white text-gray-900 font-bold px-6 py-3 rounded-xl shadow-xl">Out of Stock</span>
                </div>
              }
            </div>
            @if (p.images.length > 1) {
              <div class="flex gap-3 overflow-x-auto pb-2">
                @for (img of p.images; track img; let i = $index) {
                  <button (click)="selectedImageIndex.set(i)" class="w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all bg-slate-50 p-1.5 flex items-center justify-center" [ngClass]="selectedImageIndex() === i ? 'border-primary ring-2 ring-primary/20 bg-white' : 'border-gray-200 hover:border-gray-300'">
                    <img [src]="img" [alt]="p.name + ' ' + (i+1)" class="w-full h-full object-contain" loading="lazy">
                  </button>
                }
              </div>
            }
          </div>

          <!-- Product Info -->
          <div class="space-y-6">
            <!-- Brand & Badges -->
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-sm font-medium text-primary uppercase tracking-wider">{{p.brand}}</p>
                <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mt-1">{{p.name}}</h1>
                <div class="flex items-center gap-3 mt-2">
                  <div class="flex items-center gap-1">
                    @for (star of [1,2,3,4,5]; track star) {
                      <span class="material-icons text-sm" [ngClass]="star <= Math.floor(p.rating) ? 'text-warning' : 'text-gray-200'">star</span>
                    }
                  </div>
                  <span class="text-sm font-medium text-gray-900">{{p.rating}}</span>
                  <span class="text-sm text-gray-500">({{p.reviewCount}} reviews)</span>
                  @if (p.soldCount > 0) {
                    <span class="text-sm text-gray-400">{{p.soldCount.toLocaleString()}} sold</span>
                  }
                </div>
              </div>
              <button (click)="toggleWishlist()" class="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all flex-shrink-0" [ngClass]="{'text-error border-error/30': isInWishlist()}">
                <span class="material-icons">{{isInWishlist() ? 'favorite' : 'favorite_border'}}</span>
              </button>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-3">
              <span class="text-3xl font-bold text-gray-900">{{(p.salePrice || p.price) | currency}}</span>
              @if (p.salePrice) {
                <span class="text-xl text-gray-400 line-through">{{p.price | currency}}</span>
                <span class="px-2.5 py-1 rounded-lg bg-error/10 text-error text-sm font-semibold">Save {{((p.price - (p.salePrice || p.price)) / p.price * 100).toFixed(0)}}%</span>
              }
            </div>

            <!-- Short Description -->
            <p class="text-gray-600 leading-relaxed">{{p.shortDescription}}</p>

            <!-- Color Selector -->
            @if (p.colors.length > 0) {
              <div>
                <div class="flex items-center justify-between mb-3">
                  <h3 class="text-sm font-semibold text-gray-900">Color: <span class="font-normal text-gray-500">{{selectedColor()?.name || 'Select'}}</span></h3>
                </div>
                <div class="flex flex-wrap gap-3">
                  @for (color of p.colors; track color.name) {
                    <button (click)="selectedColor.set(color)" class="relative group">
                      <div class="w-10 h-10 rounded-full border-2 transition-all" [ngClass]="selectedColor()?.name === color.name ? 'border-primary scale-110' : 'border-gray-200 hover:border-gray-400'" [style.background]="color.hex">
                        @if (selectedColor()?.name === color.name) {
                          <div class="absolute inset-0 flex items-center justify-center">
                            <span class="material-icons text-xs" [ngClass]="isLightColor(color.hex) ? 'text-gray-900' : 'text-white'">check</span>
                          </div>
                        }
                      </div>
                      <span class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">{{color.name}}</span>
                    </button>
                  }
                </div>
              </div>
            }

            <!-- Storage Selector -->
            @if (p.storageOptions.length > 1 || (p.storageOptions.length === 1 && p.storageOptions[0].capacity !== 'Standard')) {
              <div>
                <h3 class="text-sm font-semibold text-gray-900 mb-3">Storage</h3>
                <div class="flex flex-wrap gap-3">
                  @for (opt of p.storageOptions; track opt.capacity) {
                    <button (click)="selectedStorage.set(opt)" class="px-5 py-3 rounded-xl border-2 text-sm font-medium transition-all" [ngClass]="selectedStorage()?.capacity === opt.capacity ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-700 hover:border-gray-300'">
                      <span>{{opt.capacity}}</span>
                      @if (opt.salePrice && opt.salePrice < opt.price) {
                        <span class="block text-xs font-normal text-gray-500 mt-0.5">{{opt.salePrice | currency}}</span>
                      } @else if (!p.salePrice) {
                        <span class="block text-xs font-normal text-gray-500 mt-0.5">{{opt.price | currency}}</span>
                      }
                    </button>
                  }
                </div>
              </div>
            }

            <!-- Quantity & Actions -->
            <div class="flex flex-col sm:flex-row gap-4">
              <div class="flex items-center border-2 border-gray-200 rounded-xl">
                <button (click)="updateQuantity(-1)" [disabled]="quantity() <= 1" class="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-l-xl">
                  <span class="material-icons text-lg">remove</span>
                </button>
                <span class="w-16 text-center font-semibold text-gray-900 select-none">{{quantity()}}</span>
                <button (click)="updateQuantity(1)" [disabled]="quantity() >= p.stock" class="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-r-xl">
                  <span class="material-icons text-lg">add</span>
                </button>
              </div>
              <button (click)="addToCart()" [disabled]="p.stock === 0" class="flex-1 btn-primary text-base py-3">
                <span class="material-icons text-lg mr-2">shopping_cart</span>Add to Cart
              </button>
              <button class="flex-1 btn-secondary text-base py-3 bg-gray-900 text-white hover:bg-gray-800">
                <span class="material-icons text-lg mr-2">flash_on</span>Buy Now
              </button>
            </div>

            <!-- Stock Status -->
            @if (p.stock > 0 && p.stock <= 10) {
              <div class="flex items-center gap-2 text-sm">
                <span class="w-2 h-2 rounded-full bg-warning animate-pulse"></span>
                <span class="text-warning font-medium">Only {{p.stock}} left in stock</span>
              </div>
            } @else if (p.stock > 10) {
              <div class="flex items-center gap-2 text-sm">
                <span class="w-2 h-2 rounded-full bg-success"></span>
                <span class="text-success font-medium">In Stock</span>
              </div>
            }

            <!-- Shipping & Warranty -->
            <div class="grid grid-cols-2 gap-3">
              <div class="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                <span class="material-icons text-primary text-xl">local_shipping</span>
                <span class="text-sm text-gray-600">{{p.shippingInfo}}</span>
              </div>
              <div class="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                <span class="material-icons text-primary text-xl">verified</span>
                <span class="text-sm text-gray-600">{{p.warranty}}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Full Description -->
        @if (p.description) {
          <section class="mb-12">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Description</h2>
            <p class="text-gray-600 leading-relaxed max-w-4xl">{{p.description}}</p>
          </section>
        }

        <!-- Technical Specifications -->
        @if (p.specifications.length > 0) {
          <section class="mb-12">
            <h2 class="text-xl font-bold text-gray-900 mb-6">Technical Specifications</h2>
            <div class="max-w-3xl">
              @for (spec of p.specifications; track spec.label; let i = $index) {
                <div class="flex items-center py-3.5 px-4" [ngClass]="i % 2 === 0 ? 'bg-gray-50 rounded-xl' : ''">
                  <span class="text-sm font-medium text-gray-500 w-48 flex-shrink-0">{{spec.label}}</span>
                  <span class="text-sm text-gray-900">{{spec.value}}</span>
                </div>
              }
            </div>
          </section>
        }

        <!-- Reviews -->
        <section class="mb-12">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-900">Customer Reviews</h2>
            <button (click)="showReviewForm.set(!showReviewForm())" class="btn-primary text-sm py-2.5 px-5">
              <span class="material-icons text-lg mr-1">rate_review</span>Write a Review
            </button>
          </div>

          <!-- Review Form -->
          @if (showReviewForm()) {
            <div class="card p-6 mb-8">
              <h3 class="font-semibold text-gray-900 mb-4">Write Your Review</h3>
              <div class="space-y-4">
                <div>
                  <label class="text-sm font-medium text-gray-700 block mb-2">Rating</label>
                  <div class="flex gap-1">
                    @for (star of [1,2,3,4,5]; track star) {
                      <button (click)="newReviewRating.set(star)" class="p-1">
                        <span class="material-icons text-2xl" [ngClass]="star <= newReviewRating() ? 'text-warning' : 'text-gray-200'">star</span>
                      </button>
                    }
                  </div>
                </div>
                <div>
                  <label class="text-sm font-medium text-gray-700 block mb-2">Title</label>
                  <input type="text" [(ngModel)]="newReviewTitle" placeholder="Summarize your review" class="input-field">
                </div>
                <div>
                  <label class="text-sm font-medium text-gray-700 block mb-2">Review</label>
                  <textarea [(ngModel)]="newReviewComment" placeholder="Share your experience with this product" class="textarea-field"></textarea>
                </div>
                <button class="btn-primary">Submit Review</button>
              </div>
            </div>
          }

          <!-- Reviews List -->
          @if (reviews().length > 0) {
            <div class="space-y-4">
              @for (review of reviews(); track review.id) {
                <div class="card p-5">
                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">{{review.userName[0]}}</div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-start justify-between gap-4">
                        <div>
                          <p class="font-semibold text-gray-900 text-sm">{{review.userName}}</p>
                          <div class="flex items-center gap-2 mt-1">
                            <div class="flex items-center gap-0.5">
                              @for (star of [1,2,3,4,5]; track star) {
                                <span class="material-icons text-xs" [ngClass]="star <= review.rating ? 'text-warning' : 'text-gray-200'">star</span>
                              }
                            </div>
                            <span class="text-xs text-gray-500">{{review.createdAt | date:'MMM d, yyyy'}}</span>
                            @if (review.verified) {
                              <span class="chip-success text-xs flex items-center gap-1"><span class="material-icons text-xs">verified</span>Verified</span>
                            }
                          </div>
                        </div>
                        <button class="flex items-center gap-1 text-gray-400 hover:text-error transition-colors">
                          <span class="material-icons text-base">favorite_border</span>
                          <span class="text-xs">{{review.likes}}</span>
                        </button>
                      </div>
                      <h4 class="font-medium text-gray-900 mt-2 text-sm">{{review.title}}</h4>
                      <p class="text-sm text-gray-600 mt-1 leading-relaxed">{{review.comment}}</p>
                    </div>
                  </div>
                </div>
              }
            </div>
          } @else {
            <div class="text-center py-12 card">
              <div class="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <span class="material-icons text-2xl text-gray-400">rate_review</span>
              </div>
              <h3 class="font-semibold text-gray-900 mb-1">No reviews yet</h3>
              <p class="text-sm text-gray-500">Be the first to review this product</p>
            </div>
          }
        </section>

        <!-- Related Products -->
        @defer (on viewport) {
          @if (relatedProducts().length > 0) {
            <section class="mb-12">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-xl font-bold text-gray-900">Related Products</h2>
                <a routerLink="/shop" class="btn-ghost text-sm">View All <span class="material-icons text-lg ml-1">arrow_forward</span></a>
              </div>
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                @for (related of relatedProducts(); track related.id) {
                  <app-product-card [product]="related" />
                }
              </div>
            </section>
          }
        } @placeholder {
          <div class="h-64"></div>
        }
      </div>
    } @else {
      <!-- Loading State -->
      <div class="page-container py-12">
        <div class="grid lg:grid-cols-2 gap-12">
          <div class="skeleton aspect-square rounded-2xl"></div>
          <div class="space-y-6">
            <div class="skeleton h-4 w-20"></div>
            <div class="skeleton h-8 w-3/4"></div>
            <div class="skeleton h-4 w-1/2"></div>
            <div class="skeleton h-10 w-1/3"></div>
            <div class="skeleton h-6 w-full"></div>
            <div class="skeleton h-6 w-full"></div>
            <div class="skeleton h-12 w-full"></div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`:host { display: contents; }`]
})
export default class ProductComponent implements OnInit {
  Math = Math;
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cart = inject(CartService);
  private wishlist = inject(WishlistService);

  product = signal<Product | undefined>(undefined);
  relatedProducts = signal<Product[]>([]);
  reviews = signal<Review[]>([]);
  selectedImageIndex = signal(0);
  selectedColor = signal<{ name: string; hex: string; image?: string } | undefined>(undefined);
  selectedStorage = signal<{ capacity: string; price: number; salePrice?: number } | undefined>(undefined);
  quantity = signal(1);
  isInWishlist = signal(false);
  showReviewForm = signal(false);
  newReviewRating = signal(5);
  newReviewTitle = '';
  newReviewComment = '';

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.productService.getProduct(slug).subscribe(p => {
        if (p) {
          this.product.set(p);
          this.selectedColor.set(p.colors[0]);
          this.selectedStorage.set(p.storageOptions[0]);
          this.isInWishlist.set(this.wishlist.isInWishlist(p.id));
          this.reviews.set(MOCK_REVIEWS.filter(r => r.productId === p.id));
          this.productService.getRelatedProducts(p.id).subscribe(r => this.relatedProducts.set(r));
        }
      });
    }
  }

  updateQuantity(delta: number): void {
    const p = this.product();
    if (!p) return;
    this.quantity.update(q => Math.max(1, Math.min(q + delta, p.stock)));
  }

  addToCart(): void {
    const p = this.product();
    if (!p) return;
    this.cart.addItem({
      productId: p.id,
      name: p.name,
      image: p.thumbnail,
      price: p.salePrice || p.price,
      quantity: this.quantity(),
      color: this.selectedColor()?.name,
      storage: this.selectedStorage()?.capacity,
      maxQuantity: p.stock,
    });
  }

  toggleWishlist(): void {
    const p = this.product();
    if (!p) return;
    this.wishlist.toggle(p.id);
    this.isInWishlist.set(this.wishlist.isInWishlist(p.id));
  }

  isLightColor(hex: string): boolean {
    const c = hex.replace('#', '');
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 155;
  }
}
