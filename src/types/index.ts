export type ProductCategory =
  | 'Sofas'
  | 'Beds'
  | 'Wardrobes'
  | 'Wardrobe & Sofa'
  | 'Living Room'
  | 'Kids Furniture'
  | 'Dressing Areas'
  | 'Terrace & Waterproof Sofas'
  | 'Balcony Makeover'
  | 'Foyer Area'
  | 'Office Furniture'
  | 'Dining Tables'
  | 'Chairs'
  | 'TV Units'
  | 'Cabinets'
  | 'Custom Furniture'
  | 'Other Furniture';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  slug: string;
  description: string;
  price: number;
  priceOnRequest: boolean;
  stockQuantity: number;
  isAvailable: boolean;
  images: string[];
  isFeatured: boolean;
  isPublished: boolean;
  dimensions?: string;
  materials?: string;
  finish?: string;
  warranty?: string;
  createdAt: string;
  updatedAt: string;
}

export type ProjectCategory =
  | 'Full Home Interiors'
  | 'Villa & Bungalow Contracts'
  | 'Living Room'
  | 'Bedroom'
  | 'Kids Room'
  | 'Dressing Area'
  | 'Terrace & Balcony'
  | 'Foyer & Entrance'
  | 'Modular Kitchen'
  | 'Office Interiors'
  | 'Commercial Interiors'
  | 'Custom Furniture';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  slug: string;
  description: string;
  location: string;
  year: string;
  coverImage: string;
  images: string[];
  scopeOfWork: string[];
  beforeAfter?: {
    before: string;
    after: string;
    caption?: string;
  }[];
  isPublished: boolean;
  isFeatured: boolean;
  clientType?: string;
  completionTime?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  status: 'pending' | 'contacted' | 'completed';
  createdAt: string;
  productInterested?: string;
  notes?: string;
}

export interface MediaItem {
  id: string;
  name: string;
  dataUrl: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export interface WebsiteSettings {
  heroHeading: string;
  heroSubtitle: string;
  heroBannerImages: string[];
  aboutHeadline: string;
  aboutText: string;
  aboutPhilosophy: string;
  aboutProcess: {
    step: string;
    title: string;
    description: string;
  }[];
  contactPhone1: string;
  contactPhone2: string;
  contactEmail: string;
  contactAddress: string;
  whatsappNumber: string;
  instagramHandle: string;
  googleMapsEmbedUrl?: string;
}

export interface AdminAuthSession {
  isAuthenticated: boolean;
  username: string;
  loginTime: string;
}
