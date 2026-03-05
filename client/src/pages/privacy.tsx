import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Legal</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-privacy-heading">
              Privacy Policy
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
              <p>
                Courtstawar Global Antiques is committed to protecting your privacy. This Privacy Policy explains how we
                collect, use, and safeguard your personal information when you visit our website or make a purchase.
              </p>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4" data-testid="text-privacy-collection-heading">
                  Information We Collect
                </h2>
                <p>We may collect the following types of information:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>
                    <strong className="text-foreground">Personal Information:</strong> Name, email address, phone number,
                    shipping address, and billing information provided when you place an order or create an account.
                  </li>
                  <li>
                    <strong className="text-foreground">Browsing Information:</strong> IP address, browser type, device
                    information, pages visited, and time spent on our site, collected through cookies and similar
                    technologies.
                  </li>
                  <li>
                    <strong className="text-foreground">Communication Data:</strong> Records of correspondence if you
                    contact us via email, phone, or our contact form.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  How We Use Your Information
                </h2>
                <p>We use your personal information for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Processing and fulfilling your orders</li>
                  <li>Communicating with you about your purchases and inquiries</li>
                  <li>Sending newsletters and promotional materials (with your consent)</li>
                  <li>Improving our website and customer experience</li>
                  <li>Complying with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  Information Sharing
                </h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We may share your
                  information with trusted service providers who assist us in operating our website, processing payments,
                  and delivering orders. These providers are contractually obligated to keep your information confidential
                  and use it only for the purposes we specify.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  Data Security
                </h2>
                <p>
                  We implement industry-standard security measures to protect your personal information from unauthorized
                  access, alteration, disclosure, or destruction. All payment transactions are processed through secure,
                  encrypted connections. However, no method of transmission over the internet is 100% secure, and we
                  cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  Cookies
                </h2>
                <p>
                  Our website uses cookies to enhance your browsing experience. Cookies are small text files stored on
                  your device that help us remember your preferences and understand how you use our site. You can control
                  cookie settings through your browser preferences.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  Your Rights
                </h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt out of marketing communications at any time</li>
                  <li>Request a copy of your data in a portable format</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-4">
                  Contact Us
                </h2>
                <p>
                  If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us
                  at{" "}
                  <a href="mailto:eli@courtstawar.com" className="text-foreground underline" data-testid="link-privacy-email">
                    eli@courtstawar.com
                  </a>{" "}
                  or call{" "}
                  <a href="tel:+12562731013" className="text-foreground underline" data-testid="link-privacy-phone">
                    256 273-1013
                  </a>.
                </p>
              </div>

              <p className="text-xs text-muted-foreground/60 pt-4">
                This Privacy Policy was last updated in 2026. We may update this policy from time to time. Any changes
                will be posted on this page.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
