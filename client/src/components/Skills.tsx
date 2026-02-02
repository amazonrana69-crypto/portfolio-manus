/**
 * Skills Section - Modern Minimalist with Geometric Accents
 * 
 * Design Philosophy:
 * - Grid-based layout with geometric background
 * - Circular badges for skills with hover effects
 * - Minimal typography hierarchy
 * - Ample whitespace and breathing room
 */

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "GraphQL"],
  },
  {
    category: "Design",
    skills: ["UI/UX Design", "Figma", "Prototyping", "Design Systems", "Accessibility"],
  },
  {
    category: "Tools & Methods",
    skills: ["Git", "Docker", "CI/CD", "Agile", "Testing"],
  },
];

export default function Skills() {
  return (
    <section 
      id="skills"
      className="py-20 md:py-32 bg-background relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://private-us-east-1.manuscdn.com/sessionFile/Tw0ZiidB6EYL3pAy5OY7Z9/sandbox/xa0WVMTzQ4OHyldFtr1ixk-img-3_1770033394000_na1fn_c2tpbGxzLXNlY3Rpb24tYmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVHcwWmlpZEI2RVlMM3BBeTVPWTdaOS9zYW5kYm94L3hhMFdWTVR6UTRPSHlsZEZ0cjFpeGstaW1nLTNfMTc3MDAzMzM5NDAwMF9uYTFmbl9jMnRwYkd4ekxYTmxZM1JwYjI0dFltYy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=W2vanegSyb6CF7FC0T-11uS8JOPm5FuPDDpdVk5SdOhVsErkev-NI6pqFFTrZPJfbRx~N4GxNkYrcUnZbhUpuNiVXGQnc9sILUdreunf7HYVRSlGiFGZSQqzPyWDkeLQpT3ym7vY6x79~1BL2cWCGKo-18nU5VJz-rpSXz5E~bvcZ6o0cQYESs25Xq87m9mccCZD8ey73lkVh-IO-k2PlWBjEuXuzv6oG9ntmLtWYpy9kYKcxXU2o2dayepnWZobabLaWfAWNTKdj6HxCCvdDicTDuw5xGe3c3yGPnt6cZdZo1U5esL9Yp3GWNEzh1H1WgHzvj0VITfJau2LCxYK3A__)',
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
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A comprehensive toolkit built through years of hands-on experience with modern technologies and methodologies.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {skillCategories.map((category) => (
            <div key={category.category} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full font-medium text-sm md:text-base transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:scale-105 cursor-default"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 md:mt-24 pt-16 md:pt-24 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-display font-bold text-accent">5+</div>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-display font-bold text-accent">50+</div>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-display font-bold text-accent">30+</div>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
