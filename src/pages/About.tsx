import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            About Filterhijaupink
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy-first destination for professional duotone photo editing
          </p>
        </header>

        <main className="space-y-8">
          {/* Mission Section */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At Filterhijaupink, we believe that powerful photo editing tools should be accessible to everyone while protecting your privacy. Our mission is to provide professional-grade duotone effects that transform your images into stunning visual art, all while keeping your photos completely secure on your device.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We specialize in the popular pink and green duotone combination that has become synonymous with modern digital aesthetics, offering both classic and accessibility-friendly color variations to ensure everyone can enjoy our creative tools.
            </p>
          </Card>

          {/* What We Do */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">What We Do</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Privacy-First Editing</h3>
                <p className="text-muted-foreground">
                  All image processing happens directly in your browser. Your photos never leave your device, ensuring complete privacy and security for your personal images.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Professional Results</h3>
                <p className="text-muted-foreground">
                  Our advanced algorithms deliver high-quality duotone effects that rival expensive desktop software, all accessible through your web browser.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">User-Friendly Design</h3>
                <p className="text-muted-foreground">
                  No technical expertise required. Simply upload your image, choose your preferred color settings, and download your transformed photo in seconds.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Accessibility Features</h3>
                <p className="text-muted-foreground">
                  We offer color-blind friendly options and classic color variations to ensure our tools are accessible to all users regardless of visual abilities.
                </p>
              </div>
            </div>
          </Card>

          {/* Technology Section */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Our Technology</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Filterhijaupink is built with cutting-edge web technologies to deliver fast, reliable, and secure photo editing capabilities. Our platform utilizes:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Advanced canvas-based image processing for high-quality results</li>
              <li>Responsive design that works perfectly on all devices</li>
              <li>Modern web standards for maximum browser compatibility</li>
              <li>Optimized algorithms for fast processing even on mobile devices</li>
            </ul>
          </Card>

          {/* Team Section */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Our Team</h2>
            <div className="text-center">
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">Marjono</h3>
                <p className="text-primary mb-2">Lead Developer & Designer</p>
                <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Marjono brings years of experience in web development and digital image processing to create tools that are both powerful and intuitive. Passionate about privacy-first solutions and accessible design, Marjono ensures that every feature serves users while protecting their data.
                </p>
              </div>
              <div className="flex justify-center space-x-4 mt-6">
                <a 
                  href="https://instagram.com/marjono__" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  Follow on Instagram
                </a>
              </div>
            </div>
          </Card>

          {/* Values Section */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3 text-primary">Privacy First</h3>
                <p className="text-muted-foreground">
                  Your images belong to you. We never store, access, or transmit your photos.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3 text-primary">Quality Focus</h3>
                <p className="text-muted-foreground">
                  We deliver professional-grade results without compromising on ease of use.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3 text-primary">Accessibility</h3>
                <p className="text-muted-foreground">
                  Our tools are designed to be usable by everyone, regardless of abilities.
                </p>
              </div>
            </div>
          </Card>

          {/* Contact CTA */}
          <Card className="p-8 shadow-card text-center">
            <h2 className="text-2xl font-bold text-primary mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-6">
              Have questions, suggestions, or feedback? We'd love to hear from you!
            </p>
            <a 
              href="/contact" 
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </a>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Filterhijaupink. All rights reserved.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default About;