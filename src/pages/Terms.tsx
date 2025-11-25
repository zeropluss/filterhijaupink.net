import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Please read these terms carefully before using our service.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: September 3, 2025
          </p>
        </header>

        <main className="space-y-8">
          {/* Introduction */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Agreement to Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These Terms of Service ("Terms") constitute a legally binding agreement made between you and Filterhijaupink ("we," "us," or "our"), concerning your access to and use of the filterhijaupink.net website (the "Service").
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree that by accessing the Service, you have read, understood, and agree to be bound by all of these Terms. IF YOU DO NOT AGREE WITH ALL OF THESE TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE SERVICE AND YOU MUST DISCONTINUE USE IMMEDIATELY.
            </p>
          </Card>

          {/* Acceptable Use */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Acceptable Use</h2>
            <p className="text-muted-foreground mb-4">
              You may use our Service for lawful purposes only. You agree not to use the Service:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
              <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>To submit false or misleading information</li>
              <li>To upload or transmit viruses or any other type of malicious code</li>
              <li>To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
              <li>For any obscene or immoral purpose</li>
              <li>To interfere with or circumvent the security features of the Service</li>
            </ul>
            <p className="text-muted-foreground">
              We reserve the right to terminate your use of the Service for violating any of the prohibited uses.
            </p>
          </Card>

          {/* User Content */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">User Content and Images</h2>
            
            <h3 className="text-xl font-semibold mb-3">Your Images</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You retain all rights to any images you upload to our Service. We do not claim any ownership rights in your images. All image processing occurs entirely within your browser, and we never store, access, or transmit your images.
            </p>
            
            <h3 className="text-xl font-semibold mb-3">Content Responsibility</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You are solely responsible for the content of your images. You represent and warrant that:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>You own or have the necessary licenses, rights, consents, and permissions to use your images</li>
              <li>Your images do not infringe any intellectual property or other rights of any third party</li>
              <li>Your images do not contain illegal, harmful, or inappropriate content</li>
              <li>Your images comply with all applicable laws and regulations</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Prohibited Content</h3>
            <p className="text-muted-foreground mb-4">
              You agree not to upload or process images that contain:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Illegal or harmful content</li>
              <li>Copyrighted material without proper authorization</li>
              <li>Content that violates any person's privacy rights</li>
              <li>Inappropriate or offensive material</li>
              <li>Content that could harm minors</li>
            </ul>
          </Card>

          {/* Service Availability */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Service Availability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We strive to provide consistent and reliable service, but we cannot guarantee that the Service will be available at all times. We may experience hardware, software, or other problems or need to perform maintenance related to the Service, resulting in interruptions, delays, or errors.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to change, revise, update, suspend, discontinue, or otherwise modify the Service at any time or for any reason without notice to you.
            </p>
          </Card>

          {/* Intellectual Property */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Intellectual Property Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Service and its original content, features, and functionality are and will remain the exclusive property of Filterhijaupink and its licensors. The Service is protected by copyright, trademark, and other laws. Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our Service without our prior written consent.
            </p>
          </Card>

          {/* Disclaimers */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Disclaimers</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, we exclude all representations, warranties, and conditions relating to our website and the use of this website, including without limitation:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Any warranties that the website or service will be complete, accurate, or error-free</li>
              <li>Any warranties of fitness for a particular purpose or merchantability</li>
              <li>Any warranties that the service will be available or uninterrupted</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Your use of the Service is at your sole risk. The Service is provided "as is" and "as available" without warranties of any kind.
            </p>
          </Card>

          {/* Limitation of Liability */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In no event will Filterhijaupink, its affiliates, or their licensors, service providers, employees, agents, officers, or directors be liable for damages of any kind, under any legal theory, arising out of or in connection with your use, or inability to use, the Service.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              This includes any indirect, special, incidental, consequential, or punitive damages, including but not limited to personal injury, pain and suffering, emotional distress, loss of revenue, loss of profits, loss of business or anticipated savings, loss of use, loss of goodwill, loss of data.
            </p>
          </Card>

          {/* Indemnification */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Indemnification</h2>
            <p className="text-muted-foreground leading-relaxed">
              You agree to defend, indemnify, and hold us harmless from and against any loss, damage, liability, claim, or demand, including reasonable attorneys' fees and expenses, made by any third party due to or arising out of your use of the Service, your violation of these Terms, or your violation of the rights of a third party.
            </p>
          </Card>

          {/* Termination */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Termination</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Upon termination, your right to use the Service will cease immediately. The provisions of these Terms that by their nature should survive termination shall survive termination.
            </p>
          </Card>

          {/* Governing Law */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be interpreted and construed in accordance with the laws of the jurisdiction in which we operate, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
            </p>
          </Card>

          {/* Changes to Terms */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
            </p>
          </Card>

          {/* Contact Information */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li>Email: <a href="mailto:legal@filterhijaupink.net" className="text-primary hover:text-primary/80">legal@filterhijaupink.net</a></li>
              <li>Through our contact form: <a href="/contact" className="text-primary hover:text-primary/80">/contact</a></li>
            </ul>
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

export default Terms;