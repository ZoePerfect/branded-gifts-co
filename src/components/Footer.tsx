import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[var(--foreground)] text-white py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Branded Gifts Co.</h3>
          <p className="text-gray-300">
            Premium corporate gifts, custom packaging, and global DDP delivery.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="text-gray-300 hover:text-[var(--accent)]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/start-your-project" className="text-gray-300 hover:text-[var(--accent)]">
                Start Your Branded Project
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-gray-300 hover:text-[var(--accent)]">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2">
            <li>
              <a href="mailto:hello@yourcompany.com" className="text-gray-300 hover:text-[var(--accent)]">
                Email
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-[var(--accent)]">
                WhatsApp
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-[var(--accent)]">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-[var(--accent)]">
                Book a Call
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center text-gray-400 mt-12 border-t border-gray-700 pt-8">
        © {new Date().getFullYear()} Branded Gifts Co. All rights reserved.
      </div>
    </footer>
  );
}