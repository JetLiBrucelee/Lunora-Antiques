import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ShippingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Policies</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-shipping-heading">
              Shipping & Returns
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-shipping-domestic-heading">
                  Complimentary Shipping
                </h2>
                <p>
                  Courtstawar Global Antiques offers complimentary worldwide shipping on all purchases. We understand that
                  antiques require exceptional care during transit, and our logistics team has extensive experience in
                  transporting valuable and fragile items safely.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-shipping-packaging-heading">
                  Professional Packaging
                </h2>
                <p>
                  Every item is professionally packed using museum-quality materials including acid-free tissue,
                  custom-fitted foam inserts, and reinforced crating where necessary. Our packing specialists treat
                  each piece as if it were destined for a museum exhibition.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-shipping-insurance-heading">
                  Insurance & Tracking
                </h2>
                <p>
                  All shipments are fully insured for the purchase price and shipped via reputable carriers with
                  real-time tracking. You will receive tracking information via email once your item has been dispatched.
                  Typical delivery times are 5-10 business days for domestic shipments and 10-21 business days for
                  international deliveries.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-shipping-white-glove-heading">
                  White Glove Delivery
                </h2>
                <p>
                  For large or exceptionally valuable items such as furniture, chandeliers, and major works of art, we
                  offer white glove delivery service. This includes inside delivery, unpacking, placement in your chosen
                  location, and removal of all packing materials.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-shipping-returns-heading">
                  Return Policy
                </h2>
                <p>
                  We want you to be completely satisfied with your purchase. If for any reason you wish to return an
                  item, you may do so within 14 days of receipt for a full refund, subject to the following conditions:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>The item must be returned in the same condition in which it was received.</li>
                  <li>All original packaging materials must be used for the return shipment.</li>
                  <li>Return shipping costs are the responsibility of the buyer unless the item was misrepresented.</li>
                  <li>Custom or commissioned pieces are not eligible for return.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-shipping-contact-heading">
                  Questions?
                </h2>
                <p>
                  If you have any questions about shipping or returns, please contact our customer service team at{" "}
                  <a href="mailto:eli@courtstawar.com" className="text-foreground underline" data-testid="link-shipping-email">
                    eli@courtstawar.com
                  </a>{" "}
                  or call us at{" "}
                  <a href="tel:+12562731013" className="text-foreground underline" data-testid="link-shipping-phone">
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
