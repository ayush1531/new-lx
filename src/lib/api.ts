/**
 * Data API — all requests go through the NewLuxe Express backend.
 * Falls back to local mock data when the backend is unreachable
 * (e.g. in CI, unit tests, or before the server starts).
 */
import { apiClient } from "@/lib/apiClient";
import {
  products as mockProducts,
  categories as mockCategories,
  type Product,
  type CategoryInfo,
} from "@/data/products";

// ─── Backend response shapes ──────────────────────────────────────

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
  display_order: number;
  product_count?: number;
}

interface ProductRow {
  id: string;
  name: string;
  category_slug: string;
  subcategory: string;
  price: number | string;
  currency: string;
  image_url: string;
  hover_image_url: string | null;
  images: string[] | null;
  description: string | null;
  details: string[] | null;
  colors: string[] | null;
  is_new: boolean;
  is_featured: boolean;
  created_at: string;
  categories?: { name: string } | null;
}

// ─── Row → Domain model ───────────────────────────────────────────

function rowToProduct(row: ProductRow): Product {
  const imgs: string[] =
    Array.isArray(row.images) && row.images.length > 0
      ? row.images
      : [row.image_url];

  return {
    id: row.id,
    name: row.name,
    category: row.categories?.name ?? row.category_slug,
    categorySlug: row.category_slug,
    subcategory: row.subcategory,
    price: Number(row.price),
    currency: row.currency,
    image: row.image_url,
    hoverImage: row.hover_image_url ?? row.image_url,
    images: imgs,
    description: row.description ?? "",
    details: Array.isArray(row.details) ? row.details : [],
    colors: Array.isArray(row.colors) ? row.colors : [],
    isNew: row.is_new,
    isFeatured: row.is_featured,
  };
}

/** Returns true when the backend is likely reachable (client-side check). */
function isBackendAvailable(): boolean {
  return typeof window !== "undefined";
}

// ─── fetchCategories ──────────────────────────────────────────────

export async function fetchCategories(): Promise<CategoryInfo[]> {
  if (!isBackendAvailable()) return mockCategories;

  try {
    const res = await apiClient.get<{ data: CategoryRow[] }>("/categories");
    return res.data.map((c) => ({
      name: c.name,
      slug: c.slug,
      image: c.image_url ?? "",
      count: c.product_count ?? 0,
    }));
  } catch (err) {
    console.warn("[api] fetchCategories failed, using mock:", err);
    return mockCategories;
  }
}

// ─── fetchProductsByCategory ──────────────────────────────────────

export async function fetchProductsByCategory(
  slug: string,
  sort?: string
): Promise<Product[]> {
  if (!isBackendAvailable()) {
    return mockProducts.filter((p) => p.categorySlug === slug);
  }

  try {
    const qs = sort ? `?sort=${sort}` : "";
    const res = await apiClient.get<{ data: ProductRow[] }>(
      `/products/category/${slug}${qs}`
    );
    return res.data.map(rowToProduct);
  } catch (err) {
    console.warn("[api] fetchProductsByCategory failed, using mock:", err);
    return mockProducts.filter((p) => p.categorySlug === slug);
  }
}

// ─── fetchProductById ─────────────────────────────────────────────

export async function fetchProductById(id: string): Promise<Product | null> {
  if (!isBackendAvailable()) {
    return mockProducts.find((p) => p.id === id) ?? null;
  }

  try {
    const res = await apiClient.get<{ data: ProductRow }>(`/products/${id}`);
    return rowToProduct(res.data);
  } catch (err) {
    console.warn("[api] fetchProductById failed, using mock:", err);
    return mockProducts.find((p) => p.id === id) ?? null;
  }
}

// ─── fetchFeaturedProducts ────────────────────────────────────────

export async function fetchFeaturedProducts(limit = 4): Promise<Product[]> {
  if (!isBackendAvailable()) {
    return mockProducts.filter((p) => p.isFeatured).slice(0, limit);
  }

  try {
    const res = await apiClient.get<{ data: ProductRow[] }>(
      `/products?is_featured=true&limit=${limit}`
    );
    return res.data.map(rowToProduct);
  } catch (err) {
    console.warn("[api] fetchFeaturedProducts failed, using mock:", err);
    return mockProducts.filter((p) => p.isFeatured).slice(0, limit);
  }
}

// ─── fetchNewProducts ─────────────────────────────────────────────

export async function fetchNewProducts(limit = 8): Promise<Product[]> {
  if (!isBackendAvailable()) {
    return mockProducts.filter((p) => p.isNew).slice(0, limit);
  }

  try {
    const res = await apiClient.get<{ data: ProductRow[] }>(
      `/products?is_new=true&limit=${limit}`
    );
    return res.data.map(rowToProduct);
  } catch (err) {
    console.warn("[api] fetchNewProducts failed, using mock:", err);
    return mockProducts.filter((p) => p.isNew).slice(0, limit);
  }
}

// ─── fetchRelatedProducts ─────────────────────────────────────────

export async function fetchRelatedProducts(
  categorySlug: string,
  excludeId: string,
  limit = 4
): Promise<Product[]> {
  if (!isBackendAvailable()) {
    return mockProducts
      .filter((p) => p.categorySlug === categorySlug && p.id !== excludeId)
      .slice(0, limit);
  }

  try {
    const res = await apiClient.get<{ data: ProductRow[] }>(
      `/products/${excludeId}/related?limit=${limit}`
    );
    return res.data.map(rowToProduct);
  } catch (err) {
    console.warn("[api] fetchRelatedProducts failed, using mock:", err);
    return mockProducts
      .filter((p) => p.categorySlug === categorySlug && p.id !== excludeId)
      .slice(0, limit);
  }
}

// ─── searchProducts ───────────────────────────────────────────────

export async function searchProducts(query: string): Promise<Product[]> {
  if (!query.trim()) return [];

  if (!isBackendAvailable()) {
    const q = query.toLowerCase();
    return mockProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  try {
    const res = await apiClient.get<{ data: ProductRow[] }>(
      `/products/search?q=${encodeURIComponent(query)}`
    );
    return res.data.map(rowToProduct);
  } catch (err) {
    console.warn("[api] searchProducts failed:", err);
    return [];
  }
}
