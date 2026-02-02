import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/**
 * Hero Section - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Large, bold typography (Playfair Display) as the primary visual element
 * - Generous whitespace and asymmetric layout
 * - Electric teal accent color for CTAs
 * - Subtle geometric background with thin lines and circles
 */
export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(https://private-us-east-1.manuscdn.com/sessionFile/Tw0ZiidB6EYL3pAy5OY7Z9/sandbox/xa0WVMTzQ4OHyldFtr1ixk-img-1_1770033391000_na1fn_aGVyby1tYWlu.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVHcwWmlpZEI2RVlMM3BBeTVPWTdaOS9zYW5kYm94L3hhMFdWTVR6UTRPSHlsZEZ0cjFpeGstaW1nLTFfMTc3MDAzMzM5MTAwMF9uYTFmbl9hR1Z5YnkxdFlXbHUucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=WjzDinU-3gY6EMhSYbMNdVEtSCzn9rrYgkLWE9jFSRWysfT0OmV6-gCLvM3yIgIUDUtyz-MxBjGN1BoK~bhP8u7xP-VtSzZWBEd8tiTZVh75URTV7BPJ70ftIdiHldILFktywqoKlxsJezGiDu97HUmz4KU8DWe-4slvZFamMzuiVnjGwOflEn1DtGXsvsxgsTaP-sPZnHPMFuiJ2FU5hcL8CRuosYnOfoU5arNtw1pA4Df3rhO7HL4WIwXfoST~6ODyh~-nkuFcKnhQglL4TcG~Ni7JjH~VbeBARKOeDMddyfMQVDhDXvxflM2L96tMYpVHYAAk2-F7ZsjLem1XPA__)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      <div className="relative z-10 container flex flex-col items-start justify-center max-w-4xl mx-auto">
        <div className="space-y-6 animate-in fade-in duration-1000">
          {/* Accent line */}
          <div className="accent-line" />
          
          {/* Main heading */}
          <h1 className="text-6xl md:text-7xl font-display font-bold text-foreground leading-tight">
            Creative Developer & Designer
          </h1>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            I craft beautiful, functional digital experiences that blend design thinking with modern development practices. Let's build something extraordinary together.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300 flex items-center gap-2"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              className="px-8 py-6 text-base font-semibold rounded-lg border-2 border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
