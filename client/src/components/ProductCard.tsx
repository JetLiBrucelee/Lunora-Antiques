import { useState } from "react";
import { Link } from "wouter";
import { Heart, Palette } from "lucide-react";
import type { Product } from "@shared/schema";
import { categoryIcons, categoryColors, defaultColors } from "@/lib/categories";

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

interface ProductCardProps {
  product: Product;
  view?: "grid" | "list";
}

export default function ProductCard({ product, view = "grid" }: ProductCardProps) {
  const IconComponent = categoryIcons[product.category] || Palette;
  const colors = categoryColors[product.category] || defaultColors;
  const [imgError, setImgError] = useState(false);
  const hasImage = product.images && product.images.length > 0 && product.images[0] && !imgError;

  if (view === "list") {
    return (
      <Link
        href={`/products/${product.slug}`}
        className="group flex gap-6 border-b border-border/50 py-6 first:pt-0 last:border-0"
        data-testid={`card-product-${product.id}`}
      >
        <div className="w-48 h-48 shrink-0 bg-white dark:bg-muted/30 flex items-center justify-center overflow-hidden">
          {hasImage ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-contain p-2"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
              <IconComponent className={`w-12 h-12 ${colors.icon}`} strokeWidth={1} />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 py-1">
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2" data-testid={`text-category-${product.id}`}>
            {product.category}
          </p>
          <h3 className="font-serif text-lg text-foreground group-hover:text-accent transition-colors mb-2 line-clamp-2" data-testid={`text-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {product.shortDescription || product.description.substring(0, 120) + "..."}
          </p>
          <p className="text-base font-medium text-foreground" data-testid={`text-price-${product.id}`}>
            {formatPrice(product.price)}
          </p>
          {product.period && (
            <p className="text-xs text-muted-foreground mt-2">{product.period} &middot; {product.origin}</p>
          )}
        </div>
      </Link>
    );
  }

  return (
    <div className="group relative" data-testid={`card-product-${product.id}`}>
      <Link href={`/products/${product.slug}`} className="block">
        <div className="aspect-square bg-white dark:bg-muted/20 flex items-center justify-center relative overflow-hidden">
          {hasImage ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
              <IconComponent className={`w-16 h-16 ${colors.icon} transition-transform duration-500 group-hover:scale-110`} strokeWidth={1} />
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.02] dark:group-hover:bg-white/5 transition-colors duration-300" />
        </div>
        <div className="pt-3.5 pb-1">
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">
            {product.category}
          </p>
          <h3 className="font-serif text-[15px] leading-snug text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-2" data-testid={`text-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-sm text-foreground font-medium" data-testid={`text-price-${product.id}`}>
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
      <button
        className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 text-foreground/60 hover:text-red-500 backdrop-blur-sm"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        data-testid={`button-wishlist-${product.id}`}
      >
        <Heart className="w-4 h-4" />
      </button>
    </div>
  );
}
