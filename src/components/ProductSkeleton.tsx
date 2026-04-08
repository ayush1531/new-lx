/** Skeleton placeholder card used while products are loading. */
export function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] skeleton-shimmer" />
      <div className="mt-4 space-y-2 px-1">
        <div className="h-2.5 skeleton-shimmer w-1/3" />
        <div className="h-3.5 skeleton-shimmer w-2/3" />
        <div className="h-3 skeleton-shimmer w-1/4" />
      </div>
    </div>
  );
}

export function CategoryTileSkeleton() {
  return (
    <div className="aspect-[4/5] skeleton-shimmer" />
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20 pt-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Gallery skeleton */}
        <div className="flex gap-3">
          <div className="hidden md:flex flex-col gap-2 w-20">
            {[0, 1].map((i) => (
              <div key={i} className="aspect-square skeleton-shimmer" />
            ))}
          </div>
          <div className="flex-1 aspect-[3/4] skeleton-shimmer" />
        </div>
        {/* Info skeleton */}
        <div className="space-y-4 pt-2">
          <div className="h-3 skeleton-shimmer w-24" />
          <div className="h-9 skeleton-shimmer w-3/4" />
          <div className="h-6 skeleton-shimmer w-1/3" />
          <div className="mt-8 h-12 skeleton-shimmer" />
          <div className="h-12 skeleton-shimmer" />
          <div className="space-y-2 mt-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-3.5 skeleton-shimmer" style={{ width: `${70 + i * 5}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
