import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useState } from "react";

interface FilterOptions {
  categories: string[];
  periods: string[];
  makers: string[];
  materials: string[];
  origins: string[];
  styles: string[];
  productTypes: string[];
}

interface FilterSidebarProps {
  currentFilters: Record<string, string>;
  onFilterChange: (key: string, value: string | null) => void;
  onClearAll: () => void;
}

interface FilterSectionProps {
  title: string;
  options: string[];
  filterKey: string;
  activeValue: string | undefined;
  onSelect: (key: string, value: string | null) => void;
}

function FilterSection({ title, options, filterKey, activeValue, onSelect }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const displayOptions = showAll ? options : options.slice(0, 6);
  const hasMore = options.length > 6;

  if (options.length === 0) return null;

  return (
    <div className="border-b border-border/50 py-4 first:pt-0">
      <button
        className="flex items-center justify-between w-full text-left group"
        onClick={() => setIsOpen(!isOpen)}
        data-testid={`button-filter-${filterKey}`}
      >
        <span className="text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">
          {title}
        </span>
        {isOpen ? (
          <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        )}
      </button>
      {isOpen && (
        <div className="mt-3 space-y-1.5">
          {displayOptions.map((option) => (
            <button
              key={option}
              className={`block w-full text-left text-sm py-1 transition-colors ${
                activeValue === option
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => onSelect(filterKey, activeValue === option ? null : option)}
              data-testid={`filter-option-${filterKey}-${option.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <span className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 border shrink-0 flex items-center justify-center ${
                  activeValue === option
                    ? "border-foreground bg-foreground"
                    : "border-muted-foreground/40"
                }`}>
                  {activeValue === option && (
                    <svg className="w-2.5 h-2.5 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                {option}
              </span>
            </button>
          ))}
          {hasMore && (
            <button
              className="text-xs text-muted-foreground hover:text-foreground transition-colors mt-1 underline underline-offset-2"
              onClick={() => setShowAll(!showAll)}
              data-testid={`button-show-more-${filterKey}`}
            >
              {showAll ? "Show less" : `Show all ${options.length}`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function FilterSidebar({ currentFilters, onFilterChange, onClearAll }: FilterSidebarProps) {
  const { data: filterOptions } = useQuery<FilterOptions>({
    queryKey: ["/api/filters"],
  });

  const activeFilterCount = Object.keys(currentFilters).filter(
    (k) => !["page", "count", "sort"].includes(k)
  ).length;

  const priceRanges = [
    { label: "Under $10,000", min: 0, max: 10000 },
    { label: "$10,000 - $25,000", min: 10000, max: 25000 },
    { label: "$25,000 - $50,000", min: 25000, max: 50000 },
    { label: "$50,000 - $100,000", min: 50000, max: 100000 },
    { label: "Over $100,000", min: 100000, max: undefined },
  ];

  const activePriceLabel = (() => {
    const min = currentFilters.minPrice;
    const max = currentFilters.maxPrice;
    if (!min && !max) return undefined;
    return priceRanges.find(
      (r) => String(r.min) === min && String(r.max ?? "") === (max ?? "")
    )?.label;
  })();

  const handlePriceSelect = (min: number, max: number | undefined) => {
    const currentMin = currentFilters.minPrice;
    const currentMax = currentFilters.maxPrice;
    if (String(min) === currentMin && String(max ?? "") === (currentMax ?? "")) {
      onFilterChange("minPrice", null);
      onFilterChange("maxPrice", null);
    } else {
      onFilterChange("minPrice", String(min));
      if (max !== undefined) {
        onFilterChange("maxPrice", String(max));
      } else {
        onFilterChange("maxPrice", null);
      }
    }
  };

  if (!filterOptions) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="border-b border-border/50 py-4">
            <div className="h-3 w-20 bg-muted rounded animate-pulse mb-3" />
            <div className="space-y-2">
              <div className="h-3 w-32 bg-muted/60 rounded animate-pulse" />
              <div className="h-3 w-28 bg-muted/60 rounded animate-pulse" />
              <div className="h-3 w-36 bg-muted/60 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {activeFilterCount > 0 && (
        <div className="pb-4 mb-2 border-b border-border/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] tracking-[0.2em] uppercase text-foreground font-medium">
              Active Filters
            </span>
            <button
              onClick={onClearAll}
              className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
              data-testid="button-clear-filters"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(currentFilters)
              .filter(([k]) => !["page", "count", "sort"].includes(k))
              .map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => onFilterChange(key, null)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-muted text-xs text-foreground"
                  data-testid={`button-remove-filter-${key}`}
                >
                  {value}
                  <X className="w-3 h-3" />
                </button>
              ))}
          </div>
        </div>
      )}

      <FilterSection
        title="Category"
        options={filterOptions.categories}
        filterKey="category"
        activeValue={currentFilters.category}
        onSelect={onFilterChange}
      />
      <FilterSection
        title="Period"
        options={filterOptions.periods}
        filterKey="period"
        activeValue={currentFilters.period}
        onSelect={onFilterChange}
      />
      <FilterSection
        title="Maker / Artist"
        options={filterOptions.makers}
        filterKey="maker"
        activeValue={currentFilters.maker}
        onSelect={onFilterChange}
      />
      <FilterSection
        title="Material"
        options={filterOptions.materials}
        filterKey="material"
        activeValue={currentFilters.material}
        onSelect={onFilterChange}
      />
      <FilterSection
        title="Origin"
        options={filterOptions.origins}
        filterKey="origin"
        activeValue={currentFilters.origin}
        onSelect={onFilterChange}
      />
      <FilterSection
        title="Style"
        options={filterOptions.styles}
        filterKey="style"
        activeValue={currentFilters.style}
        onSelect={onFilterChange}
      />
      <FilterSection
        title="Product Type"
        options={filterOptions.productTypes}
        filterKey="productType"
        activeValue={currentFilters.productType}
        onSelect={onFilterChange}
      />

      <div className="border-b border-border/50 py-4">
        <span className="text-[11px] tracking-[0.2em] uppercase text-foreground font-medium block mb-3">
          Price
        </span>
        <div className="space-y-1.5">
          {priceRanges.map((range) => (
            <button
              key={range.label}
              className={`block w-full text-left text-sm py-1 transition-colors ${
                activePriceLabel === range.label
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => handlePriceSelect(range.min, range.max)}
              data-testid={`filter-price-${range.label.toLowerCase().replace(/[\s$,+]/g, '-')}`}
            >
              <span className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 border shrink-0 flex items-center justify-center ${
                  activePriceLabel === range.label
                    ? "border-foreground bg-foreground"
                    : "border-muted-foreground/40"
                }`}>
                  {activePriceLabel === range.label && (
                    <svg className="w-2.5 h-2.5 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                {range.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
