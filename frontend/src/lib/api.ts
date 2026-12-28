import { Category, InquiryPayload, InquiryResponse, Product } from '@/types/catalog';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_BASE}/api/categories`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function fetchProducts(params?: {
  category?: string;
  search?: string;
  featured?: boolean;
  limit?: number;
}): Promise<Product[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.featured) query.set('featured', 'true');
    if (params?.limit) query.set('limit', String(params.limit));

    const qs = query.toString();
    const res = await fetch(`${API_BASE}/api/products${qs ? `?${qs}` : ''}`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export async function fetchProductBySlug(slug: string): Promise<{
  product: Product | null;
  related: Product[];
}> {
  try {
    const res = await fetch(`${API_BASE}/api/products/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });
    if (!res.ok) return { product: null, related: [] };
    const json = await res.json();
    return {
      product: json.data || null,
      related: json.related || [],
    };
  } catch {
    return { product: null, related: [] };
  }
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  const res = await fetch(`${API_BASE}/api/inquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
