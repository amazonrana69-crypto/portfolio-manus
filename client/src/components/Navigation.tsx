import { useState } from "react";
import { Menu, X } from "lucide-react";

/**
 * Navigation Header - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Minimal, clean header with logo and navigation links
 * - Sticky positioning for easy access
 * - Smooth scroll to sections
 * - Mobile-responsive hamburger menu
 */

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  const handleScroll = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container max-w-6xl flex items-center justify-between py-4 md:py-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-accent-foreground font-display font-bold text-lg">P</span>
          </div>
          <span className="font-display font-bold text-lg text-foreground hidden sm:inline">
            Portfolio
          </span>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleScroll(link.href)}
              className="text-foreground hover:text-accent transition-colors duration-300 font-medium text-sm"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground hover:text-accent transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container max-w-6xl py-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleScroll(link.href)}
                className="block w-full text-left px-4 py-2 text-foreground hover:text-accent hover:bg-secondary transition-all duration-300 rounded-lg font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
