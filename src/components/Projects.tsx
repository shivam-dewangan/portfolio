import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import FloatingParticles from "./FloatingParticles";

const Projects = () => {
  const projects = [
    {
      title: "CryptoPlace",
      description:
        "A React-based cryptocurrency tracking platform that displays real-time crypto data from the CoinGecko API.",
      features: [
        "Live cryptocurrency prices and trends",
        "Search and filter by name or symbol",
        "Market stats including cap, volume, and price changes",
        "Responsive, mobile-friendly design",
      ],
      tech: ["React.js", "CoinGecko API", "CSS", "React Hooks"],
      github: "https://github.com/shivam-dewangan/crypto",
      live: "https://crypto-place-shivam.netlify.app/",
    },
    {
      title: "Diet Planner Website",
      description:
        "A 30-day personalized diet planner built with MERN stack. Users can select Veg, Non-Veg, or Mix plans and subscribe to Free, Diamond, or Elite packages.",
      features: [
        "Subscription-based access",
        "Meal selection by type",
        "30-day personalized plans",
        "Self-collected, authentic meal data",
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS"],
      github: "https://github.com/shivam-dewangan/diet-planer-website",
      live: "https://diet-planner-shivam.netlify.app/",
    },
    {
      title: "AI Doc (SymptoCure)",
      description:
        "A smart AI-based medical consultancy web app that gives instant advice for common symptoms using rule-based logic.",
      features: [
        "Real-time text-based symptom analysis",
        "Provides possible reason, medicine, and consultation advice",
        "Works fully offline",
        "Fast and simple interface",
      ],
      tech: ["React + Vite", "Node.js", "Express.js", "MongoDB"],
      github: "https://github.com/shivam-dewangan/SymptoCure---AI",
      live: "#",
    },
    {
      title: "AI Interview Simulator",
      description:
        "An AI-powered technical interview simulator that uses voice input and resume-based questions with AI-powered scoring.",
      features: [
        "Real-time voice-based interaction",
        "Resume-based question generation",
        "Multi-domain practice (MERN, Cloud, AI/ML, DSA)",
        "AI feedback with scores and evaluation",
      ],
      tech: ["React (Vite)", "Node.js", "Express.js", "MongoDB", "Web Speech API", "OpenAI API"],
      github: "https://github.com/shivam-dewangan/Interview-Website",
      live: "#",
      status: "In Progress",
    },
  ];

  return (
    <section id="projects" className="py-20 gradient-primary relative overflow-hidden">
      <FloatingParticles />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text-animated">
              Featured Projects
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection
                key={index}
                animation="scale-in"
                delay={index * 150}
              >
                <Card className="bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-smooth group h-full hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-2">

                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-2xl text-gradient group-hover:gradient-text-animated">
                        {project.title}
                      </CardTitle>
                    {project.status && (
                      <Badge variant="outline" className="border-accent text-accent">
                        {project.status}
                      </Badge>
                    )}
                    </div>
                    <CardDescription className="text-foreground/80">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gradient mb-2">Key Features:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-accent mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gradient mb-2">Tech Stack:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 transform">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-primary text-primary hover:bg-primary/10 transition-smooth hover:scale-105 transform"
                          onClick={() => window.open(project.github, "_blank")}
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                        {project.live !== "#" && (
                          <Button
                            size="sm"
                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth hover:scale-105 transform glow-primary"
                            onClick={() => window.open(project.live, "_blank")}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
