export type ProductCategoryId =
  | 'lip'
  | 'eye'
  | 'face'
  | 'skincare'
  | 'hair'
  | 'fragrance'
  | 'tools';

export type ProductBadge = 'جدید' | 'تخفیف' | 'پرفروش' | 'محدود';

export interface ProductShade {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  brand: string;
  brandId: string;
  category: ProductCategoryId;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: ProductBadge;
  shades: ProductShade[];
  image: string;
  secondaryImage: string;
  isFlashSale?: boolean;
  stockLeft?: number;
  stockTotal?: number;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  concerns: string[];
  volume: string;
  shortDesc: string;
  ingredients: string[];
  howToUse: string;
  madeIn: string;
}

export interface CartItem {
  productId: string;
  shadeId: string;
  quantity: number;
}

export interface CategoryItem {
  id: ProductCategoryId;
  label: string;
  englishLabel: string;
  count: number;
  image: string;
  description: string;
}

export interface BrandItem {
  id: string;
  name: string;
  englishName: string;
  origin: string;
  specialty: string;
  productCount: number;
}

export interface ConcernItem {
  id: string;
  title: string;
  subtitle: string;
  activeIngredient: string;
  productCount: number;
  toneHex: string;
  image: string;
}

export interface BundleSet {
  id: string;
  title: string;
  subtitle: string;
  itemsSummary: string[];
  productIds: string[];
  bundlePrice: number;
  regularPrice: number;
  badge: string;
  coverImage: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTimeMinutes: number;
  author: string;
  date: string;
  excerpt: string;
  fullText: string[];
  image: string;
}

export interface UgcPost {
  id: string;
  handle: string;
  city: string;
  caption: string;
  likes: number;
  productId: string;
  shadeName: string;
  accentHex: string;
  image: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  skinType: string;
  rating: number;
  date: string;
  productName: string;
  shadeName?: string;
  comment: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
