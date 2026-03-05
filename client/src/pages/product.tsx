import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { Heart, Share2, Shield, Truck, ArrowLeft, Palette, X } from "lucide-react";
import type { Product } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { categoryIcons, categoryColors, defaultColors } from "@/lib/categories";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: ["/api/products", slug],
  });

  const { data: relatedData } = useQuery<{ products: Product[]; total: number }>({
    queryKey: ["/api/products", `?category=${encodeURIComponent(product?.category || "")}&count=4`],
    enabled: !!product?.category,
  });

  const relatedProducts = relatedData?.products?.filter(p => p.id !== product?.id).slice(0, 4) || [];
  const [imgError, setImgError] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: "", email: "", phone: "", message: "" });
  const { toast } = useToast();

  const inquiryMutation = useMutation({
    mutationFn: async (data: { name: string; email: string; phone: string; message: string; productName: string; productItemNumber: string | null }) => {
      const res = await apiRequest("POST", "/api/inquire", data);
      return res.json();
    },
    onSuccess: (data) => {
      if (data.mailtoFallback) {
        const subject = encodeURIComponent(`Inquiry: ${product?.name || ''} (${product?.itemNumber || ''})`);
        const body = encodeURIComponent(`Name: ${inquiryForm.name}\nEmail: ${inquiryForm.email}\nPhone: ${inquiryForm.phone}\n\nProduct: ${product?.name}\nItem Number: ${product?.itemNumber}\n\nMessage:\n${inquiryForm.message}`);
        window.open(`mailto:eli@courtstawar.com?subject=${subject}&body=${body}`, '_blank');
      }
      toast({ title: "Inquiry Sent", description: "Thank you for your interest. We will respond within 24 hours." });
      setInquiryOpen(false);
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to send inquiry. Please email us directly at eli@courtstawar.com", variant: "destructive" });
    },
  });

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Skeleton className="aspect-square" />
              <div className="space-y-4">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-32 w-full" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-serif text-2xl text-foreground mb-2" data-testid="text-not-found">Product Not Found</h2>
            <p className="text-sm text-muted-foreground mb-6">The item you're looking for may have been sold or moved.</p>
            <Link
              href="/collections/antiques"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors"
              data-testid="link-back-to-collection"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Collection
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const IconComponent = categoryIcons[product.category] || Palette;
  const colors = categoryColors[product.category] || defaultColors;
  const hasImage = product.images && product.images.length > 0 && product.images[0] && !imgError;

  const details = [
    { label: "Item Number", value: product.itemNumber },
    { label: "Period", value: product.period },
    { label: "Maker / Artist", value: product.maker },
    { label: "Category", value: product.category },
    { label: "Material", value: product.material },
    { label: "Origin", value: product.origin },
    { label: "Style", value: product.style },
    { label: "Product Type", value: product.productType },
    { label: "Dimensions", value: product.dimensions },
  ].filter(d => d.value);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="py-4 text-xs text-muted-foreground flex items-center gap-2 flex-wrap" data-testid="breadcrumb">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link href="/collections/antiques" className="hover:text-foreground transition-colors">Antiques</Link>
            <span>/</span>
            {product.category !== "Antiques" && (
              <>
                <Link
                  href={`/collections/antiques?category=${encodeURIComponent(product.category)}`}
                  className="hover:text-foreground transition-colors"
                >
                  {product.category}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-foreground line-clamp-1">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 pb-16">
            <div>
              <div className={`aspect-square ${hasImage ? 'bg-white dark:bg-muted/20' : `bg-gradient-to-br ${colors.bg}`} flex items-center justify-center sticky top-36 overflow-hidden`}>
                {hasImage ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain p-6"
                    data-testid="img-product-main"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <IconComponent className={`w-32 h-32 ${colors.icon}`} strokeWidth={0.8} />
                )}
              </div>
            </div>

            <div className="py-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-3" data-testid="text-product-category">
                {product.category}
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl text-foreground tracking-wide leading-snug mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="text-2xl font-medium text-foreground mb-6" data-testid="text-product-price">
                {formatPrice(product.price)}
              </p>

              <div className="border-t border-border/50 pt-6 mb-6">
                <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-product-description">
                  {product.description}
                </p>
              </div>

              <div className="flex gap-3 mb-8">
                <button
                  onClick={() => setInquiryOpen(true)}
                  className="flex-1 py-3.5 bg-[#1e2a42] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#2a3a56] transition-colors"
                  data-testid="button-inquire"
                >
                  Inquire About This Piece
                </button>
                <button
                  className="p-3.5 border border-border text-foreground/60 hover:text-red-500 hover:border-red-200 transition-colors"
                  data-testid="button-wishlist"
                >
                  <Heart className="w-5 h-5" />
                </button>
                <button
                  className="p-3.5 border border-border text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-colors"
                  data-testid="button-share"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              <div className="border border-border/50 divide-y divide-border/50 mb-8">
                {details.map((detail) => (
                  <div key={detail.label} className="flex justify-between px-4 py-3">
                    <span className="text-xs tracking-[0.1em] uppercase text-muted-foreground">{detail.label}</span>
                    <span className="text-sm text-foreground text-right" data-testid={`text-detail-${detail.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-muted/30">
                  <Shield className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-foreground mb-0.5">Authenticity Guarantee</p>
                    <p className="text-[11px] text-muted-foreground">Verified by our experts</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-muted/30">
                  <Truck className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-foreground mb-0.5">Free Shipping</p>
                    <p className="text-[11px] text-muted-foreground">Worldwide delivery included</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="border-t border-border/50 py-16">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-2">You May Also Like</p>
                  <h2 className="font-serif text-2xl text-foreground tracking-wide" data-testid="text-related-title">
                    Related Pieces
                  </h2>
                </div>
                <Link
                  href={`/collections/antiques?category=${encodeURIComponent(product.category)}`}
                  className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
                  data-testid="link-view-all-related"
                >
                  View All {product.category}
                </Link>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl tracking-wide">Inquire About This Piece</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground mb-4">
            <p className="font-medium text-foreground">{product.name}</p>
            <p>Item No. {product.itemNumber} &mdash; {formatPrice(product.price)}</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              inquiryMutation.mutate({
                ...inquiryForm,
                productName: product.name,
                productItemNumber: product.itemNumber,
              });
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-foreground mb-1.5">Name *</label>
              <input
                type="text"
                required
                value={inquiryForm.name}
                onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                className="w-full px-3 py-2.5 border border-border bg-transparent text-foreground text-sm focus:outline-none focus:border-foreground/30 transition-colors"
                data-testid="input-inquiry-name"
              />
            </div>
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-foreground mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={inquiryForm.email}
                onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                className="w-full px-3 py-2.5 border border-border bg-transparent text-foreground text-sm focus:outline-none focus:border-foreground/30 transition-colors"
                data-testid="input-inquiry-email"
              />
            </div>
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-foreground mb-1.5">Phone</label>
              <input
                type="tel"
                value={inquiryForm.phone}
                onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                className="w-full px-3 py-2.5 border border-border bg-transparent text-foreground text-sm focus:outline-none focus:border-foreground/30 transition-colors"
                data-testid="input-inquiry-phone"
              />
            </div>
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-foreground mb-1.5">Message *</label>
              <textarea
                required
                rows={4}
                value={inquiryForm.message}
                onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                className="w-full px-3 py-2.5 border border-border bg-transparent text-foreground text-sm focus:outline-none focus:border-foreground/30 transition-colors resize-none"
                placeholder={`I am interested in the ${product.name}. Please provide additional details.`}
                data-testid="input-inquiry-message"
              />
            </div>
            <button
              type="submit"
              disabled={inquiryMutation.isPending}
              className="w-full py-3.5 bg-[#1e2a42] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#2a3a56] transition-colors disabled:opacity-50"
              data-testid="button-inquiry-submit"
            >
              {inquiryMutation.isPending ? "Sending..." : "Send Inquiry"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
