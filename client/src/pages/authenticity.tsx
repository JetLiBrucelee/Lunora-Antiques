import { Link } from "wouter";
import { Shield, Search, FileText, RefreshCw } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AuthenticityPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Our Promise</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-authenticity-heading">
              Authenticity Guarantee
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
              <p data-testid="text-authenticity-intro">
                At Courtstawar Global Antiques, authenticity is the cornerstone of everything we do. Every item in our
                collection comes with our comprehensive authenticity guarantee, giving you complete confidence in
                your purchase.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6">
                <div className="border border-border/50 p-6">
                  <Shield className="w-6 h-6 text-muted-foreground mb-3" />
                  <h3 className="font-serif text-lg text-foreground mb-2" data-testid="text-auth-expert-heading">
                    Expert Verification
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Every piece is examined by our team of specialists with decades of combined experience in their
                    respective fields.
                  </p>
                </div>
                <div className="border border-border/50 p-6">
                  <Search className="w-6 h-6 text-muted-foreground mb-3" />
                  <h3 className="font-serif text-lg text-foreground mb-2" data-testid="text-auth-provenance-heading">
                    Provenance Research
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    We trace the history of each item, documenting its origins, previous ownership, and exhibition
                    history wherever possible.
                  </p>
                </div>
                <div className="border border-border/50 p-6">
                  <FileText className="w-6 h-6 text-muted-foreground mb-3" />
                  <h3 className="font-serif text-lg text-foreground mb-2" data-testid="text-auth-certificate-heading">
                    Certificate of Authenticity
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Every purchase includes a detailed certificate documenting the item's origin, period, materials,
                    and condition.
                  </p>
                </div>
                <div className="border border-border/50 p-6">
                  <RefreshCw className="w-6 h-6 text-muted-foreground mb-3" />
                  <h3 className="font-serif text-lg text-foreground mb-2" data-testid="text-auth-guarantee-heading">
                    Lifetime Guarantee
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Our authenticity guarantee is valid for the lifetime of your ownership. If an item is ever found
                    to be inauthentic, we will provide a full refund.
                  </p>
                </div>
              </div>

              <h2 className="font-serif text-2xl text-foreground tracking-wide pt-4" data-testid="text-auth-process-heading">
                Our Authentication Process
              </h2>
              <p>
                Our multi-step authentication process ensures that every item meets the highest standards of
                authenticity and quality:
              </p>
              <ol className="list-decimal pl-6 space-y-3 mt-3">
                <li>
                  <strong className="text-foreground">Initial Assessment:</strong> Our acquisitions team conducts a
                  preliminary evaluation of each potential piece, examining its materials, construction, and overall
                  condition.
                </li>
                <li>
                  <strong className="text-foreground">Specialist Review:</strong> Items are then reviewed by our
                  in-house specialists who have deep expertise in the relevant category, whether it be furniture,
                  jewelry, silver, horology, or decorative arts.
                </li>
                <li>
                  <strong className="text-foreground">Scientific Analysis:</strong> When warranted, we employ
                  scientific testing methods including X-ray fluorescence, spectroscopy, and dendrochronology to
                  confirm materials and dating.
                </li>
                <li>
                  <strong className="text-foreground">Provenance Verification:</strong> We research and document the
                  history of each piece, consulting auction records, exhibition catalogs, and scholarly references.
                </li>
                <li>
                  <strong className="text-foreground">Condition Documentation:</strong> A thorough condition report is
                  prepared for every item, noting any restorations, repairs, or areas of wear.
                </li>
              </ol>

              <h2 className="font-serif text-2xl text-foreground tracking-wide pt-4">
                Your Confidence, Our Priority
              </h2>
              <p>
                We stand behind every piece we sell. If at any point during your ownership an item is determined to
                be materially different from its description or period attribution, we will accept its return for a
                full refund of the purchase price. This guarantee has no time limit and transfers with the piece if
                you choose to gift or bequeath it.
              </p>
              <p>
                For questions about our authentication process or to request additional documentation for a specific
                item, please{" "}
                <Link href="/contact" className="text-foreground underline" data-testid="link-auth-contact">
                  contact us
                </Link>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
