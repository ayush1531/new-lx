import { useQuery } from "@tanstack/react-query";
import {
  fetchCategories,
  fetchProductsByCategory,
  fetchProductById,
  fetchFeaturedProducts,
  fetchNewProducts,
  fetchRelatedProducts,
  searchProducts,
} from "@/lib/api";

/** 5-minute stale time — data won't refetch unless the user is away for >5 min */
const STALE = 5 * 60 * 1000;

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: STALE,
  });
}

export function useProductsByCategory(slug: string) {
  return useQuery({
    queryKey: ["products", "category", slug],
    queryFn: () => fetchProductsByCategory(slug),
    enabled: Boolean(slug),
    staleTime: STALE,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    enabled: Boolean(id),
    staleTime: STALE,
  });
}

export function useFeaturedProducts(limit = 4) {
  return useQuery({
    queryKey: ["products", "featured", limit],
    queryFn: () => fetchFeaturedProducts(limit),
    staleTime: STALE,
  });
}

export function useNewProducts(limit = 8) {
  return useQuery({
    queryKey: ["products", "new", limit],
    queryFn: () => fetchNewProducts(limit),
    staleTime: STALE,
  });
}

export function useRelatedProducts(
  categorySlug: string,
  excludeId: string,
  limit = 4
) {
  return useQuery({
    queryKey: ["products", "related", categorySlug, excludeId, limit],
    queryFn: () => fetchRelatedProducts(categorySlug, excludeId, limit),
    enabled: Boolean(categorySlug) && Boolean(excludeId),
    staleTime: STALE,
  });
}

export function useSearch(query: string) {
  return useQuery({
    queryKey: ["products", "search", query],
    queryFn: () => searchProducts(query),
    enabled: query.trim().length >= 2,
    staleTime: 60 * 1000,
  });
}
