import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PAGE_TITLE = "Website FAQs | Core Pages – Affordable Web Design Australia";
const PAGE_DESCRIPTION =
  "Answers to common questions about Core Pages' affordable website service for Australian tradies and small businesses: pricing, timelines, domains, hosting, and updates.";

const faqs = [
  {
    question: "How much does a website cost with Core Pages?",
    answer:
      "Core Pages offers affordable, flat-rate pricing designed for Australian tradies and small businesses — no hidden fees. Check the Pricing section on the homepage for current plans, or get a free quote and I'll confirm the exact cost for your business.",
  },
  {
    question: "How long does it take to build my website?",
    answer:
      "Most websites are completed and live within 1–2 business days. Larger or more complex projects may take a bit longer, but I'll always give you a clear timeline upfront.",
  },
  {
    question: "What information do you need from me to get started?",
    answer:
      "Just the basics: your business name, what services you offer, contact details, and any photos or content you'd like included. If you don't have everything ready, no worries — I can help guide you through it.",
  },
  {
    question: "Do you help with writing the website content?",
    answer:
      "Absolutely. If you're not sure what to write, I can help craft professional copy that describes your business clearly and appeals to your customers.",
  },
  {
    question: "Can I use my own domain name (e.g. mybusiness.com.au)?",
    answer:
      "Yes! With the Pro plan, you can use your own custom domain. If you already own one, I'll help connect it. If not, I can help you register one (domain registration is billed separately).",
  },
  {
    question: "Is hosting included?",
    answer:
      "Yes, hosting is included with every Core Pages website — your site is live and maintained without you needing to manage a separate hosting provider.",
  },
  {
    question: "Will my website work well on mobile phones?",
    answer:
      "Every Core Pages website is built mobile-first and fully responsive, so it looks and works great on phones, tablets, and desktops.",
  },
  {
    question: "Can I update my website later?",
    answer:
      "Of course. All plans include a number of content updates per year at no extra cost. Need more frequent changes? Just let me know and we can arrange something.",
  },
  {
    question: "What if I don't like the design?",
    answer:
      "Your satisfaction matters. I'll work with you to make sure the design fits your business. If something's not right, we'll refine it until you're happy.",
  },
  {
    question: "Is there a lock-in contract?",
    answer:
      "No lock-in contracts. You can cancel anytime. I believe in earning your business through quality, not trapping you with fine print.",
  },
  {
    question: "Do you build websites for tradies specifically?",
    answer:
      "Yes — Core Pages specialises in affordable websites for Australian tradies and small local businesses, including builders, electricians, plumbers, landscapers, and more.",
  },
  {
    question: "How do I get started?",
    answer:
      "Get in touch for a free quote. I'll ask a few quick questions about your business, and we'll have your new website live within days.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const FAQ = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;

    let metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute("content") ?? "";
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", PAGE_DESCRIPTION);

    return () => {
      document.title = previousTitle;
      metaDescription?.setAttribute("content", previousDescription);
    };
  }, []);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />

      <section className="bg-background section-padding pt-28 sm:pt-32">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block text-marine font-medium text-xs sm:text-sm tracking-wider uppercase mb-3 sm:mb-4">
              FAQ
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-forest mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-sleek-grey-dark max-w-xl mx-auto text-sm sm:text-base">
              Everything you need to know about getting an affordable website
              built for your business with Core Pages.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-xl px-4 sm:px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-heading font-medium text-forest hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sleek-grey-dark pb-4 sm:pb-5 leading-relaxed text-sm">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default FAQ;
