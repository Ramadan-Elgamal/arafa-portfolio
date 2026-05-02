"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm docked full-width top-0 sticky border-b border-zinc-200 dark:border-zinc-800 flat no shadows font-['Space_Grotesk'] tracking-tight z-50 transition-all duration-300 snappy 0.3s ease-in-out">
      <div className="flex justify-between items-center w-full px-8 py-6 max-w-[1440px] mx-auto">
        <Link className="text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-50" href="/" onClick={() => setIsMobileMenuOpen(false)}>
          Abdallah Arafa
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          <Link className="text-zinc-900 dark:text-zinc-50 hover:border-b-2 hover:border-orange-700 pb-1 font-button-nav text-button-nav" href="/projects">Portfolio</Link>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 px-3 py-2 rounded font-button-nav text-button-nav" href="/about">About</Link>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 px-3 py-2 rounded font-button-nav text-button-nav" href="/services">Services</Link>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 px-3 py-2 rounded font-button-nav text-button-nav" href="/contact">Contact</Link>
        </nav>
        <Link className="hidden md:inline-flex items-center justify-center bg-primary text-on-primary hover:bg-corten transition-colors duration-300 px-6 py-3 font-button-nav text-button-nav" href="/contact">
          Discuss Project
        </Link>
        <button 
          className="md:hidden text-zinc-900 dark:text-zinc-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-2xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
          <nav className="flex flex-col px-8 py-4 gap-4">
            <Link className="text-zinc-900 dark:text-zinc-50 font-button-nav text-button-nav py-2" href="/projects" onClick={() => setIsMobileMenuOpen(false)}>Portfolio</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 py-2 font-button-nav text-button-nav" href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 py-2 font-button-nav text-button-nav" href="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
            <Link className="text-zinc-500 dark:text-zinc-400 py-2 font-button-nav text-button-nav" href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <Link className="inline-flex items-center justify-center bg-primary text-on-primary hover:bg-corten transition-colors duration-300 px-6 py-3 font-button-nav text-button-nav mt-2 text-center" href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              Discuss Project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
