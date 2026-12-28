export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  iconName: string;
  productCount: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  image: string;
  featured: boolean;
  availability: string;
  certifications: string[];
  highlights: string[];
  specifications: Record<string, string>;
}

export interface InquiryPayload {
  name: string;
  company?: string;
  email: string;
  phone: string;
  productName?: string;
  productSku?: string;
  quantity?: string;
  projectLocation?: string;
  message?: string;
  inquiryType?: string;
}

export interface InquiryResponse {
  success: boolean;
  message?: string;
  error?: string;
  data?: {
    referenceId: string;
    emailDispatched: boolean;
    receivedAt: string;
  };
}
