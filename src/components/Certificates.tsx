import { Card, CardContent } from "@/components/ui/card";
import { Award, ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import mernCert from "@/assets/mern-certificate.jpg";
import azureCert from "@/assets/azure-certificate.jpg";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const certificates = [
    {
      title: "MERN Stack Developer Certificate",
      issuer: "Professional Training Institute",
      description:
        "Certified MERN Stack Developer — demonstrating proficiency in building full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      image: mernCert,
    },
    {
      title: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      description:
        "Validates knowledge of Azure cloud concepts, core services, cost management, and governance principles.",
      image: azureCert,
    },
  ];

  return (
    <>
      <section id="certificates" className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text-animated">
                Certifications
              </h2>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-8">
              {certificates.map((cert, index) => (
                <AnimatedSection
                  key={index}
                  animation="fade-in-up"
                  delay={index * 200}
                >
                  <Card className="bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-smooth group overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-2 cursor-pointer">
                    <div 
                      className="relative overflow-hidden"
                      onClick={() => setSelectedCert(cert.image)}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                        <div className="flex items-center gap-2 text-primary">
                          <ExternalLink className="w-5 h-5" />
                          <span className="text-sm font-semibold">View Certificate</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                          <Award className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                            {cert.title}
                          </h3>
                          <p className="text-sm text-accent font-medium mb-3">Issued by: {cert.issuer}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{cert.description}</p>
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

      <Dialog open={selectedCert !== null} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          {selectedCert && (
            <img
              src={selectedCert}
              alt="Certificate"
              className="w-full h-auto rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Certificates;
