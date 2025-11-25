import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy is our priority. Learn how we protect your data.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: September 3, 2025
          </p>
        </header>

        <main className="space-y-8">
          {/* Introduction */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Introduction</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At Filterhijaupink ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website located at filterhijaupink.net (the "Service").
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By using our Service, you agree to the collection and use of information in accordance with this Privacy Policy. If you disagree with any part of this policy, please do not use our Service.
            </p>
          </Card>

          {/* Information We Collect */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Information We Collect</h2>
            
            <h3 className="text-xl font-semibold mb-3">Personal Data</h3>
            <p className="text-muted-foreground mb-4">
              We may collect personally identifiable information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-1">
              <li>Contact us through our contact form</li>
              <li>Subscribe to our newsletter or updates</li>
              <li>Participate in surveys or feedback forms</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Usage Data</h3>
            <p className="text-muted-foreground mb-4">
              We may collect information automatically when you visit our Service, including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Your computer's Internet Protocol (IP) address</li>
              <li>Browser type and version</li>
              <li>Pages you visit on our Service</li>
              <li>Time and date of your visit</li>
              <li>Time spent on pages</li>
              <li>Device information (mobile device ID, etc.)</li>
            </ul>
          </Card>

          {/* Image Processing */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Image Processing and Privacy</h2>
            <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-6">
              <p className="text-green-800 dark:text-green-200 font-semibold">
                🔒 Your Images Never Leave Your Device
              </p>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Complete Privacy:</strong> All image processing on Filterhijaupink happens entirely within your web browser using client-side JavaScript. This means:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Your photos are never uploaded to our servers</li>
              <li>We never see, store, or have access to your images</li>
              <li>All processing happens locally on your device</li>
              <li>No image data is transmitted over the internet</li>
              <li>You maintain complete control over your photos</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              When you upload an image to our tool, it stays in your browser's memory and is processed using advanced web technologies. Once you close the browser tab or navigate away, the image is automatically removed from memory.
            </p>
          </Card>

          {/* Cookies and Tracking */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Cookies and Tracking Technologies</h2>
            
            <h3 className="text-xl font-semibold mb-3">Cookies</h3>
            <p className="text-muted-foreground mb-4">
              We use cookies and similar tracking technologies to track activity on our Service and hold certain information. Cookies are files with small amounts of data which may include an anonymous unique identifier.
            </p>
            
            <h3 className="text-xl font-semibold mb-3">Google AdSense</h3>
            <p className="text-muted-foreground mb-4">
              We use Google AdSense to display advertisements on our website. Google AdSense may use cookies to serve ads based on your prior visits to this website or other websites. You can opt out of personalized advertising by visiting Google Ads Settings at{" "}
              <a href="https://www.google.com/settings/ads" className="text-primary hover:text-primary/80" target="_blank" rel="noopener noreferrer">
                https://www.google.com/settings/ads
              </a>.
            </p>

            <h3 className="text-xl font-semibold mb-3">Google Analytics</h3>
            <p className="text-muted-foreground mb-4">
              We may use Google Analytics to monitor and analyze the use of our Service. Google Analytics is a web analytics service offered by Google that tracks and reports website traffic. You can opt-out of having made your activity available to Google Analytics by installing the Google Analytics opt-out browser add-on.
            </p>

            <h3 className="text-xl font-semibold mb-3">Managing Cookies</h3>
            <p className="text-muted-foreground">
              You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. However, this may prevent you from taking full advantage of our Service.
            </p>
          </Card>

          {/* Third-Party Services */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Third-Party Services</h2>
            <p className="text-muted-foreground mb-4">
              Our Service may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these third parties. We encourage you to read the privacy statements of every website you visit.
            </p>
            <p className="text-muted-foreground">
              Third-party services we use include:
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
              <li>Google AdSense (advertising)</li>
              <li>Google Analytics (web analytics)</li>
              <li>Content Delivery Networks (CDN) for faster loading</li>
            </ul>
          </Card>

          {/* Data Security */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The security of your Personal Data is important to us. We strive to use commercially acceptable means to protect your Personal Data. However, remember that no method of transmission over the Internet, or method of electronic storage is 100% secure.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, username, password, transaction information, and data stored on our site.
            </p>
          </Card>

          {/* Your Rights */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Your Privacy Rights</h2>
            <p className="text-muted-foreground mb-4">
              You have certain rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li><strong>Access:</strong> You can request information about the personal data we have about you</li>
              <li><strong>Correction:</strong> You can ask us to correct any inaccurate personal information</li>
              <li><strong>Deletion:</strong> You can request that we delete your personal information</li>
              <li><strong>Portability:</strong> You can request a copy of your personal data in a structured format</li>
              <li><strong>Opt-out:</strong> You can opt out of marketing communications at any time</li>
            </ul>
          </Card>

          {/* Children's Privacy */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Children's Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers.
            </p>
          </Card>

          {/* Changes to Policy */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "effective date" at the top of this Privacy Policy.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
            </p>
          </Card>

          {/* Contact Information */}
          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold text-primary mb-4">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="text-muted-foreground space-y-2">
              <li>Email: <a href="mailto:privacy@filterhijaupink.net" className="text-primary hover:text-primary/80">privacy@filterhijaupink.net</a></li>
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

export default Privacy;