import { Component } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';
import { MOCK_ANALYTICS } from '../../shared/constants/mock-data';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CurrencyPipe, NgClass],
  template: `
    <div>
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p class="text-sm text-gray-500 mt-1">Your store at a glance</p>
        </div>
        <div class="flex items-center gap-2 text-sm text-gray-500">
          <span class="material-icons text-lg">calendar_today</span>
          <span>{{currentDate}}</span>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        @for (stat of stats; track stat.label) {
          <div class="card p-5">
            <div class="flex items-start justify-between mb-3">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center" [style.background]="stat.bg">
                <span class="material-icons text-white">{{stat.icon}}</span>
              </div>
              <span class="flex items-center gap-0.5 text-sm font-semibold" [ngClass]="stat.growth >= 0 ? 'text-success' : 'text-error'">
                <span class="material-icons text-base">{{stat.growth >= 0 ? 'trending_up' : 'trending_down'}}</span>
                {{stat.growth >= 0 ? '+' : ''}}{{stat.growth}}%
              </span>
            </div>
            <p class="text-2xl font-bold text-gray-900">{{stat.value}}</p>
            <p class="text-sm text-gray-500 mt-1">{{stat.label}}</p>
          </div>
        }
      </div>

      <!-- Revenue Chart + Recent Orders -->
      <div class="grid lg:grid-cols-3 gap-6 mb-8">
        <!-- Revenue Chart -->
        <div class="lg:col-span-2 card p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="font-semibold text-gray-900">Revenue Overview</h3>
            <span class="text-sm text-success font-semibold flex items-center gap-1">
              <span class="material-icons text-base">trending_up</span>
              +{{analytics.revenueGrowth}}% vs last month
            </span>
          </div>
          <div class="flex items-end justify-between gap-2 h-48">
            @for (month of analytics.revenueByMonth; track month.month) {
              <div class="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span class="text-xs text-gray-500 font-medium">{{(month.revenue / 1000).toFixed(0)}}k</span>
                <div class="w-full rounded-lg transition-all duration-500 hover:opacity-80 cursor-pointer" 
                     [style.height.%]="(month.revenue / maxRevenue) * 80"
                     [ngClass]="getBarColor($index)">
                </div>
                <span class="text-xs text-gray-500 font-medium">{{month.month}}</span>
              </div>
            }
          </div>
        </div>

        <!-- Recent Orders -->
        <div class="card p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-gray-900">Recent Orders</h3>
            <span class="text-xs text-gray-400">{{analytics.totalOrders}} total</span>
          </div>
          <div class="space-y-3">
            @for (order of recentOrders; track order.id) {
              <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all cursor-pointer">
                <div>
                  <p class="text-sm font-semibold text-gray-900">{{order.id}}</p>
                  <p class="text-xs text-gray-500">{{order.customer}}</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-bold text-gray-900">{{order.total | currency}}</p>
                  <span class="status-badge text-xs" [ngClass]="'status-' + order.status">{{order.status}}</span>
                </div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Top Products + Category Breakdown -->
      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Top Products -->
        <div class="card p-6">
          <h3 class="font-semibold text-gray-900 mb-4">Top Selling Products</h3>
          <div class="space-y-4">
            @for (product of analytics.topProducts; track product.id; let i = $index) {
              <div class="flex items-center gap-3">
                <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" [ngClass]="i < 3 ? 'gradient-bg text-white' : 'bg-gray-100 text-gray-500'">{{i + 1}}</span>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 truncate">{{product.name}}</p>
                  <p class="text-xs text-gray-500">{{product.sales}} sales</p>
                </div>
                <p class="text-sm font-bold text-gray-900">{{product.revenue | currency}}</p>
              </div>
            }
          </div>
        </div>

        <!-- Category Breakdown -->
        <div class="card p-6">
          <h3 class="font-semibold text-gray-900 mb-4">Category Breakdown</h3>
          <div class="space-y-4">
            @for (cat of analytics.categoryBreakdown; track cat.category) {
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-sm font-medium text-gray-900">{{cat.category}}</span>
                  <span class="text-sm text-gray-500">{{cat.count}} products · {{cat.revenue | currency}}</span>
                </div>
                <div class="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-500" [style.width.%]="(cat.revenue / maxCategoryRevenue) * 100" [ngClass]="getCategoryColor($index)"></div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: contents; }
    .status-badge { @apply px-2 py-0.5 rounded-full text-xs font-semibold capitalize; }
    .status-pending { @apply bg-warning/10 text-warning; }
    .status-confirmed { @apply bg-info/10 text-info; }
    .status-processing { @apply bg-primary/10 text-primary; }
    .status-shipped { @apply bg-accent/10 text-accent; }
    .status-delivered { @apply bg-success/10 text-success; }
    .status-cancelled { @apply bg-error/10 text-error; }
    .status-returned { @apply bg-gray-100 text-gray-600; }
  `]
})
export default class AdminDashboardComponent {
  analytics = MOCK_ANALYTICS;
  currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  stats = [
    { label: 'Total Revenue', value: '$' + (this.analytics.totalRevenue / 1000).toFixed(1) + 'k', growth: this.analytics.revenueGrowth, icon: 'payments', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
    { label: 'Total Orders', value: this.analytics.totalOrders.toLocaleString(), growth: this.analytics.ordersGrowth, icon: 'receipt_long', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
    { label: 'Total Customers', value: this.analytics.totalCustomers.toLocaleString(), growth: this.analytics.customersGrowth, icon: 'people', bg: 'linear-gradient(135deg, #10b981, #059669)' },
    { label: 'Total Products', value: this.analytics.totalProducts, growth: 5.2, icon: 'inventory_2', bg: 'linear-gradient(135deg, #3b82f6, #6366f1)' },
  ];

  recentOrders = [
    { id: 'ORD-004', customer: 'Alice Walker', total: 2349, status: 'pending' as const },
    { id: 'ORD-003', customer: 'David Kim', total: 482.89, status: 'processing' as const },
    { id: 'ORD-002', customer: 'Sarah Johnson', total: 1263.90, status: 'shipped' as const },
    { id: 'ORD-001', customer: 'Michael Chen', total: 1460.80, status: 'delivered' as const },
  ];

  get maxRevenue(): number {
    return Math.max(...this.analytics.revenueByMonth.map(m => m.revenue));
  }

  get maxCategoryRevenue(): number {
    return Math.max(...this.analytics.categoryBreakdown.map(c => c.revenue));
  }

  getBarColor(index: number): string {
    const colors = ['bg-primary', 'bg-accent', 'bg-success', 'bg-warning', 'bg-info', 'bg-error'];
    return colors[index % colors.length];
  }

  getCategoryColor(index: number): string {
    const colors = ['bg-primary', 'bg-accent', 'bg-success', 'bg-warning', 'bg-info', 'bg-error', 'bg-pink-500', 'bg-purple-500'];
    return colors[index % colors.length];
  }
}
