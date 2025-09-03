import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";

const Tutorials = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Duotone Photography Tutorials
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Master the art of duotone photography with our comprehensive video tutorials and step-by-step guides
          </p>
        </header>

        {/* Featured Tutorial */}
        <Card className="mb-12 overflow-hidden shadow-card">
          <div className="aspect-video">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=example" 
              title="Complete Guide to Duotone Effects in Photoshop"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
          <div className="p-8">
            <Badge className="mb-3">Featured Tutorial</Badge>
            <h2 className="text-2xl font-bold text-primary mb-4">
              Mastering Duotone Effects: From Beginner to Pro
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              This comprehensive 15-minute tutorial covers everything you need to know about creating stunning duotone effects. Learn the gradient map technique, color theory, and advanced blending modes to create professional-quality duotone photography.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="outline">Photoshop</Badge>
              <Badge variant="outline">Color Theory</Badge>
              <Badge variant="outline">Gradient Maps</Badge>
              <Badge variant="outline">Blending Modes</Badge>
            </div>
          </div>
        </Card>

        {/* Tutorial Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Tutorial 1 */}
          <Card className="overflow-hidden shadow-card">
            <div className="aspect-video">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=example2" 
                title="Pink and Green Duotone Color Psychology"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">
                Pink & Green Color Psychology in Photography
              </h3>
              <p className="text-muted-foreground mb-4">
                Explore the psychological impact of pink and green color combinations in visual design. Learn why this duotone effect is so appealing and how to use color psychology to create more engaging images.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Color Psychology</Badge>
                <Badge variant="outline">Design Theory</Badge>
                <Badge variant="outline">Visual Impact</Badge>
              </div>
            </div>
          </Card>

          {/* Tutorial 2 */}
          <Card className="overflow-hidden shadow-card">
            <div className="aspect-video">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=example3" 
                title="Browser-Based Duotone Processing Tutorial"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">
                Creating Duotones in Your Browser
              </h3>
              <p className="text-muted-foreground mb-4">
                Learn how to create stunning duotone effects directly in your web browser using tools like Filterhijaupink. Discover the advantages of client-side processing and privacy-first editing.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Web Tools</Badge>
                <Badge variant="outline">Privacy</Badge>
                <Badge variant="outline">No Software Required</Badge>
              </div>
            </div>
          </Card>

          {/* Tutorial 3 */}
          <Card className="overflow-hidden shadow-card">
            <div className="aspect-video">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=example4" 
                title="Mobile Duotone Photography Techniques"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">
                Mobile Duotone Photography
              </h3>
              <p className="text-muted-foreground mb-4">
                Master duotone photography using only your smartphone. Learn about mobile apps, shooting techniques, and how to achieve professional results on mobile devices.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Mobile Photography</Badge>
                <Badge variant="outline">Smartphone Editing</Badge>
                <Badge variant="outline">On-the-Go</Badge>
              </div>
            </div>
          </Card>

          {/* Tutorial 4 */}
          <Card className="overflow-hidden shadow-card">
            <div className="aspect-video">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=example5" 
                title="Advanced Duotone Techniques for Professionals"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">
                Advanced Duotone Techniques
              </h3>
              <p className="text-muted-foreground mb-4">
                Take your duotone skills to the next level with advanced techniques including luminosity masking, selective color adjustment, and creating complex multi-tone effects.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Advanced</Badge>
                <Badge variant="outline">Professional</Badge>
                <Badge variant="outline">Complex Effects</Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Written Tutorial Section */}
        <Card className="p-8 shadow-card mb-8">
          <h2 className="text-2xl font-bold text-primary mb-6">Step-by-Step Written Guide</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">1. Understanding Duotone Basics</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Duotone effects use two contrasting colors to create striking visual impact. The technique originated in traditional printing but has found new life in digital photography and design. The key to successful duotone effects lies in choosing complementary colors that enhance rather than compete with your subject.
              </p>
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                alt="Example of duotone effect showing pink and green color mapping"
                className="w-full rounded-lg mb-4"
              />
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">2. Choosing the Right Colors</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Pink and green create an particularly appealing combination because they sit opposite each other on the color wheel. This complementary relationship creates natural tension that draws the eye while maintaining visual balance. Pink brings energy and warmth, while green provides calm and stability.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="p-4 bg-gradient-to-r from-pink-500 to-pink-300 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Pink Highlights</h4>
                  <p className="text-pink-100 text-sm">Used for lighter areas, brings energy and warmth to the image</p>
                </div>
                <div className="p-4 bg-gradient-to-r from-green-500 to-green-300 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Green Shadows</h4>
                  <p className="text-green-100 text-sm">Applied to darker areas, creates depth and natural balance</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">3. The Browser-Based Approach</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Modern web browsers can process duotone effects using advanced JavaScript and Canvas APIs. This approach offers several advantages: complete privacy (your images never leave your device), no software installation required, and instant results. Tools like Filterhijaupink make professional duotone effects accessible to everyone.
              </p>
              <div className="bg-muted p-6 rounded-lg">
                <h4 className="font-semibold mb-3">Quick Browser Tutorial:</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>Upload your high-contrast image</li>
                  <li>Choose your pink and green color preferences</li>
                  <li>Toggle between classic and color-blind friendly modes</li>
                  <li>Fine-tune with the reverse color option</li>
                  <li>Download your finished duotone image</li>
                </ol>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <Card className="p-8 text-center shadow-card">
          <h3 className="text-2xl font-bold text-primary mb-4">
            Ready to Create Your Own Duotone Effects?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Try our browser-based duotone tool for free. No registration required, complete privacy protection, and professional results in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/" 
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              Try Filterhijaupink Now
            </a>
            <a 
              href="/blog" 
              className="px-6 py-3 border border-border rounded-md hover:bg-muted transition-colors"
            >
              Read More Articles
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Tutorials;