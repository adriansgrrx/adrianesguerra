import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RippleButton } from '@/components/ui/ripple-button';
import ThemeToggle from './ThemeToggle';

export default function MobileNavbar({ profile, onNavigate, theme, onThemeChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email).then(() => {
      setCopied(true);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.9, x: 0.5 },
        colors: ['#a8c7fa', '#d0bcff', '#4285f4'],
      });
      setTimeout(() => setCopied(false), 2400);
    });
  };

  const navLinks = [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Credentials' },
    { id: 'contact', label: 'Contact' },
  ];

  // Lock body scroll when fullscreen mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (id) => {
    document.body.style.overflow = '';
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="lg:hidden sticky top-0 z-50 h-14 bg-[#131314]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between select-none">
        {/* Left: Brand Name */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-left text-base font-medium text-white tracking-tight hover:text-[#a8c7fa] transition-colors cursor-pointer focus:outline-none"
          aria-label="Navigate to home"
        >
          {profile.fullName}
        </button>

        {/* Right: Hamburger / Close Button */}
        <RippleButton
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          rippleColor="#a8c7fa"
          className="p-2 rounded-lg border-0 bg-[#1e1f20] hover:bg-[#282a2c] text-neutral-300 hover:text-white transition-colors"
          aria-label={isOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          aria-expanded={isOpen}
        >
          <span className="flex items-center justify-center">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </span>
        </RippleButton>
      </header>

      {/* Fullscreen Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 bottom-0 bg-[#131314] z-40 flex flex-col justify-between px-4 sm:px-6 py-5 sm:py-6 overflow-y-auto animate-fadeIn">
          <nav className="flex flex-col space-y-1 w-full">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-left py-2.5 px-2 -mx-2 rounded-xl text-base sm:text-lg font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Footer Area: Theme Toggle, Copy Email & Text Links */}
          <div className="pt-6 border-t border-white/10 space-y-4 mt-6">
            <div className="flex items-center">
              <ThemeToggle theme={theme} onChange={onThemeChange} />
            </div>

            {/* Text Links */}
            <div className="flex items-center text-xs sm:text-sm text-neutral-400 pt-1">
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com/adriansgrrx"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
                <span className="text-white/20">•</span>
                <a
                  href="https://www.linkedin.com/in/adrian-esguerra-44a899189/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
