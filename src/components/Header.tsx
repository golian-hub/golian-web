'use client';

import Link from 'next/link';
import Image from 'next/image';
import LogoWithAnimatedMask from './LogoWithAnimatedMask';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark shadow-lg' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center group">
            <div className="relative">
              <LogoWithAnimatedMask
                src="/assets/logo-golian.png"
                alt="Golian logo"
                width={150}
                height={50}
                className="h-10 w-auto transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]"
                animate={true}
              />
            </div>
          </Link>

          <ul className="hidden md:flex items-center space-x-8">
            <li>
              <Link href="/" className="relative text-white/80 hover:text-white transition-colors duration-300 font-medium group">
                Inicio
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </li>
            <li>
              <Link href="/presupuestos" className="btn-primary">
                <span>Presupuestos</span>
              </Link>
            </li>
          </ul>

          <button
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 animate-slide-up">
            <ul className="space-y-4 pt-4">
              <li>
                <Link
                  href="/"
                  className="block text-white/80 hover:text-white transition-colors duration-300 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/presupuestos"
                  className="block btn-primary text-center mt-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>Presupuestos</span>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
