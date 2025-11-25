import { useState } from "react";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear from you! Get in touch with questions, feedback, or suggestions.
          </p>
        </header>

        <main className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="mt-2"
                  placeholder="What is your message about?"
                />
              </div>

              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 min-h-[120px]"
                  placeholder="Tell us more about your question or feedback..."
                />
              </div>

              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="p-8 shadow-card">
              <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-muted-foreground">
                    <a href="mailto:hello@filterhijaupink.net" className="text-primary hover:text-primary/80">
                      hello@filterhijaupink.net
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Response Time</h3>
                  <p className="text-muted-foreground">
                    We typically respond within 24-48 hours during business days.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Social Media</h3>
                  <p className="text-muted-foreground">
                    Follow us on{" "}
                    <a 
                      href="https://instagram.com/marjono__" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80"
                    >
                      Instagram
                    </a>{" "}
                    for updates and tips.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 shadow-card">
              <h2 className="text-2xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Is my data safe?</h3>
                  <p className="text-muted-foreground text-sm">
                    Absolutely! All image processing happens in your browser. We never see or store your photos.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Is the service free?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes, Filterhijaupink is completely free to use with no hidden fees or watermarks.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">What image formats are supported?</h3>
                  <p className="text-muted-foreground text-sm">
                    We support JPG, PNG, and WebP image formats up to 10MB in size.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Can I use this on mobile?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes! Our tool is fully responsive and works great on mobile devices and tablets.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 shadow-card">
              <h2 className="text-2xl font-bold text-primary mb-4">Feature Requests</h2>
              <p className="text-muted-foreground mb-4">
                Have an idea for a new feature or improvement? We love hearing from our users and regularly implement suggested features.
              </p>
              <p className="text-muted-foreground">
                Send us your suggestions using the contact form or reach out on social media!
              </p>
            </Card>
          </div>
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

export default Contact;