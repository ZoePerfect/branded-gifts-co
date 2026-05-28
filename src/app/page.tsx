import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Gift, Package, Globe, Users, Star } from 'lucide-react';

// Placeholder Button Component
const Button = ({ children, href, primary = true }: { children: React.ReactNode, href: string, primary?: boolean }) => (
  <Link href={href} className={`inline-flex items-center px-8 py-3 text-lg font-medium rounded-full transition-colors duration-300
    ${primary ? 'bg-[var(--accent)] text-white hover:bg-opacity-90' : 'bg-transparent border border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white'}`}>
    {children}
    {primary && <ArrowRight className="ml-2 w-5 h-5" />}
  </Link>
);

// Placeholder Image Component
const PlaceholderImage = ({ alt = "Placeholder Image", className = "" }) => (
  <div className={`bg-gray-200 flex items-center justify-center ${className} w-full aspect-video`}>
    <span className="text-gray-500 text-sm">{alt}</span>
  </div>
);

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-[var(--background)] py-20 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-[var(--foreground)] mb-6">
              Branded merchandise, elevated.
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground)] max-w-3xl mx-auto mb-10">
              Premium corporate gifts, minimalist packaging, and global delivery — thoughtfully curated for modern brands.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button href="/start-your-project" primary>Start Your Branded Project</Button>
              <Button href="#case-studies" primary={false}>View Case Studies</Button>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="flex flex-col items-center p-6 rounded-lg bg-white shadow-lg">
                <Gift className="w-10 h-10 text-[var(--accent)] mb-4" />
                <h3 className="text-xl font-semibold text-[var(--foreground)]">Designed to Last</h3>
              </div>
              <div className="flex flex-col items-center p-6 rounded-lg bg-white shadow-lg">
                <Package className="w-10 h-10 text-[var(--accent)] mb-4" />
                <h3 className="text-xl font-semibold text-[var(--foreground)]">Seamless from Start to Finish</h3>
              </div>
              <div className="flex flex-col items-center p-6 rounded-lg bg-white shadow-lg">
                <Globe className="w-10 h-10 text-[var(--accent)] mb-4" />
                <h3 className="text-xl font-semibold text-[var(--foreground)]">Tailored to Your Brand</h3>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-16">What We Do</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center">
                <PlaceholderImage alt="Custom Merchandise" className="rounded-lg shadow-md mb-6" />
                <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-3">Custom Merchandise</h3>
                <p className="text-lg text-gray-700">Premium branded products designed for modern teams and events.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <PlaceholderImage alt="Packaging & Kitting" className="rounded-lg shadow-md mb-6" />
                <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-3">Packaging & Kitting</h3>
                <p className="text-lg text-gray-700">Retail-inspired packaging and curated unboxing experiences.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <PlaceholderImage alt="Global Sourcing & Delivery" className="rounded-lg shadow-md mb-6" />
                <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-3">Global Sourcing & Delivery</h3>
                <p className="text-lg text-gray-700">Reliable production, quality control, and worldwide DDP shipping — managed end-to-end.</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-20 md:py-28 bg-[var(--background)]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-10 text-center">About Us</h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-700 space-y-6">
              <p>
                With over 14 years of experience in the promotional products industry, we help modern brands create premium merchandise and gifting experiences that people genuinely want to keep.
              </p>
              <p>
                We believe branded merchandise should feel intentional — not disposable. That’s why we focus on elevated design, sustainable materials, and packaging that reflects the quality of your brand.
              </p>
              <p>
                From sourcing and quality control to custom packaging and global DDP delivery, we manage every step with speed, precision, and attention to detail.
              </p>
              <p>
                We support tech companies, startups, remote teams, events, and growing brands across the US and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section id="case-studies" className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-16">Case Studies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-[var(--background)] rounded-lg shadow-lg overflow-hidden flex flex-col">
                  <PlaceholderImage alt={`Case Study ${i}`} className="object-cover" />
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">{
                        i === 1 ? "The Welcome Box" :
                        i === 2 ? "The Tech & Remote Worker" :
                        i === 3 ? "Event Merchandise" :
                        i === 4 ? "The Business Traveler" :
                        i === 5 ? "The Out-of-Office" :
                        "Tailored Solutions"
                      }</h3>
                      <p className="text-gray-700">{
                        i === 1 ? "A curated onboarding kit designed to help new employees feel connected from day one." :
                        i === 2 ? "Premium desk accessories and tech essentials for hybrid and remote teams." :
                        i === 3 ? "Branded merchandise collections designed for conferences, launches, and company events." :
                        i === 4 ? "Useful travel gifts with a premium retail feel, customized for modern professionals." :
                        i === 5 ? "Lifestyle-inspired gifting for wellness, outdoor, and team appreciation campaigns." :
                        "Custom product sourcing and packaging solutions built around your brand goals."
                      }</p>
                    </div>
                    <Link href="/start-your-project" className="mt-6 text-[var(--accent)] hover:underline flex items-center justify-end">
                      Learn More <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-28 bg-[var(--background)]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-16">How It Works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
              {[ {
                  title: "Connect",
                  description: "Share your project details and branding goals.",
                  icon: Users,
                },
                {
                  title: "Consult",
                  description: "We curate product ideas, packaging, and quote options.",
                  icon: Star,
                },
                {
                  title: "Proofing",
                  description: "Approve mockups and samples before production.",
                  icon: Package,
                },
                {
                  title: "Production",
                  description: "We manage sourcing, production, and DDP shipping.",
                  icon: Gift,
                },
                {
                  title: "Doorstep Delivery",
                  description: "Your team or clients receive a premium gifting experience.",
                  icon: Globe,
                },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center p-6 rounded-lg bg-white shadow-lg text-center">
                  <div className="w-16 h-16 bg-[var(--accent)] text-white rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-16">Client Testimonials</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[ "“The packaging looked premium and the whole process was smooth from quote to delivery.”",
                "“They helped us turn a simple employee gift into a branded experience.”",
                "“Fast communication, thoughtful product ideas, and reliable delivery.”"
              ].map((testimonial, index) => (
                <div key={index} className="bg-[var(--background)] p-8 rounded-lg shadow-lg flex flex-col justify-between items-center text-center">
                  <p className="text-xl italic text-gray-800 mb-6">{testimonial}</p>
                  <p className="font-semibold text-[var(--foreground)]">— Client Name {index + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-20 md:py-28 bg-[var(--background)]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-16">Trusted by teams and growing brands</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
              {[ "Tech Company", "Startup Team", "Creative Agency", "Event Brand", "Remote Team", "Enterprise Client"]
                .map((brand, index) => (
                <div key={index} className="p-4 bg-white rounded-lg shadow-md flex items-center justify-center h-24">
                  <span className="text-gray-500 font-semibold">{brand} Logo</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 md:py-28 bg-white text-center">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-10">
              Ready to create branded merchandise people actually want to keep?
            </h2>
            <Button href="/start-your-project" primary>Start Your Branded Project</Button>
          </div>
        </section>
      </main>
    </div>
  );
}