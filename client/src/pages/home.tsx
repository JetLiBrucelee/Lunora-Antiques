import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Shield, Truck, Award, Clock } from "lucide-react";
import type { Product } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

const categories = [
  { name: "Clocks", href: "/collections/antiques?category=Clocks", desc: "Masterpieces of horological art" },
  { name: "Furniture", href: "/collections/antiques?category=Furniture", desc: "Exceptional period furnishings" },
  { name: "Jewelry", href: "/collections/antiques?category=Jewelry", desc: "Rare and precious adornments" },
  { name: "Silver", href: "/collections/antiques?category=Silver", desc: "Sterling craftsmanship" },
  { name: "Glass", href: "/collections/antiques?category=Glass", desc: "Luminous works of art" },
  { name: "Decorative Arts", href: "/collections/antiques?category=Decorative+Arts", desc: "Objects of beauty and wonder" },
  { name: "Porcelain & Ceramics", href: "/collections/antiques?category=Porcelain+%26+Ceramics", desc: "Exquisite ceramic treasures" },
  { name: "Lighting", href: "/collections/antiques?category=Lighting", desc: "Brilliant illumination" },
];

export default function HomePage() {
  const { data: featuredProducts } = useQuery<Product[]>({
    queryKey: ["/api/featured"],
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="relative bg-[#1e2a42] text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e2a42] via-[#2a3a56] to-[#1a2438]" />
          <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 py-24 sm:py-32 lg:py-40">
            <div className="max-w-2xl">
              <p className="text-[11px] tracking-[0.35em] uppercase text-white/50 mb-4" data-testid="text-hero-label">
                Established 2024
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 tracking-wide" data-testid="text-hero-title">
                Extraordinary Antiques for Discerning Collectors
              </h1>
              <p className="text-base sm:text-lg text-white/60 leading-relaxed mb-10 max-w-lg">
                Discover centuries of craftsmanship. From magnificent clocks to rare porcelain, 
                each piece in our collection tells a story of exceptional artistry.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/collections/antiques"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#1e2a42] text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-colors"
                  data-testid="link-hero-explore"
                >
                  Explore Collection
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/collections/antiques?featured=true"
                  className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/30 text-white text-xs tracking-[0.2em] uppercase hover:bg-white/10 transition-colors"
                  data-testid="link-hero-featured"
                >
                  Featured Pieces
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-3">Browse By</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-foreground tracking-wide" data-testid="text-categories-title">
                Our Collections
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className="group text-center p-6 sm:p-8 border border-border/50 hover:border-border transition-all duration-300"
                  data-testid={`link-category-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <h3 className="font-serif text-lg sm:text-xl text-foreground group-hover:text-accent transition-colors mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{cat.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/collections/antiques" className="group block relative overflow-hidden bg-white" data-testid="link-featured-highlight-1">
                <div className="aspect-[4/3] flex items-center justify-center p-6">
                  <img
                    src="/images/featured/featured-1.png"
                    alt="Featured Antique"
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </Link>
              <Link href="/collections/antiques" className="group block relative overflow-hidden bg-white" data-testid="link-featured-highlight-2">
                <div className="aspect-[4/3] flex items-center justify-center p-6">
                  <img
                    src="/images/featured/featured-2.png"
                    alt="Featured Antique"
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {featuredProducts && featuredProducts.length > 0 && (
          <section className="py-20 bg-muted/30">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-3">Hand Selected</p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-foreground tracking-wide" data-testid="text-featured-title">
                    Featured Pieces
                  </h2>
                </div>
                <Link
                  href="/collections/antiques?featured=true"
                  className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors hidden sm:flex items-center gap-1.5"
                  data-testid="link-view-all-featured"
                >
                  View All <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {featuredProducts.slice(0, 8).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-20 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-3">Our Heritage</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-foreground tracking-wide mb-6" data-testid="text-about-title">
                  A Legacy of Excellence
                </h2>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    Lunora Global Antiques brings together the finest antiques, fine art, and luxury collectibles 
                    from around the world. Our curators travel to the most prestigious estates, auctions, and 
                    private collections to source exceptional pieces spanning centuries of craftsmanship.
                  </p>
                  <p>
                    Every item in our collection undergoes rigorous authentication and condition assessment by 
                    our team of expert specialists. We are committed to providing our clients with pieces of 
                    unquestionable provenance and outstanding quality.
                  </p>
                  <p>
                    Whether you are an established collector, a design enthusiast, or discovering the world 
                    of antiques for the first time, our knowledgeable team is here to guide you.
                  </p>
                </div>
                <Link
                  href="/collections/antiques"
                  className="inline-flex items-center gap-2 mt-8 text-xs tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors group"
                  data-testid="link-about-explore"
                >
                  Explore Our Collection
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="bg-gradient-to-br from-[#1e2a42] to-[#2a3a56] p-12 sm:p-16 text-white/80">
                <div className="space-y-8">
                  <div>
                    <p className="font-serif text-4xl text-white mb-1">200+</p>
                    <p className="text-xs tracking-[0.2em] uppercase text-white/50">Curated Pieces</p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl text-white mb-1">6</p>
                    <p className="text-xs tracking-[0.2em] uppercase text-white/50">Centuries Represented</p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl text-white mb-1">15+</p>
                    <p className="text-xs tracking-[0.2em] uppercase text-white/50">Countries of Origin</p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl text-white mb-1">100%</p>
                    <p className="text-xs tracking-[0.2em] uppercase text-white/50">Authenticity Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30 border-t border-border/50">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-6">
              <div className="text-center">
                <Shield className="w-6 h-6 mx-auto mb-3 text-muted-foreground" />
                <h4 className="text-xs tracking-[0.15em] uppercase text-foreground font-medium mb-1" data-testid="text-guarantee">Authenticity Guarantee</h4>
                <p className="text-xs text-muted-foreground">Every piece verified by experts</p>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-3 text-muted-foreground" />
                <h4 className="text-xs tracking-[0.15em] uppercase text-foreground font-medium mb-1" data-testid="text-free-shipping">Free Shipping</h4>
                <p className="text-xs text-muted-foreground">Complimentary worldwide delivery</p>
              </div>
              <div className="text-center">
                <Award className="w-6 h-6 mx-auto mb-3 text-muted-foreground" />
                <h4 className="text-xs tracking-[0.15em] uppercase text-foreground font-medium mb-1" data-testid="text-expert-service">Expert Service</h4>
                <p className="text-xs text-muted-foreground">Personalized collector guidance</p>
              </div>
              <div className="text-center">
                <Clock className="w-6 h-6 mx-auto mb-3 text-muted-foreground" />
                <h4 className="text-xs tracking-[0.15em] uppercase text-foreground font-medium mb-1" data-testid="text-heritage">Rich Heritage</h4>
                <p className="text-xs text-muted-foreground">Spanning six centuries</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
