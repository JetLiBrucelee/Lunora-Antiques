import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Legal</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-terms-heading">
              Terms & Conditions
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-terms-general-heading">
                  1. General Terms
                </h2>
                <p>
                  These Terms and Conditions govern your use of the Courtstawar Global Antiques website and any purchases
                  made through our platform. By accessing this website or placing an order, you agree to be bound by
                  these terms. If you do not agree with any part of these terms, please do not use our website.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  2. Products & Descriptions
                </h2>
                <p>
                  We make every effort to ensure that our product descriptions, images, and specifications are accurate.
                  However, due to the nature of antiques and the limitations of digital photography, slight variations
                  in color, texture, and appearance may occur. All dimensions and weights are approximate. If you have
                  any questions about a specific item, please contact us before placing your order.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  3. Pricing & Payment
                </h2>
                <p>
                  All prices are listed in US Dollars and include complimentary shipping. Prices are subject to change
                  without notice, but changes will not affect orders that have already been confirmed. We accept major
                  credit cards and bank transfers. Payment is due at the time of purchase.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  4. Orders & Confirmation
                </h2>
                <p>
                  When you place an order, you will receive an email confirmation with your order details. This
                  confirmation does not constitute acceptance of your order. We reserve the right to decline or cancel
                  any order for any reason, including item unavailability, pricing errors, or suspected fraudulent
                  activity.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  5. Shipping & Delivery
                </h2>
                <p>
                  Please refer to our <a href="/shipping" className="text-foreground underline">Shipping & Returns</a> page
                  for detailed information about shipping methods, delivery times, and our return policy.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  6. Authenticity Guarantee
                </h2>
                <p>
                  All items sold by Courtstawar Global Antiques come with our comprehensive authenticity guarantee. If an
                  item is found to be materially different from its description, we will accept its return for a full
                  refund, including any shipping costs incurred. Please see our{" "}
                  <a href="/authenticity" className="text-foreground underline">Authenticity Guarantee</a> page for
                  full details.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  7. Intellectual Property
                </h2>
                <p>
                  All content on this website, including text, images, logos, and design elements, is the property of
                  Courtstawar Global Antiques and is protected by copyright and intellectual property laws. You may not
                  reproduce, distribute, or use any content from this website without our prior written consent.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  8. Limitation of Liability
                </h2>
                <p>
                  Courtstawar Global Antiques shall not be liable for any indirect, incidental, special, or consequential
                  damages arising from the use of our website or the purchase of any item. Our total liability for any
                  claim related to a purchase shall not exceed the purchase price of the item in question.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  9. Governing Law
                </h2>
                <p>
                  These Terms and Conditions shall be governed by and construed in accordance with the laws of the
                  State of New York. Any disputes arising from these terms or your use of our website shall be subject
                  to the exclusive jurisdiction of the courts of the State of New York.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  10. Contact Information
                </h2>
                <p>
                  If you have any questions about these Terms and Conditions, please contact us at{" "}
                  <a href="mailto:eli@courtstawar.com" className="text-foreground underline" data-testid="link-terms-email">
                    eli@courtstawar.com
                  </a>{" "}
                  or call{" "}
                  <a href="tel:+12562731013" className="text-foreground underline" data-testid="link-terms-phone">
                    256 273-1013
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
