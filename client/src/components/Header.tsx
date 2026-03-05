import { Link, useLocation } from "wouter";
import { Search, User, Heart, ShoppingBag, Phone, MapPin, Menu, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const navLinks = [
  { label: "All Antiques", href: "/collections/antiques" },
  { label: "Fine Art", href: "/collections/antiques?category=Decorative+Arts" },
  { label: "Jewelry", href: "/collections/antiques?category=Jewelry" },
  { label: "Furniture", href: "/collections/antiques?category=Furniture" },
  { label: "Silver", href: "/collections/antiques?category=Silver" },
  { label: "Clocks", href: "/collections/antiques?category=Clocks" },
  { label: "Glass", href: "/collections/antiques?category=Glass" },
  { label: "Lighting", href: "/collections/antiques?category=Lighting" },
];

function HeaderDropdown({ testId, icon, children, className, align = "right" }: {
  testId: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className || ""}`}>
      <button
        onClick={() => setOpen(!open)}
        className="p-2 text-foreground/70 hover:text-foreground transition-colors"
        data-testid={testId}
      >
        {icon}
      </button>
      {open && (
        <div
          className={`absolute top-full mt-2 bg-card border border-border shadow-lg z-50 ${
            align === "right" ? "right-0" : "left-0"
          }`}
          onClick={() => setOpen(false)}
          data-testid={`${testId}-dropdown`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/collections/antiques?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#1e2a42] text-white/90">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-between h-9 text-[10px] tracking-[0.2em] uppercase">
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+12562731013"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              data-testid="link-phone"
            >
              <Phone className="w-3 h-3" />
              256 273-1013
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              Freeport, NY
            </span>
          </div>
          <div className="mx-auto md:mx-0">
            <span className="tracking-[0.25em]" data-testid="text-shipping">Complimentary Worldwide Shipping</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/collections/antiques" className="hover:text-white transition-colors" data-testid="link-topbar-shop">
              Shop
            </Link>
            <Link href="/about" className="hover:text-white transition-colors" data-testid="link-topbar-about">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors" data-testid="link-topbar-contact">
              Contact
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-card border-b border-border/50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[72px]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-foreground/70 hover:text-foreground transition-colors"
              data-testid="button-search-toggle"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
          </div>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center select-none" data-testid="link-logo">
            <span className="font-serif text-[20px] sm:text-[26px] tracking-[0.12em] text-foreground leading-none" style={{ fontWeight: 600 }}>
              COURTSTAWAR
            </span>
            <span className="text-[7px] sm:text-[8.5px] tracking-[0.35em] text-muted-foreground/70 uppercase mt-[3px] leading-none" style={{ fontWeight: 400 }}>
              Global Antiques
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <HeaderDropdown
              testId="button-account"
              icon={<User className="w-[18px] h-[18px]" />}
              align="right"
            >
              <div className="w-64 p-5" data-testid="dropdown-account">
                <h3 className="font-serif text-base mb-4 text-foreground">My Account</h3>
                <div className="space-y-2">
                  <Link href="/contact" className="block w-full px-4 py-2.5 text-xs tracking-[0.15em] uppercase text-center bg-[#1e2a42] text-white hover:bg-[#2a3a56] transition-colors" data-testid="link-sign-in">
                    Sign In
                  </Link>
                  <Link href="/contact" className="block w-full px-4 py-2.5 text-xs tracking-[0.15em] uppercase text-center border border-border text-foreground hover:bg-muted transition-colors" data-testid="link-register">
                    Create Account
                  </Link>
                </div>
                <div className="mt-4 pt-4 border-t border-border/50 space-y-2">
                  <Link href="/collections/antiques" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-dropdown-orders">Order History</Link>
                  <Link href="/shipping" className="block text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-dropdown-shipping">Shipping Info</Link>
                </div>
              </div>
            </HeaderDropdown>
            <HeaderDropdown
              testId="button-wishlist"
              icon={<Heart className="w-[18px] h-[18px]" />}
              className="hidden sm:block"
              align="right"
            >
              <div className="w-72 p-5" data-testid="dropdown-wishlist">
                <h3 className="font-serif text-base mb-3 text-foreground">Wishlist</h3>
                <div className="flex flex-col items-center py-6 text-center">
                  <Heart className="w-10 h-10 text-muted-foreground/30 mb-3" />
                  <p className="text-sm text-muted-foreground mb-1">Your wishlist is empty</p>
                  <p className="text-xs text-muted-foreground/70 mb-4">Save pieces you love for later</p>
                  <Link href="/collections/antiques" className="text-xs tracking-[0.15em] uppercase text-foreground underline underline-offset-4 hover:text-accent transition-colors" data-testid="link-wishlist-browse">
                    Browse Collection
                  </Link>
                </div>
              </div>
            </HeaderDropdown>
            <HeaderDropdown
              testId="button-cart"
              icon={<ShoppingBag className="w-[18px] h-[18px]" />}
              align="right"
            >
              <div className="w-72 p-5" data-testid="dropdown-cart">
                <h3 className="font-serif text-base mb-3 text-foreground">Shopping Bag</h3>
                <div className="flex flex-col items-center py-6 text-center">
                  <ShoppingBag className="w-10 h-10 text-muted-foreground/30 mb-3" />
                  <p className="text-sm text-muted-foreground mb-1">Your bag is empty</p>
                  <p className="text-xs text-muted-foreground/70 mb-4">Add extraordinary pieces to your collection</p>
                  <Link href="/collections/antiques" className="text-xs tracking-[0.15em] uppercase text-foreground underline underline-offset-4 hover:text-accent transition-colors" data-testid="link-cart-browse">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </HeaderDropdown>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-border/50 bg-white dark:bg-card">
            <form onSubmit={handleSearch} className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex gap-3">
              <input
                type="search"
                placeholder="Search our collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2.5 border border-border bg-transparent text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                data-testid="input-search"
                autoFocus
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#1e2a42] text-white text-xs tracking-[0.15em] uppercase hover:bg-[#2a3a56] transition-colors"
                data-testid="button-search-submit"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      <nav className="bg-white dark:bg-card border-b border-border/50 hidden md:block">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-center gap-7 lg:gap-10 h-11">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[11px] tracking-[0.2em] uppercase text-foreground/75 hover:text-foreground transition-colors relative group"
              data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {link.label}
              <span className="absolute left-0 -bottom-[1px] w-0 h-[1px] bg-foreground group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-card border-b border-border shadow-lg">
          <div className="px-4 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block text-[11px] tracking-[0.2em] uppercase text-foreground/80 py-3 border-b border-border/30 last:border-0"
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/about"
              className="block text-[11px] tracking-[0.2em] uppercase text-foreground/80 py-3 border-b border-border/30"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-about"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-[11px] tracking-[0.2em] uppercase text-foreground/80 py-3"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
