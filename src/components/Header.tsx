import Link from 'next/link';
import { Package } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm py-4 px-6 md:px-12 flex justify-between items-center">
      <Link href="/" className="flex items-center space-x-2 text-xl font-bold text-[var(--foreground)]">
        <Package className="h-6 w-6 text-[var(--accent)]" />
        <span>Branded Gifts Co.</span>
      </Link>
      <nav>
        <ul className="flex space-x-6">
          <li>
            <Link href="/" className="text-[var(--foreground)] hover:text-[var(--accent)]">
              Home
            </Link>
          </li>
          <li>
            <Link href="/start-your-project" className="text-[var(--foreground)] hover:text-[var(--accent)]">
              Start Your Branded Project
            </Link>
          </li>
          <li>
            <Link href="/faq" className="text-[var(--foreground)] hover:text-[var(--accent)]">
              FAQ
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}