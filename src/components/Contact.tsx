import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const Contact = () => {
  const contactLinks = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "shivamdewangan310@gmail.com",
      href: "mailto:shivamdewangan310@gmail.com",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      value: "linkedin.com/in/shivam-dewangan",
      href: "https://linkedin.com/in/shivam-dewangan",
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      value: "github.com/shivam-dewangan",
      href: "https://github.com/shivam-dewangan",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center gradient-text-animated">
              Get In Touch
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-xl text-center text-muted-foreground mb-12">
              Let's collaborate and turn innovative ideas into live applications.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((contact, index) => (
              <AnimatedSection
                key={index}
                animation="scale-in"
                delay={300 + index * 100}
              >
                <Card
                  className="bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-smooth group cursor-pointer hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-2"
                  onClick={() => window.open(contact.href, "_blank")}
                >
                  <div className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-smooth group-hover:scale-110 transform">
                      <div className="text-primary">{contact.icon}</div>
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-smooth mb-2">{contact.label}</h3>
                    <p className="text-sm text-muted-foreground break-all">{contact.value}</p>
                  </div>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={600}>
               <div className="text-center">
                            <Button
                                   size="lg"
                                   className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary transition-smooth hover:scale-110 transform animate-bounce-slow"
                                   onClick={() => window.open("https://bloblabshivam.blob.core.windows.net/downloads/Shivam_Dewangan_Resume-2.pdf.zip", "_blank")}
                                                                                              >
                             <Mail className="w-5 h-5 mr-2" />
                                Downloade Resume
                             </Button>
              </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
};

export default Contact;
