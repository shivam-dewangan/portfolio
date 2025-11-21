import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Code2, Cloud, Sparkles } from "lucide-react";
import FloatingParticles from "./FloatingParticles";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      <FloatingParticles />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-glow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in">
              <Code2 className="w-8 h-8 text-primary animate-bounce-slow" />
              <Cloud className="w-8 h-8 text-accent animate-bounce-slow" style={{ animationDelay: "0.5s" }} />
              <Sparkles className="w-8 h-8 text-primary animate-bounce-slow" style={{ animationDelay: "1s" }} />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text-animated animate-scale-in">
              Shivam Dewangan
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-2 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              MERN Stack Developer | Microsoft Azure Developer
            </p>
          </div>

          <p className="text-lg md:text-xl text-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Building intelligent, modern, and scalable web applications with passion and precision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary transition-smooth"
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 transition-smooth"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <a
              href="https://github.com/shivam-dewangan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 transform"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com/in/shivam-dewangan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 transform"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:shivamdewangan.dev@gmail.com"
              className="text-muted-foreground hover:text-primary transition-smooth hover:scale-110 transform"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
