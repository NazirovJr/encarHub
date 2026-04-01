"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              EnCar<span className="text-blue-600">Hub</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#catalog" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              Catalog
            </a>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              About
            </a>
            <a
              href="https://www.encar.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Visit Encar.com
            </a>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 pt-3">
            <a href="#catalog" className="block py-2 text-sm font-medium text-gray-600 hover:text-blue-600">
              Catalog
            </a>
            <a href="#about" className="block py-2 text-sm font-medium text-gray-600 hover:text-blue-600">
              About
            </a>
            <a
              href="https://www.encar.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-sm font-medium text-blue-600"
            >
              Visit Encar.com
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
