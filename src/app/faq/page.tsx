import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

// Placeholder Button Component (Copied from Home page for self-containment)
const Button = ({ children, href, primary = true }: { children: React.ReactNode, href: string, primary?: boolean }) => (
  <Link href={href} className={`inline-flex items-center px-8 py-3 text-lg font-medium rounded-full transition-colors duration-300
    ${primary ? 'bg-[var(--accent)] text-white hover:bg-opacity-90' : 'bg-transparent border border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white'}`}>
    {children}
    {primary && <ChevronDown className="ml-2 w-5 h-5" />} {/* Using ChevronDown as a generic arrow for now */}
  </Link>
);

const faqItems = [
  {
    question: "What is your MOQ?",
    answer: "Our MOQ depends on the product and customization method. Many projects start from 100–500 units, while fully custom items may require higher quantities."
  },
  {
    question: "Do you offer DDP shipping?",
    answer: "Yes. We can provide DDP shipping to the US and other major markets, including customs clearance, duties, and delivery to your final address."
  },
  {
    question: "Can you match Pantone colors?",
    answer: "Yes. We can match Pantone colors for many products, packaging, and imprint methods. Exact matching depends on material and production process."
  },
  {
    question: "Do you provide samples?",
    answer: "Yes. We can provide pre-production samples, blank samples, or virtual mockups depending on your project timeline and requirements."
  },
  {
    question: "What is your production lead time?",
    answer: "Typical production time is around 2–4 weeks after artwork approval, depending on product complexity, order quantity, and packaging requirements."
  },
  {
    question: "Can you create custom packaging?",
    answer: "Yes. We specialize in custom packaging, kitting, inserts, belly bands, gift boxes, paper bags, and retail-inspired unboxing experiences."
  },
  {
    question: "Do you work with startups?",
    answer: "Yes. We work with startups, tech companies, remote teams, agencies, event teams, and growing brands."
  },
  {
    question: "Can you help with product recommendations?",
    answer: "Yes. Share your audience, budget, timeline, and brand goals, and we’ll recommend suitable products and packaging ideas."
  },
  {
    question: "What industries do you work with?",
    answer: "We support technology, finance, healthcare, education, events, hospitality, real estate, agencies, and lifestyle brands."
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen flex flex-col items-center py-20 bg-[var(--background)]">
      <section className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-[var(--foreground)] mb-16">
          Frequently Asked Questions
        </h1>

        <div className="space-y-8 text-left">
          {faqItems.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-4 flex justify-between items-center cursor-pointer">
                {item.question}
                <ChevronDown className="w-6 h-6 text-[var(--accent)]" /> {/* Placeholder for accordion icon */}
              </h2>
              <p className="text-lg text-gray-700">
                {item.answer}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-white p-8 md:p-12 rounded-lg shadow-lg text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-10">
            Still planning your gifting project?
          </h2>
          <Button href="/start-your-project" primary>Start Your Branded Project</Button>
        </div>
      </section>
    </div>
  );
}