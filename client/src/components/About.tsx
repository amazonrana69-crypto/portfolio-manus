/**
 * About Section - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Asymmetric layout with generous left margin
 * - Typography-driven hierarchy
 * - Thin geometric lines as visual punctuation
 * - Ample whitespace for breathing room
 */
export default function About() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left column: Accent and heading */}
          <div className="space-y-6">
            <div className="accent-line" />
            <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate developer and designer with a love for creating elegant solutions to complex problems. With expertise in modern web technologies and a keen eye for design, I help businesses and individuals bring their digital visions to life.
            </p>
          </div>

          {/* Right column: Bio and highlights */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-base md:text-lg text-foreground leading-relaxed">
                Over the years, I've worked on diverse projects ranging from startups to established companies, always focusing on delivering high-quality work that exceeds expectations. My approach combines strategic thinking, technical expertise, and creative problem-solving.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Design Thinking</h3>
                  <p className="text-sm text-muted-foreground">User-centered approach to solving problems</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Full-Stack Development</h3>
                  <p className="text-sm text-muted-foreground">Frontend, backend, and everything in between</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Continuous Learning</h3>
                  <p className="text-sm text-muted-foreground">Always exploring new technologies and methodologies</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div className="h-px bg-border mt-20 md:mt-32" />
      </div>
    </section>
  );
}
