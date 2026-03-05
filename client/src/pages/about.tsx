import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Our Heritage</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-about-heading">
              Our Story
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
              <p data-testid="text-about-intro">
                Courtstawar Global Antiques was founded with a singular vision: to connect discerning collectors with the
                finest antiques, fine art, and luxury collectibles from around the world. Our passion for exceptional
                craftsmanship and historical significance drives every acquisition we make.
              </p>
              <p>
                Our team of expert curators travels to the most prestigious estates, auctions, and private collections
                across the globe to source extraordinary pieces spanning centuries of artistry. From magnificent Georgian
                silver to rare Art Nouveau glass, from opulent Edwardian jewelry to stately period furniture, each item
                in our collection has been carefully selected for its beauty, provenance, and historical importance.
              </p>

              <h2 className="font-serif text-2xl text-foreground tracking-wide pt-4" data-testid="text-about-mission-heading">
                Our Mission
              </h2>
              <p>
                We believe that antiques are more than objects; they are tangible connections to the past. Each piece
                tells a story of the artisans who created it, the patrons who commissioned it, and the generations who
                treasured it. Our mission is to preserve these stories and pass them on to a new generation of collectors
                who appreciate the beauty of exceptional craftsmanship.
              </p>

              <h2 className="font-serif text-2xl text-foreground tracking-wide pt-4" data-testid="text-about-expertise-heading">
                Our Expertise
              </h2>
              <p>
                Every item in our collection undergoes rigorous authentication and condition assessment by our team of
                specialists. We work with leading experts in horology, gemology, decorative arts, and fine art to ensure
                that every piece we offer meets the highest standards of quality and authenticity.
              </p>
              <p>
                Our areas of expertise include:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Period furniture from the 17th to 20th centuries</li>
                <li>Fine and decorative arts</li>
                <li>Antique and estate jewelry</li>
                <li>Sterling silver and silverplate</li>
                <li>Antique clocks and timepieces</li>
                <li>Art glass and crystal</li>
                <li>Porcelain and ceramics</li>
                <li>Antique lighting and chandeliers</li>
              </ul>

              <h2 className="font-serif text-2xl text-foreground tracking-wide pt-4" data-testid="text-about-commitment-heading">
                Our Commitment
              </h2>
              <p>
                Whether you are an established collector, a design enthusiast, or discovering the world of antiques for
                the first time, our knowledgeable team is here to guide you. We offer personalized consultations,
                complimentary worldwide shipping, and a comprehensive authenticity guarantee on every piece we sell.
              </p>
              <p>
                Visit our gallery at 132-136 Sunrise Highway, Freeport, NY 11520, or browse our collection online. We
                look forward to helping you discover your next treasured piece.
              </p>

              <div className="pt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1e2a42] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#2a3a56] transition-colors"
                  data-testid="link-about-contact"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
