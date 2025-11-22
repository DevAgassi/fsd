'use client';

import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-primary-600 text-white shadow-lg">
      <nav className="container mx-auto px-lg py-md flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold hover:text-primary-100 transition-colors">
          FSD App
        </Link>
        <ul className="flex gap-lg">
          <li>
            <Link href="/" className="hover:text-primary-100 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-primary-100 transition-colors">
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
