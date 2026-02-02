import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

/**
 * Projects Section - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Staggered card placement for visual rhythm
 * - Minimal hover states with subtle scale and color shifts
 * - Geometric background with diagonal accent line
 * - Typography-driven hierarchy
 */

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution built with React and Node.js, featuring real-time inventory management and seamless checkout experience.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&h=400&fit=crop",
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Design System",
    description: "A comprehensive design system and component library that streamlines UI development across multiple projects and teams.",
    tags: ["React", "TypeScript", "Storybook", "Tailwind"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Real-time analytics dashboard with interactive visualizations, providing actionable insights for data-driven decision making.",
    tags: ["React", "D3.js", "Python", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    link: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section 
      id="projects"
      className="py-20 md:py-32 bg-background relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://private-us-east-1.manuscdn.com/sessionFile/Tw0ZiidB6EYL3pAy5OY7Z9/sandbox/xa0WVMTzQ4OHyldFtr1ixk-img-2_1770033393000_na1fn_cHJvamVjdHMtc2VjdGlvbi1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVHcwWmlpZEI2RVlMM3BBeTVPWTdaOS9zYW5kYm94L3hhMFdWTVR6UTRPSHlsZEZ0cjFpeGstaW1nLTJfMTc3MDAzMzM5MzAwMF9uYTFmbl9jSEp2YW1WamRITXRjMlZqZEdsdmJpMWlady5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=uaEZ7e66BEyZPty22GFXJpEIetQg6sToSwxm8lZCjT~SCECb9kqOJEs9Fz4R-gomWHFAMlCGdGvbsbciRDtcVDLQajl49T0YcSu1EnOE6DyEtw92Ck9XnJDe75dI6XXPxQ7~zJDdZyxpNj6hdY71Y2mePEpOGavN8i~H2WNy1yv~oSScfAegNf-UT~HgLp3Ml-yxvWhYqxNUosBNIIS1~tl0hbf7rFhDD4qm7WLpDyGBjHD20vE2TznGnHg8zZjh8QPIh8joKEUA8cZ-QoAr~c-~ZoSv1FRwlL-~1aUFr96v7z5ISDdytr7Dqtl07aeQM8tLRuHTMuHyMhmt1ai9EA__)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-background/95" />
      
      <div className="relative z-10 container max-w-5xl">
        {/* Section header */}
        <div className="mb-16 md:mb-24">
          <div className="accent-line mb-6" />
          <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A selection of recent work showcasing my approach to design and development.
          </p>
        </div>

        {/* Projects grid */}
        <div className="space-y-12 md:space-y-20">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group"
              style={{
                transform: index % 2 === 0 ? 'translateX(0)' : 'translateX(2rem)',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Image */}
                <div className={`overflow-hidden rounded-lg ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className={`space-y-4 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-6">
                    <Button
                      className="bg-accent text-accent-foreground hover:bg-accent/90 px-6 py-2 rounded-lg transition-all duration-300 flex items-center gap-2"
                      onClick={() => window.open(project.link)}
                    >
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="border-2 border-foreground hover:bg-foreground hover:text-background px-6 py-2 rounded-lg transition-all duration-300 flex items-center gap-2"
                      onClick={() => window.open(project.github)}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </Button>
                  </div>
                </div>
              </div>

              {/* Divider */}
              {index < projects.length - 1 && (
                <div className="h-px bg-border mt-12 md:mt-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
