import { Link } from "wouter";
import { Phone, MapPin, ChevronUp } from "lucide-react";
import { SiInstagram, SiFacebook, SiPinterest, SiYoutube, SiLinkedin, SiX } from "react-icons/si";
import { useState } from "react";

function RareAntiquesSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-background border-t border-border/50">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-12 text-center">
        <h2 className="font-serif text-lg sm:text-xl tracking-[0.15em] uppercase text-foreground mb-6" data-testid="text-rare-antiques-title">
          Fine Art, Antiques & Jewels Since 2007
        </h2>
        <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
          <p>
            Looking to buy antiques online or want to visit our gallery in Freeport? Courtstawar Global Antiques offers a wide selection of rare antiques for sale, including{" "}
            <Link href="/collections/antiques?category=Silver" className="text-accent hover:underline">antique silver</Link>, glassware, porcelain,{" "}
            <Link href="/collections/antiques?category=Clocks" className="text-accent hover:underline">clocks</Link>,
            objets d'art, rare numismatics,{" "}
            <Link href="/collections/antiques?category=Furniture" className="text-accent hover:underline">vintage furniture</Link>,{" "}
            <Link href="/collections/antiques?category=Decorative+Arts" className="text-accent hover:underline">decorative art</Link>, and other unique vintage pieces.
            These fine antiques, along with an extensive selection of{" "}
            <Link href="/collections/antiques?category=Decorative+Arts" className="text-accent hover:underline">original fine art</Link> and vintage{" "}
            <Link href="/collections/antiques?category=Jewelry" className="text-accent hover:underline">jewelry</Link>,
            are available whether you wish to buy antiques online or in our Freeport gallery.
          </p>
          {expanded && (
            <>
              <p>
                You can buy fine antiques online with confidence, whether you are looking to purchase an original painting, sculpture, artifact, silverware, art deco glass, or otherwise. We back every item we sell
                with an unparalleled 125% guarantee, giving you the assurance you need to shop our exquisite, rare antiques for sale. Browse from{" "}
                <Link href="/collections/antiques?category=Jewelry" className="text-accent hover:underline">fine estate jewelry</Link> pieces to one of a kind antique grandfather clocks.
              </p>
              <p>
                Our abundant collection of antique and vintage items is unmatched. Now is the perfect opportunity to find a rare antique piece or antique collectibles to display in your home. Our selection of
                antiques ranges anywhere from{" "}
                <Link href="/collections/antiques?category=Furniture" className="text-accent hover:underline">antique furniture</Link> such as rare Rococo style antique beds and antique gaming tables to{" "}
                <Link href="/collections/antiques?category=Clocks" className="text-accent hover:underline">antique clocks</Link>, including original Patek Philippe tower clocks.
              </p>
              <p>
                If you are an antique lover, we are confident you will find something unique to add to your collection. Whether you're searching for art glass, wood furniture, metal figurines, or ceramic sculptures,
                Courtstawar Global Antiques' online antique store and Freeport gallery offers important antiques ranging from ancient history to the 19th century. Our entire collection includes diverse art and collectibles,
                catering to all antique enthusiasts. Find your treasure now! Get started today and browse all of the fine antique pieces and other available antiques online in our online shop or come visit us in Freeport.
              </p>
            </>
          )}
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-6 text-sm font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4"
          data-testid="button-show-more"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      </div>
    </section>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <RareAntiquesSection />

      <footer className="bg-[#1e2a42] text-white/80 relative">
        <button
          onClick={scrollToTop}
          className="absolute -top-5 left-6 sm:left-8 flex items-center gap-1.5 px-4 py-2 bg-white text-[#1e2a42] text-[10px] tracking-[0.15em] uppercase font-medium hover:bg-gray-100 transition-colors shadow-md"
          data-testid="button-back-to-top"
        >
          <ChevronUp className="w-3.5 h-3.5" />
          back to top
        </button>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="pt-16 pb-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            <div>
              <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-shop">Shop</h4>
              <ul className="space-y-3">
                <li><Link href="/collections/antiques?sort=newest" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-recent">Recent Acquisitions</Link></li>
                <li><Link href="/collections/antiques" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-all-antiques">Antiques</Link></li>
                <li><Link href="/collections/antiques?category=Jewelry" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-jewelry">Jewelry</Link></li>
                <li><Link href="/collections/antiques?category=Furniture" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-furniture">Furniture</Link></li>
                <li><Link href="/collections/antiques?category=Silver" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-silver">Silver</Link></li>
                <li><Link href="/collections/antiques?category=Decorative+Arts" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-fine-art">Fine Art</Link></li>
                <li><Link href="/collections/antiques?category=Glass" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-glass">Glass</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-help">Can We Help?</h4>
              <ul className="space-y-3">
                <li><Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-customer-care">Customer Care</Link></li>
                <li><Link href="/faq" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-faq">FAQs</Link></li>
                <li><Link href="/shipping" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-shipping">Shipping & Returns</Link></li>
                <li><Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-contact">Contact Us</Link></li>
                <li>
                  <a href="tel:+12562731013" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-phone">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    256 273-1013
                  </a>
                </li>
              </ul>

              <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mt-8 mb-5 font-medium" data-testid="text-footer-company">Our Company</h4>
              <ul className="space-y-3">
                <li><Link href="/about" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-about">About Us</Link></li>
                <li><Link href="/authenticity" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-confidence">Buy with Confidence</Link></li>
                <li><Link href="/terms" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-terms">Terms & Conditions</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-location">Freeport</h4>
              <div className="text-sm text-white/60 space-y-1 mb-3">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    132-136 Sunrise Highway<br />
                    Freeport, NY 11520
                  </span>
                </p>
              </div>
              <div className="text-sm text-white/60 space-y-1 mb-3 pl-[22px]">
                <p>Monday — Saturday</p>
                <p>9:00AM — 5:15PM</p>
              </div>
              <a
                href="https://www.google.com/maps/search/132-136+Sunrise+Highway+Freeport+NY+11520"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/60 hover:text-white transition-colors underline underline-offset-2 pl-[22px]"
                data-testid="link-footer-map"
              >
                View Map
              </a>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-newsletter">
                Get The Latest From Courtstawar
              </h4>
              <form className="flex gap-0 mb-6" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/20 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors"
                  data-testid="input-newsletter-email"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-[#1e2a42] text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-colors"
                  data-testid="button-newsletter-submit"
                >
                  Join
                </button>
              </form>
              <div className="flex items-center gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-facebook">
                  <SiFacebook className="w-5 h-5" />
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-pinterest">
                  <SiPinterest className="w-5 h-5" />
                </a>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-x">
                  <SiX className="w-5 h-5" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-instagram">
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-youtube">
                  <SiYoutube className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-linkedin">
                  <SiLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center sm:items-start">
              <Link href="/" className="flex flex-col items-center sm:items-start select-none mb-2" data-testid="link-footer-logo">
                <span className="font-serif text-[18px] tracking-[0.12em] text-white leading-none" style={{ fontWeight: 600 }}>
                  COURTSTAWAR
                </span>
                <span className="text-[7px] tracking-[0.3em] text-white/45 uppercase mt-[3px] leading-none">
                  Fine Art &middot; Antiques &middot; Jewels
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/40">
              <span>&copy; {new Date().getFullYear()} Courtstawar Global Antiques</span>
              <span>|</span>
              <Link href="/privacy" className="hover:text-white/60 transition-colors" data-testid="link-footer-privacy">Privacy</Link>
              <span>|</span>
              <Link href="/collections/antiques" className="hover:text-white/60 transition-colors" data-testid="link-footer-sitemap">Site Map</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
