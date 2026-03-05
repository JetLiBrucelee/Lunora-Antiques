import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do you authenticate your antiques?",
    answer:
      "Every item in our collection undergoes rigorous authentication by our team of expert specialists. We work with leading authorities in horology, gemology, decorative arts, and fine art. Each piece is thoroughly examined for materials, construction techniques, stylistic elements, and provenance documentation to ensure its authenticity and period attribution.",
  },
  {
    question: "Do you offer shipping internationally?",
    answer:
      "Yes, we offer complimentary worldwide shipping on all purchases. Our experienced logistics team ensures that every item is professionally packed using museum-quality materials and shipped via fully insured, climate-controlled carriers. We coordinate delivery to your door, regardless of location.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 14-day return policy on all purchases. If for any reason you are not completely satisfied with your acquisition, you may return it within 14 days of receipt for a full refund. Items must be returned in the same condition in which they were received. Please contact our customer service team to initiate a return.",
  },
  {
    question: "Can I visit your gallery in person?",
    answer:
      "Absolutely! Our gallery is located at 132-136 Sunrise Highway, Freeport, NY 11520. We are open Monday through Saturday, 9:00 AM to 5:15 PM. We recommend scheduling an appointment for a personalized viewing experience, though walk-ins are always welcome.",
  },
  {
    question: "Do you provide certificates of authenticity?",
    answer:
      "Yes, every piece sold through Courtstawar Global Antiques comes with a detailed certificate of authenticity. This document includes information about the item's origin, period, materials, provenance, and any relevant historical context. For jewelry and gemstones, we also provide independent gemological reports where applicable.",
  },
  {
    question: "Can I request a custom appraisal or consultation?",
    answer:
      "Yes, our team of specialists offers personalized consultation services. Whether you are looking to acquire a specific type of antique, seeking advice on building a collection, or need an appraisal of pieces you already own, we are happy to assist. Please contact us at eli@courtstawar.com or call 256 273-1013 to schedule a consultation.",
  },
  {
    question: "How are your items priced?",
    answer:
      "Our pricing reflects the rarity, condition, provenance, and historical significance of each piece. We conduct thorough market research and consult with specialists to ensure fair and competitive pricing. All prices are listed in USD and include complimentary shipping.",
  },
  {
    question: "Do you accept offers or negotiate on price?",
    answer:
      "We are open to discussing pricing on select items. If you are interested in making an offer on a particular piece, please contact us directly. Our team will work with you to find a fair arrangement.",
  },
  {
    question: "How do I care for my antique purchase?",
    answer:
      "Each purchase comes with care instructions specific to the type of item. In general, we recommend keeping antiques away from direct sunlight, extreme temperatures, and humidity. For specific care guidance, our specialists are always available to advise you on preserving and maintaining your piece.",
  },
  {
    question: "Do you buy or consign antiques?",
    answer:
      "Yes, we selectively acquire and accept consignments of exceptional antiques and fine art. If you have a piece you believe may be of interest, please contact us with photographs and any available provenance information. Our acquisitions team will review your submission and respond promptly.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#1e2a42] text-white py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-3">Support</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide" data-testid="text-faq-heading">
              Frequently Asked Questions
            </h1>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger
                    className="text-sm text-foreground text-left"
                    data-testid={`button-faq-${index}`}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent
                    className="text-sm text-muted-foreground leading-relaxed"
                    data-testid={`text-faq-answer-${index}`}
                  >
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
