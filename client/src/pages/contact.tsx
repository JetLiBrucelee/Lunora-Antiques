import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: (data) => {
      if (data.mailtoFallback) {
        const subject = encodeURIComponent(formData.subject);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.open(`mailto:eli@courtstawar.com?subject=${subject}&body=${body}`, '_blank');
      }
      toast({
        title: "Message Sent",
        description: "Thank you for your inquiry. We will respond within 24 hours.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please email us directly at eli@courtstawar.com",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Get in Touch</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-contact-heading">
              Contact Us
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-6" data-testid="text-contact-info-heading">
                  Visit Our Gallery
                </h2>
                <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-foreground/70" />
                    <div>
                      <p className="text-foreground font-medium mb-1" data-testid="text-contact-address-label">Address</p>
                      <p data-testid="text-contact-address">
                        132-136 Sunrise Highway<br />
                        Freeport, NY 11520
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 shrink-0 mt-0.5 text-foreground/70" />
                    <div>
                      <p className="text-foreground font-medium mb-1">Phone</p>
                      <a
                        href="tel:+12562731013"
                        className="hover:text-foreground transition-colors"
                        data-testid="link-contact-phone"
                      >
                        256 273-1013
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 shrink-0 mt-0.5 text-foreground/70" />
                    <div>
                      <p className="text-foreground font-medium mb-1">Email</p>
                      <a
                        href="mailto:eli@courtstawar.com"
                        className="hover:text-foreground transition-colors"
                        data-testid="link-contact-email"
                      >
                        eli@courtstawar.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 shrink-0 mt-0.5 text-foreground/70" />
                    <div>
                      <p className="text-foreground font-medium mb-1">Hours</p>
                      <p data-testid="text-contact-hours">
                        Monday &mdash; Saturday<br />
                        9:00 AM &mdash; 5:15 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=132-136+Sunrise+Highway+Freeport+NY+11520"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors"
                    data-testid="link-contact-map"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground tracking-wide mb-6" data-testid="text-contact-form-heading">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-xs tracking-[0.15em] uppercase text-foreground mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-border bg-transparent text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                      data-testid="input-contact-name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs tracking-[0.15em] uppercase text-foreground mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-border bg-transparent text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                      data-testid="input-contact-email"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-xs tracking-[0.15em] uppercase text-foreground mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-border bg-transparent text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                      data-testid="input-contact-subject"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs tracking-[0.15em] uppercase text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-border bg-transparent text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors resize-none"
                      data-testid="input-contact-message"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={contactMutation.isPending}
                    className="px-8 py-3.5 bg-[#1e2a42] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#2a3a56] transition-colors disabled:opacity-50"
                    data-testid="button-contact-submit"
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
