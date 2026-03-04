import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { SiInstagram, SiFacebook, SiPinterest, SiYoutube } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-[#1e2a42] text-white/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="py-16 border-b border-white/10">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-serif text-xl tracking-[0.15em] text-white mb-2" data-testid="text-newsletter-title">
              Stay Informed
            </h3>
            <p className="text-sm text-white/60 mb-6">
              Subscribe to receive updates on new arrivals and exclusive offerings.
            </p>
            <form className="flex gap-0" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/20 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors"
                data-testid="input-newsletter-email"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-[#1e2a42] text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-colors"
                data-testid="button-newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-shop">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/collections/antiques" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-all-antiques">All Antiques</Link></li>
              <li><Link href="/collections/antiques?category=Clocks" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-clocks">Clocks</Link></li>
              <li><Link href="/collections/antiques?category=Furniture" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-furniture">Furniture</Link></li>
              <li><Link href="/collections/antiques?category=Jewelry" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-jewelry">Jewelry</Link></li>
              <li><Link href="/collections/antiques?category=Silver" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-silver">Silver</Link></li>
              <li><Link href="/collections/antiques?category=Glass" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-glass">Glass</Link></li>
              <li><Link href="/collections/antiques?category=Decorative+Arts" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-decorative-arts">Decorative Arts</Link></li>
              <li><Link href="/collections/antiques?category=Porcelain+%26+Ceramics" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-porcelain">Porcelain & Ceramics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-about">About</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-our-story">Our Story</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-expertise">Our Expertise</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-gallery">Our Gallery</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-press">Press</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-careers">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-service">Customer Service</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-shipping">Shipping & Returns</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-faq">FAQ</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-terms">Terms & Conditions</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-privacy">Privacy Policy</Link></li>
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-authenticity">Authenticity Guarantee</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.25em] uppercase text-white mb-5 font-medium" data-testid="text-footer-contact">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+15551234567" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-phone">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:info@lunora.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors" data-testid="link-footer-email">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  info@lunora.com
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2 text-sm text-white/60" data-testid="text-footer-address">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  630 Royal Street<br />New York, NY 10012
                </span>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-instagram">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-facebook">
                <SiFacebook className="w-4 h-4" />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-pinterest">
                <SiPinterest className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" data-testid="link-social-youtube">
                <SiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40" data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Lunora Global Antiques. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <Link href="/" className="hover:text-white/60 transition-colors">Terms</Link>
            <Link href="/" className="hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="/" className="hover:text-white/60 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
