import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useSearch } from "wouter";
import { useState, useCallback, useMemo } from "react";
import { Grid3X3, List, ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";

function useQueryParams() {
  const search = useSearch();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function CollectionPage() {
  const [, setLocation] = useLocation();
  const params = useQueryParams();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const page = parseInt(params.get("page") || "1");
  const count = parseInt(params.get("count") || "24");
  const sort = params.get("sort") || "featured";

  const currentFilters = useMemo(() => {
    const filters: Record<string, string> = {};
    const filterKeys = ["category", "period", "maker", "material", "origin", "style", "productType", "minPrice", "maxPrice", "search", "featured"];
    filterKeys.forEach((key) => {
      const val = params.get(key);
      if (val) filters[key] = val;
    });
    return filters;
  }, [params]);

  const queryString = useMemo(() => {
    const qp = new URLSearchParams();
    qp.set("page", String(page));
    qp.set("count", String(count));
    if (sort !== "featured") qp.set("sort", sort);
    Object.entries(currentFilters).forEach(([k, v]) => qp.set(k, v));
    return qp.toString();
  }, [page, count, sort, currentFilters]);

  const { data, isLoading } = useQuery<{ products: Product[]; total: number }>({
    queryKey: ["/api/products", `?${queryString}`],
  });

  const products = data?.products || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / count);
  const startItem = (page - 1) * count + 1;
  const endItem = Math.min(page * count, total);

  const updateUrl = useCallback(
    (updates: Record<string, string | null>) => {
      const newParams = new URLSearchParams(params);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null) {
          newParams.delete(key);
        } else {
          newParams.set(key, value);
        }
      });
      if (!updates.page) {
        newParams.set("page", "1");
      }
      setLocation(`/collections/antiques?${newParams.toString()}`);
    },
    [params, setLocation]
  );

  const handleFilterChange = useCallback(
    (key: string, value: string | null) => {
      updateUrl({ [key]: value, page: "1" });
    },
    [updateUrl]
  );

  const handleClearAll = useCallback(() => {
    setLocation("/collections/antiques");
  }, [setLocation]);

  const handlePageChange = useCallback(
    (newPage: number) => {
      updateUrl({ page: String(newPage) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [updateUrl]
  );

  const handleCountChange = useCallback(
    (newCount: string) => {
      updateUrl({ count: newCount, page: "1" });
    },
    [updateUrl]
  );

  const handleSortChange = useCallback(
    (newSort: string) => {
      updateUrl({ sort: newSort });
    },
    [updateUrl]
  );

  const activeFilterLabel = useMemo(() => {
    if (currentFilters.category) return currentFilters.category;
    if (currentFilters.search) return `Search: "${currentFilters.search}"`;
    if (currentFilters.featured) return "Featured Pieces";
    return "All Antiques";
  }, [currentFilters]);

  const paginationRange = useMemo(() => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("...");
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
        pages.push(i);
      }
      if (page < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  }, [page, totalPages]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="py-4 text-xs text-muted-foreground" data-testid="breadcrumb">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Antiques</span>
          </div>

          <div className="pb-6">
            <h1 className="font-serif text-3xl sm:text-4xl text-foreground tracking-wide mb-2" data-testid="text-collection-title">
              {activeFilterLabel}
            </h1>
            <p className="text-sm text-muted-foreground">
              Discover our curated collection of exceptional antiques and fine art spanning centuries of craftsmanship.
            </p>
          </div>

          <div className="flex items-center justify-between py-3 border-y border-border/50 mb-6 gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase text-foreground"
                data-testid="button-mobile-filters"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </button>
              <span className="text-xs text-muted-foreground hidden sm:block" data-testid="text-product-count">
                {total > 0 ? `Showing ${startItem}-${endItem} of ${total} products` : "No products found"}
              </span>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <label className="text-xs text-muted-foreground hidden sm:block">Sort:</label>
                <select
                  value={sort}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="text-xs bg-transparent border border-border/60 px-2.5 py-1.5 text-foreground focus:outline-none cursor-pointer"
                  data-testid="select-sort"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">A-Z</option>
                  <option value="name-desc">Z-A</option>
                  <option value="newest">Newest</option>
                </select>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
                <span>Show:</span>
                {[24, 30, 36].map((n) => (
                  <button
                    key={n}
                    onClick={() => handleCountChange(String(n))}
                    className={`px-1.5 ${count === n ? "text-foreground font-medium" : "hover:text-foreground"} transition-colors`}
                    data-testid={`button-count-${n}`}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <div className="flex items-center border border-border/60">
                <button
                  onClick={() => setView("grid")}
                  className={`p-1.5 ${view === "grid" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"} transition-colors`}
                  data-testid="button-view-grid"
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`p-1.5 ${view === "list" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"} transition-colors`}
                  data-testid="button-view-list"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-8 pb-16">
            <aside className="hidden lg:block w-60 shrink-0">
              <FilterSidebar
                currentFilters={currentFilters}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearAll}
              />
            </aside>

            <div className="flex-1 min-w-0">
              {isLoading ? (
                <div className={view === "grid" ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6" : "space-y-0"}>
                  {Array.from({ length: count > 12 ? 12 : count }).map((_, i) => (
                    <div key={i} className={view === "grid" ? "" : "flex gap-6 border-b border-border/50 py-6"}>
                      <div className={`${view === "grid" ? "aspect-square" : "w-48 h-48 shrink-0"} bg-muted/50 animate-pulse`} />
                      <div className={view === "grid" ? "pt-3" : "flex-1 py-2"}>
                        <div className="h-2.5 w-16 bg-muted/40 rounded animate-pulse mb-2" />
                        <div className="h-4 w-3/4 bg-muted/50 rounded animate-pulse mb-2" />
                        <div className="h-3.5 w-20 bg-muted/40 rounded animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-20">
                  <p className="font-serif text-xl text-foreground mb-2" data-testid="text-no-products">No products found</p>
                  <p className="text-sm text-muted-foreground mb-6">Try adjusting your filters or search terms.</p>
                  <button
                    onClick={handleClearAll}
                    className="text-xs tracking-[0.15em] uppercase text-foreground underline underline-offset-4 hover:text-accent transition-colors"
                    data-testid="button-clear-all"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <>
                  {view === "grid" ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                      {products.map((product) => (
                        <ProductCard key={product.id} product={product} view="grid" />
                      ))}
                    </div>
                  ) : (
                    <div>
                      {products.map((product) => (
                        <ProductCard key={product.id} product={product} view="list" />
                      ))}
                    </div>
                  )}

                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-1 mt-12 pt-8 border-t border-border/50">
                      <button
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page <= 1}
                        className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        data-testid="button-prev-page"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      {paginationRange.map((p, i) =>
                        p === "..." ? (
                          <span key={`dots-${i}`} className="px-2 text-muted-foreground text-sm">...</span>
                        ) : (
                          <button
                            key={p}
                            onClick={() => handlePageChange(p as number)}
                            className={`w-9 h-9 text-sm transition-colors ${
                              page === p
                                ? "bg-foreground text-background font-medium"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                            data-testid={`button-page-${p}`}
                          >
                            {p}
                          </button>
                        )
                      )}
                      <button
                        onClick={() => handlePageChange(page + 1)}
                        disabled={page >= totalPages}
                        className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        data-testid="button-next-page"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-background shadow-xl overflow-y-auto">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="text-sm tracking-[0.15em] uppercase font-medium" data-testid="text-filter-title">Filters</span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  data-testid="button-close-filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                <FilterSidebar
                  currentFilters={currentFilters}
                  onFilterChange={(key, value) => {
                    handleFilterChange(key, value);
                    setMobileFiltersOpen(false);
                  }}
                  onClearAll={() => {
                    handleClearAll();
                    setMobileFiltersOpen(false);
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
