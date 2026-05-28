import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function StartYourProject() {
  return (
    <div className="min-h-screen flex flex-col items-center py-20 bg-[var(--background)]">
      <section className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-[var(--foreground)] mb-6">
          Request a corporate gifting quote
        </h1>
        <p className="text-xl md:text-2xl text-[var(--foreground)] mb-12">
          Tell us about your project and we’ll help curate product ideas, packaging options, and delivery solutions.
        </p>

        <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg mb-20">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-left text-lg font-medium text-[var(--foreground)] mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-left text-lg font-medium text-[var(--foreground)] mb-2">
                Work Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                placeholder="john.doe@yourcompany.com"
              />
            </div>
            <div>
              <label htmlFor="projectDetails" className="block text-left text-lg font-medium text-[var(--foreground)] mb-2">
                Project Details
              </label>
              <textarea
                id="projectDetails"
                name="projectDetails"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                placeholder="Tell us about your project, quantity, timeline, and any specific ideas you have..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium rounded-full transition-colors duration-300 bg-[var(--accent)] text-white hover:bg-opacity-90 w-full"
            >
              Submit Request
            </button>
          </form>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-8">Contact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <Mail className="w-12 h-12 text-[var(--accent)] mb-4" />
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">Email</h3>
              <a href="mailto:hello@yourcompany.com" className="text-gray-700 hover:text-[var(--accent)]">
                hello@yourcompany.com
              </a>
            </div>
            <div className="flex flex-col items-center text-center">
              <Mail className="w-12 h-12 text-[var(--accent)] mb-4" />
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">WhatsApp</h3>
              <a href="#" className="text-gray-700 hover:text-[var(--accent)]">
                #
              </a>
            </div>
            <div className="flex flex-col items-center text-center">
              <Mail className="w-12 h-12 text-[var(--accent)] mb-4" />
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">LinkedIn</h3>
              <a href="#" className="text-gray-700 hover:text-[var(--accent)]">
                #
              </a>
            </div>
            <div className="flex flex-col items-center text-center">
              <Mail className="w-12 h-12 text-[var(--accent)] mb-4" />
              <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">Book a Call</h3>
              <a href="#" className="text-gray-700 hover:text-[var(--accent)]">
                #
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}