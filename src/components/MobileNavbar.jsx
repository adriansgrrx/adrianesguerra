import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { RippleButton } from '@/components/ui/ripple-button';
import ThemeToggle from './ThemeToggle';

export default function MobileNavbar({ profile, onNavigate, theme, onThemeChange }) {
  const [isOpen, setIsOpen] = useState(false);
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
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </RippleButton>
      </header>

      {/* Sliding Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-x-0 top-14 bottom-0 bg-black/50 backdrop-blur-xs z-39"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="lg:hidden fixed inset-x-0 top-14 bottom-0 bg-[#131314] z-40 flex flex-col justify-between px-4 sm:px-6 py-5 sm:py-6 overflow-y-auto"
            >
              <nav className="flex flex-col space-y-1 w-full">
                {navLinks.map((link, idx) => (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: 0.04 + idx * 0.035 }}
                    onClick={() => handleLinkClick(link.id)}
                    className="text-left py-2.5 px-2 -mx-2 rounded-xl text-base sm:text-lg font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>

              {/* Footer Area: Theme Toggle & Text Links */}
              <div className="pt-6 border-t border-white/10 space-y-4 mt-6">
                <div className="flex items-center">
                  <ThemeToggle theme={theme} onChange={onThemeChange} layoutId="theme-pill-mobile" />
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
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
