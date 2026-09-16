import { Injectable, signal, computed } from '@angular/core';

export type Language = 'en' | 'kh';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English (US)', flag: '🇺🇸' },
  { code: 'kh', label: 'Khmer', nativeLabel: 'ភាសាខ្មែរ', flag: '🇰🇭' },
];

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.shop': 'Shop All',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.search': 'Search phones...',
    'nav.search_short': 'Search...',
    'nav.wishlist': 'Wishlist',
    'nav.cart': 'Cart',
    'nav.my_profile': 'My Profile',
    'nav.order_history': 'Order History',
    'nav.my_wishlist': 'My Wishlist',
    'nav.admin_dashboard': 'Admin Dashboard',
    'nav.sign_in': 'Sign In',
    'nav.sign_out': 'Sign Out',
    'nav.language': 'Language',
    'nav.lang_en': 'English',
    'nav.lang_kh': 'ភាសាខ្មែរ',

    // Hero / Slides
    'hero.badge_new': 'New Release',
    'hero.badge_popular': 'Best Seller',
    'hero.badge_flagship': 'Flagship',
    'hero.badge_ai': 'Galaxy AI Enabled',
    'hero.badge_pro': 'Pro Camera System',
    'hero.badge_power': 'Snapdragon 8 Gen 3',
    'hero.badge_chip': 'Apple A17 Pro Chip',
    'hero.badge_titanium': 'Titanium Grade 5',
    'hero.shop_now': 'Shop Now',
    'hero.explore_specs': 'Explore Specs',
    'hero.color': 'Color',
    'hero.starting_at': 'Starting at',

    // Guarantees / Trust Strip
    'trust.warranty_title': 'Official Warranty',
    'trust.warranty_desc': '1 Year Full Coverage',
    'trust.delivery_title': 'Express Delivery',
    'trust.delivery_desc': 'Free Same-Day in City',
    'trust.genuine_title': 'Best Price Guaranteed',
    'trust.genuine_desc': '100% Authentic Devices',
    'trust.support_title': '24/7 Expert Support',
    'trust.support_desc': 'Dedicated Tech Advisors',

    // Flash Sale & Deals
    'flash.title': 'Cyber Flash Deals',
    'flash.subtitle': 'Limited quantity available. Claim yours before timer runs out.',
    'flash.ends_in': 'Offer Ends In',
    'flash.hours': 'Hours',
    'flash.mins': 'Mins',
    'flash.secs': 'Secs',
    'flash.view_all': 'View All Deals',
    'flash.off': 'OFF',
    'flash.in_stock': 'In Stock',
    'flash.save': 'Save',

    // Brands & Categories
    'home.brands_title': 'Shop by Brand',
    'home.brands_subtitle': 'Official authorized partner for world-class mobile technology',
    'home.featured_title': 'Featured Smartphones',
    'home.featured_subtitle': 'Hand-picked flagship and midrange devices engineered for top performance',
    'home.all_phones': 'All Phones',
    'home.apple': 'Apple',
    'home.samsung': 'Samsung',
    'home.google': 'Google',
    'home.xiaomi': 'Xiaomi',

    // Product Card
    'product.add_to_cart': 'Add to Cart',
    'product.added': 'Added',
    'product.out_of_stock': 'Out of Stock',
    'product.free_shipping': 'Free Delivery',
    'product.reviews': 'reviews',
    'product.quick_view': 'Quick View',

    // Account / Profile Page
    'account.badge_google': 'Google Account Verified',
    'account.badge_email': 'Email Verified',
    'account.badge_admin': 'Store Admin',
    'account.badge_shopper': 'Verified Shopper',
    'account.customer_id': 'Customer ID',
    'account.joined': 'Joined',
    'account.stat_orders': 'Total Orders',
    'account.stat_wishlist': 'Saved Wishlist',
    'account.stat_addresses': 'Addresses',
    'account.stat_security': 'Security Score',
    'account.tab_overview': 'Overview',
    'account.tab_orders': 'Order History',
    'account.tab_wishlist': 'Wishlist',
    'account.tab_addresses': 'Addresses',
    'account.tab_security': 'Security & Provider',
    'account.connected_accounts': 'Connected Accounts',
    'account.connected_google_desc': 'Single Sign-On authentication managed securely by Google Identity Services.',
    'account.connected_firebase_desc': 'Realtime user profile, orders, and favorites are synced to Firebase Cloud.',
    'account.personal_info': 'Personal Information',
    'account.full_name': 'Full Name',
    'account.email': 'Email Address',
    'account.phone': 'Phone Number',
    'account.currency': 'Currency',
    'account.display_lang': 'Display Language',
    'account.edit_profile': 'Edit Profile',
    'account.security_title': 'Google OAuth & Security Status',
    'account.security_desc': 'Your account is secured with Google OAuth token credentials.',
    'account.modal_edit_title': 'Edit Profile Information',
    'account.modal_first_name': 'First Name',
    'account.modal_last_name': 'Last Name',
    'account.modal_phone': 'Phone Number',
    'account.modal_cancel': 'Cancel',
    'account.modal_save': 'Save Changes',
    'account.profile_updated': 'Profile updated successfully!',
    'account.avatar_updated': 'Profile photo updated!',
    'account.change_photo': 'Change Photo',
    'account.remove_photo': 'Remove Photo',
    'account.choose_avatar': 'Or choose an avatar',
    'account.photo_url': 'Or paste image URL',
    'account.modal_new_address': 'Add New Address',
    'account.modal_address_title': 'Address Title (Home, Office...)',
    'account.modal_street': 'Street Address',
    'account.modal_city': 'City / Province',
    'account.modal_default': 'Set as Default Address',
    'account.buy_again': 'Buy Again',
    'account.set_default': 'Set Default',
    'account.default': 'DEFAULT',
    'account.items': 'items',
    'account.no_orders': 'No orders placed yet',
    'account.no_orders_sub': 'Discover our latest smartphones and upgrade today.',
    'account.start_shopping': 'Start Shopping',
    'account.empty_wishlist': 'Your wishlist is empty',
    'account.empty_wishlist_sub': 'Save your favorite devices to keep track of deals.',

    // Cart & Drawer
    'cart.title': 'Your Cart',
    'cart.empty': 'Your shopping bag is empty',
    'cart.empty_sub': 'Looks like you have not added any phones yet.',
    'cart.subtotal': 'Subtotal',
    'cart.shipping': 'Shipping',
    'cart.free': 'Free',
    'cart.tax': 'Estimated Tax',
    'cart.total': 'Total',
    'cart.checkout': 'Proceed to Checkout',
    'cart.view_cart': 'View Full Cart',
    'cart.continue': 'Continue Shopping',
    'cart.promo_placeholder': 'Promo code',
    'cart.apply': 'Apply',

    // Login & Auth
    'auth.welcome_back': 'Welcome Back',
    'auth.login_sub': 'Sign in to access your orders, wishlist, and exclusive member discounts',
    'auth.google_sign_in': 'Sign in with Google',
    'auth.or_email': 'or continue with email',
    'auth.email_label': 'Email Address',
    'auth.password_label': 'Password',
    'auth.remember_me': 'Remember me',
    'auth.forgot_password': 'Forgot Password?',
    'auth.sign_in_button': 'Sign In to Account',
    'auth.no_account': "Don't have an account?",
    'auth.create_one': 'Create one for free',

    // Footer
    'footer.about_text': 'Cambodia’s premier destination for genuine smartphones, tablets, and mobile accessories. Guaranteed original products with nationwide warranty.',
    'footer.quick_links': 'Quick Links',
    'footer.customer_care': 'Customer Care',
    'footer.help_center': 'Help Center & FAQ',
    'footer.track_order': 'Track Order',
    'footer.warranty_policy': 'Warranty Policy',
    'footer.contact_us': 'Contact Us',
    'footer.rights': 'All rights reserved.',
    'footer.authorized': 'Authorized Retailer'
  },
  kh: {
    // Navigation
    'nav.home': 'ទំព័រដើម',
    'nav.shop': 'ទំនិញទាំងអស់',
    'nav.about': 'អំពីយើង',
    'nav.contact': 'ទំនាក់ទំនង',
    'nav.search': 'ស្វែងរកទូរស័ព្ទ...',
    'nav.search_short': 'ស្វែងរក...',
    'nav.wishlist': 'បញ្ជីចង់បាន',
    'nav.cart': 'កន្ត្រកទំនិញ',
    'nav.my_profile': 'គណនីរបស់ខ្ញុំ',
    'nav.order_history': 'ប្រវត្តិបញ្ជាទិញ',
    'nav.my_wishlist': 'បញ្ជីចង់បានរបស់ខ្ញុំ',
    'nav.admin_dashboard': 'ផ្ទាំងគ្រប់គ្រង Admin',
    'nav.sign_in': 'ចូលគណនី',
    'nav.sign_out': 'ចាកចេញ',
    'nav.language': 'ភាសា',
    'nav.lang_en': 'English',
    'nav.lang_kh': 'ភាសាខ្មែរ',

    // Hero / Slides
    'hero.badge_new': 'ម៉ូដែលថ្មី',
    'hero.badge_popular': 'លក់ដាច់បំផុត',
    'hero.badge_flagship': 'កំពូលស្មាតហ្វូន',
    'hero.badge_ai': 'ដំណើរការដោយ Galaxy AI',
    'hero.badge_pro': 'ប្រព័ន្ធកាមេរ៉ា Pro កំពូល',
    'hero.badge_power': 'ឈីប Snapdragon 8 Gen 3',
    'hero.badge_chip': 'ឈីប Apple A17 Pro ខ្លាំងក្លា',
    'hero.badge_titanium': 'តួទីតានីញ៉ូមកម្រិតទី ៥',
    'hero.shop_now': 'ទិញឥឡូវនេះ',
    'hero.explore_specs': 'មើលលក្ខណៈពិសេស',
    'hero.color': 'ពណ៌',
    'hero.starting_at': 'តម្លៃចាប់ពី',

    // Guarantees / Trust Strip
    'trust.warranty_title': 'ការធានាផ្លូវការ',
    'trust.warranty_desc': 'ធានាពេញលេញ ១ ឆ្នាំពេញ',
    'trust.delivery_title': 'ដឹកជញ្ជូនរហ័ស',
    'trust.delivery_desc': 'ឥតគិតថ្លៃក្នុងក្រុងថ្ងៃតែមួយ',
    'trust.genuine_title': 'ធានាតម្លៃល្អបំផុត',
    'trust.genuine_desc': 'ផលិតផលសុទ្ធ ១០០% ពីក្រុមហ៊ុន',
    'trust.support_title': 'សេវាគាំទ្រ ២៤/៧',
    'trust.support_desc': 'ក្រុមអ្នកជំនាញបច្ចេកវិទ្យា',

    // Flash Sale & Deals
    'flash.title': 'ប្រូម៉ូសិនបញ្ចុះតម្លៃពិសេស',
    'flash.subtitle': 'ចំនួនមានកំណត់! សូមរួសរាន់ឡើងមុនពេលអស់ម៉ោងកំណត់។',
    'flash.ends_in': 'ការផ្តល់ជូននឹងបញ្ចប់ក្នុង',
    'flash.hours': 'ម៉ោង',
    'flash.mins': 'នាទី',
    'flash.secs': 'វិនាទី',
    'flash.view_all': 'មើលការបញ្ចុះតម្លៃទាំងអស់',
    'flash.off': 'បញ្ចុះ',
    'flash.in_stock': 'មានក្នុងស្តុក',
    'flash.save': 'ចំណេញ',

    // Brands & Categories
    'home.brands_title': 'ជ្រើសរើសតាមម៉ាកល្បីៗ',
    'home.brands_subtitle': 'ដៃគូចែកចាយផ្លូវការនៃបច្ចេកវិទ្យាទូរស័ព្ទឈានមុខគេលើពិភពលោក',
    'home.featured_title': 'ស្មាតហ្វូនលេចធ្លោ',
    'home.featured_subtitle': 'ទូរស័ព្ទកំពូល និងលំដាប់ថ្នាក់កណ្តាលដែលមានប្រសិទ្ធភាពខ្ពស់',
    'home.all_phones': 'ទូរស័ព្ទទាំងអស់',
    'home.apple': 'Apple',
    'home.samsung': 'Samsung',
    'home.google': 'Google',
    'home.xiaomi': 'Xiaomi',

    // Product Card
    'product.add_to_cart': 'ដាក់ក្នុងកន្ត្រក',
    'product.added': 'បានដាក់រួច',
    'product.out_of_stock': 'អស់ពីស្តុក',
    'product.free_shipping': 'ដឹកជញ្ជូនឥតគិតថ្លៃ',
    'product.reviews': 'ការវាយតម្លៃ',
    'product.quick_view': 'មើលរហ័ស',

    // Account / Profile Page
    'account.badge_google': 'គណនី Google ផ្ទៀងផ្ទាត់រួច',
    'account.badge_email': 'អ៊ីមែលផ្ទៀងផ្ទាត់រួច',
    'account.badge_admin': 'អ្នកគ្រប់គ្រងហាង',
    'account.badge_shopper': 'អតិថិជនផ្ទៀងផ្ទាត់រួច',
    'account.customer_id': 'លេខសម្គាល់អតិថិជន',
    'account.joined': 'បានចូលរួម',
    'account.stat_orders': 'ការបញ្ជាទិញសរុប',
    'account.stat_wishlist': 'បញ្ជីចង់បាន',
    'account.stat_addresses': 'អាសយដ្ឋាន',
    'account.stat_security': 'កម្រិតសុវត្ថិភាព',
    'account.tab_overview': 'ទិដ្ឋភាពទូទៅ',
    'account.tab_orders': 'ប្រវត្តិបញ្ជាទិញ',
    'account.tab_wishlist': 'បញ្ជីចង់បាន',
    'account.tab_addresses': 'អាសយដ្ឋាន',
    'account.tab_security': 'សុវត្ថិភាព និងអ្នកផ្តល់សេវា',
    'account.connected_accounts': 'គណនីដែលបានភ្ជាប់',
    'account.connected_google_desc': 'ការចូលគណនី Single Sign-On គ្រប់គ្រងប្រកបដោយសុវត្ថិភាពដោយសេវាកម្ម Google Identity។',
    'account.connected_firebase_desc': 'ព័ត៌មានគណនី ការបញ្ជាទិញ និងទំនិញពេញចិត្តត្រូវបានធ្វើសមកាលកម្មជាមួយ Firebase Cloud។',
    'account.personal_info': 'ព័ត៌មានផ្ទាល់ខ្លួន',
    'account.full_name': 'ឈ្មោះពេញ',
    'account.email': 'អាសយដ្ឋានអ៊ីមែល',
    'account.phone': 'លេខទូរស័ព្ទ',
    'account.currency': 'រូបិយប័ណ្ណ',
    'account.display_lang': 'ភាសាបង្ហាញ',
    'account.edit_profile': 'កែប្រែព័ត៌មាន',
    'account.security_title': 'សុវត្ថិភាព និងស្ថានភាព Google OAuth',
    'account.security_desc': 'គណនីរបស់អ្នកត្រូវបានការពារដោយសុវត្ថិភាពជាមួយលេខសម្គាល់ Token របស់ Google OAuth។',
    'account.modal_edit_title': 'កែសម្រួលព័ត៌មានគណនី',
    'account.modal_first_name': 'នាមត្រកូល / ឈ្មោះ',
    'account.modal_last_name': 'ឈ្មោះខ្លួន',
    'account.modal_phone': 'លេខទូរស័ព្ទ',
    'account.modal_cancel': 'បោះបង់',
    'account.modal_save': 'រក្សាទុកការផ្លាស់ប្តូរ',
    'account.profile_updated': 'ព័ត៌មានគណនីត្រូវបានកែសម្រួលដោយជោគជ័យ!',
    'account.avatar_updated': 'រូបភាពគណនីត្រូវបានផ្លាស់ប្តូរដោយជោគជ័យ!',
    'account.change_photo': 'ប្តូររូបថត',
    'account.remove_photo': 'លុបរូបថត',
    'account.choose_avatar': 'ឬជ្រើសរើសរូបតំណាង',
    'account.photo_url': 'ឬបិទភ្ជាប់តំណរូបភាព',
    'account.modal_new_address': 'បន្ថែមអាសយដ្ឋានថ្មី',
    'account.modal_address_title': 'ឈ្មោះសម្គាល់អាសយដ្ឋាន (ផ្ទះ, កន្លែងធ្វើការ...)',
    'account.modal_street': 'អាសយដ្ឋានផ្លូវ',
    'account.modal_city': 'រាជធានី / ខេត្ត',
    'account.modal_default': 'កំណត់ជាអាសយដ្ឋានចម្បង',
    'account.buy_again': 'ទិញម្តងទៀត',
    'account.set_default': 'កំណត់ជាចម្បង',
    'account.default': 'ចម្បង',
    'account.items': 'មុខទំនិញ',
    'account.no_orders': 'មិនទាន់មានការបញ្ជាទិញនៅឡើយទេ',
    'account.no_orders_sub': 'ស្វែងយល់ពីស្មាតហ្វូនចុងក្រោយបំផុតរបស់យើង ហើយទិញឥឡូវនេះ។',
    'account.start_shopping': 'ចាប់ផ្តើមទិញទំនិញ',
    'account.empty_wishlist': 'បញ្ជីចង់បានរបស់អ្នកទទេ',
    'account.empty_wishlist_sub': 'រក្សាទុកទូរស័ព្ទដែលអ្នកពេញចិត្ត ដើម្បីទទួលបានការជូនដំណឹងពីតម្លៃពិសេស។',

    // Cart & Drawer
    'cart.title': 'កន្ត្រកទំនិញរបស់អ្នក',
    'cart.empty': 'កន្ត្រកទំនិញរបស់អ្នកទទេ',
    'cart.empty_sub': 'ហាក់ដូចជាអ្នកមិនទាន់បានដាក់ទូរស័ព្ទណាមួយចូលក្នុងកន្ត្រកនៅឡើយទេ។',
    'cart.subtotal': 'សរុបរង',
    'cart.shipping': 'ថ្លៃដឹកជញ្ជូន',
    'cart.free': 'ឥតគិតថ្លៃ',
    'cart.tax': 'ពន្ធប៉ាន់ស្មាន',
    'cart.total': 'សរុបទាំងអស់',
    'cart.checkout': 'បន្តទៅការទូទាត់',
    'cart.view_cart': 'មើលកន្ត្រកពេញលេញ',
    'cart.continue': 'បន្តការទិញទំនិញ',
    'cart.promo_placeholder': 'បញ្ចូលកូដបញ្ចុះតម្លៃ',
    'cart.apply': 'អនុវត្ត',

    // Login & Auth
    'auth.welcome_back': 'សូមស្វាគមន៍មកវិញ',
    'auth.login_sub': 'ចូលគណនីដើម្បីគ្រប់គ្រងការបញ្ជាទិញ បញ្ជីចង់បាន និងទទួលបានការបញ្ចុះតម្លៃពិសេស',
    'auth.google_sign_in': 'ចូលគណនីតាមរយៈ Google',
    'auth.or_email': 'ឬបន្តជាមួយអ៊ីមែល',
    'auth.email_label': 'អាសយដ្ឋានអ៊ីមែល',
    'auth.password_label': 'ពាក្យសម្ងាត់',
    'auth.remember_me': 'ចងចាំខ្ញុំ',
    'auth.forgot_password': 'ភ្លេចពាក្យសម្ងាត់?',
    'auth.sign_in_button': 'ចូលគណនី',
    'auth.no_account': 'មិនទាន់មានគណនីមែនទេ?',
    'auth.create_one': 'ចុះឈ្មោះបង្កើតគណនីឥតគិតថ្លៃ',

    // Footer
    'footer.about_text': 'ហាងលក់ទូរស័ព្ទឈានមុខគេក្នុងប្រទេសកម្ពុជា សម្រាប់ស្មាតហ្វូន ថេបប្លេត និងគ្រឿងបន្លាស់សុទ្ធ ១០០%។ ធានាផលិតផលសុទ្ធ និងមានការធានាផ្លូវការទូទាំងប្រទេស។',
    'footer.quick_links': 'តំណភ្ជាប់រហ័ស',
    'footer.customer_care': 'សេវាបម្រើអតិថិជន',
    'footer.help_center': 'មជ្ឈមណ្ឌលជំនួយ & សំណួរញឹកញាប់',
    'footer.track_order': 'តាមដានការបញ្ជាទិញ',
    'footer.warranty_policy': 'គោលការណ៍ធានា',
    'footer.contact_us': 'ទំនាក់ទំនងយើងខ្ញុំ',
    'footer.rights': 'រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    'footer.authorized': 'អ្នកចែកចាយផ្លូវការ'
  }
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly storageKey = 'phonehub_preferred_language';
  
  // Read initial language from localStorage, defaulting to 'en'
  currentLang = signal<Language>(this.getInitialLanguage());

  // Signal exposed for reactive translations
  isKhmer = computed(() => this.currentLang() === 'kh');

  constructor() {
    this.updateHtmlLangAttribute(this.currentLang());
  }

  setLanguage(lang: Language): void {
    this.currentLang.set(lang);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.storageKey, lang);
      }
    } catch (e) {
      console.warn('Could not persist language preference:', e);
    }
    this.updateHtmlLangAttribute(lang);
  }

  toggleLanguage(): void {
    const nextLang: Language = this.currentLang() === 'en' ? 'kh' : 'en';
    this.setLanguage(nextLang);
  }

  /**
   * Translate helper. When currentLang changes, any signal-tracked or component-invoked t() call updates.
   */
  t(key: string, fallback?: string): string {
    const lang = this.currentLang();
    const dictionary = TRANSLATIONS[lang];
    if (dictionary && dictionary[key]) {
      return dictionary[key];
    }
    // Fallback to English if Khmer entry is missing
    if (lang !== 'en' && TRANSLATIONS.en[key]) {
      return TRANSLATIONS.en[key];
    }
    return fallback || key;
  }

  private getInitialLanguage(): Language {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(this.storageKey) as Language;
        if (saved === 'en' || saved === 'kh') {
          return saved;
        }
      } catch {
        // Ignore localStorage errors
      }
    }
    return 'en';
  }

  private updateHtmlLangAttribute(lang: Language): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', lang === 'kh' ? 'km' : 'en');
    }
  }
}
