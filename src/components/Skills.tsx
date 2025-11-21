import { Badge } from "@/components/ui/badge";
import AnimatedSection from "./AnimatedSection";
import FloatingParticles from "./FloatingParticles";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)", "Tailwind CSS", "Vite"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database",
      skills: ["MongoDB", "Mongoose"],
    },
    {
      title: "Cloud",
      skills: ["Microsoft Azure", "Azure DevOps", "Azure Cosmos DB"],
    },
    {
      title: "Dev Tools",
      skills: ["Git", "GitHub", "Postman", "VS Code"],
    },
    {
      title: "Others",
      skills: ["OpenAI API", "CoinGecko API", "PDF.js", "Web Speech API"],
    },
  ];

  return (
    <section id="skills" className="py-20 gradient-primary relative overflow-hidden">
      <FloatingParticles />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text-animated">
              Skills & Technologies
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <AnimatedSection
                key={category.title}
                animation="scale-in"
                delay={index * 100}
              >
                <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-primary transition-smooth hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-2 group">
                  <h3 className="text-xl font-bold mb-4 text-gradient group-hover:gradient-text-animated">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-secondary/50 text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 transform"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
