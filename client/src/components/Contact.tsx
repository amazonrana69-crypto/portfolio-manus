import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Twitter } from "lucide-react";
import { useState } from "react";

/**
 * Contact Section - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Clean form layout with minimal visual elements
 * - Social links with hover effects
 * - Geometric accent line as visual punctuation
 * - Ample whitespace for breathing room
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section 
      id="contact"
      className="py-20 md:py-32 bg-background"
    >
      <div className="container max-w-4xl">
        {/* Section header */}
        <div className="mb-16 md:mb-24 text-center">
          <div className="flex justify-center mb-6">
            <div className="accent-line" />
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        {/* Contact form and info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-base font-semibold rounded-lg transition-all duration-300"
            >
              Send Message
            </Button>
          </form>

          {/* Contact info */}
          <div className="space-y-8">
            {/* Email */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-accent" />
                <h3 className="text-lg font-semibold text-foreground">Email</h3>
              </div>
              <a
                href="mailto:hello@example.com"
                className="text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                hello@example.com
              </a>
            </div>

            {/* Social links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick info */}
            <div className="pt-6 border-t border-border space-y-3">
              <p className="text-sm text-muted-foreground">
                I typically respond to inquiries within 24 hours. Looking forward to connecting with you!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
