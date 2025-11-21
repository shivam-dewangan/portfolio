const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Shivam Dewangan. Built with React & Tailwind CSS.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Code that scales. Logic that performs. Design that connects.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
