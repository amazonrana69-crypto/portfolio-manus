/**
 * Footer - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Minimal footer with copyright and social links
 * - Clean typography and spacing
 * - Subtle border separator
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-12 md:py-16">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-display font-bold text-lg">P</span>
              </div>
              <span className="font-display font-bold text-foreground">Portfolio</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Crafting beautiful digital experiences with modern design and development.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm">Quick Links</h3>
            <ul className="space-y-2">
              {["About", "Projects", "Skills", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm">Get In Touch</h3>
            <a
              href="mailto:hello@example.com"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300 block"
            >
              hello@example.com
            </a>
            <p className="text-sm text-muted-foreground">
              Available for freelance and full-time opportunities.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Personal Portfolio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
              Privacy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
