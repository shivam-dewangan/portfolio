import AnimatedSection from "./AnimatedSection";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center gradient-text-animated">
              About Me
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-foreground/90">
                I'm a dedicated <span className="text-primary font-semibold">MERN Stack Developer</span> with a solid
                foundation in <span className="text-accent font-semibold">Microsoft Azure Cloud Services</span>.
              </p>

              <p className="text-foreground/90">
                I focus on crafting full-stack applications that are responsive, secure, and cloud-ready — from idea to
                deployment.
              </p>

              <p className="text-foreground/90">
                I believe in continuous learning and experimentation — whether it's integrating AI features into web apps
                or optimizing deployments through cloud platforms.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="mt-12 p-8 gradient-primary rounded-xl border border-border hover:border-primary transition-smooth hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-1">
              <h3 className="text-2xl font-bold mb-6 text-gradient">What I Do:</h3>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex items-start">
                  <span className="text-accent mr-3">▹</span>
                  Design and develop full-stack web applications using MERN stack
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3">▹</span>
                  Build clean, dynamic frontends with React.js
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3">▹</span>
                  Implement REST APIs and backend logic using Node.js + Express.js
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3">▹</span>
                  Manage data effectively with MongoDB
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3">▹</span>
                  Deploy and scale applications on Azure Cloud
                </li>
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
