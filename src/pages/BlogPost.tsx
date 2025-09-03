import { Link, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Navigation from "@/components/Navigation";

// In a real app, this would come from a CMS or database
const getBlogPost = (id: string) => {
  const posts = {
    "pink-green-color-psychology": {
      id: "pink-green-color-psychology",
      title: "The Psychology Behind Pink and Green Color Combinations",
      content: `
        <h2>The Science of Color Psychology</h2>
        <p>Color psychology is the study of how colors affect human behavior, emotions, and decision-making. When we combine pink and green in duotone photography, we're tapping into centuries of psychological associations and cultural meanings that these colors carry.</p>
        
        <p>The pink and green combination has become increasingly popular in modern digital art and social media because it creates a unique emotional response that balances energy with tranquility, warmth with coolness, and excitement with calm.</p>

        <h2>Pink: The Color of Energy and Emotion</h2>
        <p>Pink, derived from red, carries many of the same psychological properties as its parent color but in a more gentle, approachable way. In color psychology, pink is associated with creativity, youthfulness, emotional balance, and nurturing care.</p>

        <h2>Green: The Color of Growth and Harmony</h2>
        <p>Green is perhaps the most psychologically balanced color in the spectrum. It's the color most associated with nature, growth, and renewal. In the context of duotone effects, green provides mental calm, stability, and natural connection.</p>

        <h2>The Magic of Pink-Green Combinations</h2>
        <p>When pink and green are combined in duotone photography, they create a complementary contrast that is both visually striking and psychologically satisfying. This combination works so well because of complementary contrast, emotional balance, and modern aesthetic appeal.</p>

        <h2>Cultural and Social Influence</h2>
        <p>The popularity of pink and green duotones extends beyond mere aesthetics. This color combination has become a cultural signifier for digital nativity, gender-neutral expression, and environmental consciousness.</p>

        <h2>Conclusion</h2>
        <p>The psychological appeal of pink and green color combinations goes far beyond simple aesthetics. This powerful pairing taps into deep-seated emotional responses, cultural associations, and neurological processes that make images more engaging, memorable, and emotionally satisfying.</p>
      `,
      date: "September 1, 2025",
      readTime: "6 min read",
      category: "Psychology",
      author: "Marjono",
      tags: ["color psychology", "pink", "green", "duotone", "visual perception"]
    },
    "browser-image-processing": {
      id: "browser-image-processing",
      title: "How Browser-Based Image Processing Protects Your Privacy",
      content: `
        <h2>The Privacy Revolution in Image Editing</h2>
        <p>In an era where data privacy concerns are at an all-time high, browser-based image processing represents a fundamental shift in how we think about online photo editing. Unlike traditional cloud-based services that require uploading your images to remote servers, client-side processing keeps your photos completely private and secure.</p>

        <h2>Understanding Client-Side Processing</h2>
        <p>Client-side processing means that all image manipulation happens directly on your device using your web browser's built-in capabilities. When you use tools like Filterhijaupink, your photos are processed using JavaScript and modern web APIs without ever leaving your computer.</p>

        <h3>How It Works</h3>
        <p>Modern web browsers are incredibly powerful computing platforms. They can:</p>
        <ul>
          <li>Read and decode various image formats (JPG, PNG, WebP)</li>
          <li>Manipulate pixel data using Canvas API</li>
          <li>Apply complex mathematical transformations</li>
          <li>Generate new image files for download</li>
        </ul>

        <h2>Privacy Benefits</h2>
        <p>The privacy advantages of browser-based processing are substantial:</p>

        <h3>Zero Upload Requirement</h3>
        <p>Your images never leave your device. There's no uploading to servers, no temporary storage in the cloud, and no risk of data breaches affecting your personal photos.</p>

        <h3>No Data Collection</h3>
        <p>Since the service doesn't receive your images, there's no opportunity to collect metadata, analyze content, or build profiles based on your photo editing habits.</p>

        <h3>Complete Control</h3>
        <p>You maintain complete control over your images throughout the entire editing process. You can even use these tools offline in many cases.</p>

        <h2>Technical Advantages</h2>
        <p>Beyond privacy, browser-based processing offers several technical benefits:</p>

        <h3>Instant Processing</h3>
        <p>No upload/download delays mean instant feedback as you adjust settings. This creates a more responsive and enjoyable editing experience.</p>

        <h3>No File Size Limits</h3>
        <p>Unlike cloud services that impose file size restrictions, browser-based tools are limited only by your device's memory and processing power.</p>

        <h3>Always Available</h3>
        <p>Once loaded, these tools work even when you lose internet connection, making them reliable for any situation.</p>

        <h2>The Technology Behind It</h2>
        <p>Several modern web technologies make sophisticated browser-based image processing possible:</p>

        <h3>HTML5 Canvas</h3>
        <p>The Canvas API allows pixel-level manipulation of images, enabling complex effects like duotone processing, color correction, and artistic filters.</p>

        <h3>Web Workers</h3>
        <p>For intensive processing tasks, Web Workers allow image manipulation to happen in background threads, keeping the user interface responsive.</p>

        <h3>WebAssembly (WASM)</h3>
        <p>Some tools use WebAssembly to run high-performance image processing algorithms at near-native speeds in the browser.</p>

        <h2>Security Considerations</h2>
        <p>Browser-based processing also offers security advantages:</p>

        <h3>Sandboxed Environment</h3>
        <p>Web browsers run in sandboxed environments, providing inherent security against malicious code and protecting your system.</p>

        <h3>No Server Vulnerabilities</h3>
        <p>Since there's no server-side processing, there's no risk of server vulnerabilities affecting your data.</p>

        <h3>Transparent Processing</h3>
        <p>The source code for browser-based tools can be inspected, providing transparency about what operations are being performed on your images.</p>

        <h2>Comparing Approaches</h2>
        <p>Let's compare different image processing approaches:</p>

        <h3>Cloud-Based Processing</h3>
        <ul>
          <li>❌ Requires uploading private images</li>
          <li>❌ Dependent on internet connection</li>
          <li>❌ Potential for data breaches</li>
          <li>❌ Often includes file size limits</li>
          <li>✅ Can handle very complex processing</li>
        </ul>

        <h3>Desktop Software</h3>
        <ul>
          <li>✅ Private and secure</li>
          <li>✅ Full-featured</li>
          <li>❌ Requires installation and updates</li>
          <li>❌ Platform-specific compatibility</li>
          <li>❌ Often expensive</li>
        </ul>

        <h3>Browser-Based Processing</h3>
        <ul>
          <li>✅ Complete privacy protection</li>
          <li>✅ No installation required</li>
          <li>✅ Cross-platform compatibility</li>
          <li>✅ Usually free to use</li>
          <li>❌ Limited by browser capabilities</li>
        </ul>

        <h2>Future of Browser-Based Processing</h2>
        <p>The capabilities of browser-based image processing continue to expand:</p>

        <h3>WebGPU</h3>
        <p>The emerging WebGPU API will enable GPU-accelerated image processing in browsers, dramatically improving performance for complex operations.</p>

        <h3>Enhanced APIs</h3>
        <p>New web APIs continue to emerge, providing more sophisticated image processing capabilities directly in the browser.</p>

        <h3>AI and Machine Learning</h3>
        <p>Technologies like TensorFlow.js enable AI-powered image processing entirely in the browser, opening up new possibilities for intelligent editing tools.</p>

        <h2>Choosing Privacy-First Tools</h2>
        <p>When selecting image editing tools, look for these privacy indicators:</p>

        <ul>
          <li>Clear statements about client-side processing</li>
          <li>No account registration required</li>
          <li>Transparent privacy policies</li>
          <li>Open-source code when possible</li>
          <li>No tracking or analytics</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Browser-based image processing represents the future of privacy-conscious photo editing. By keeping all processing on your device, these tools provide professional-quality results while ensuring your personal images remain completely private.</p>

        <p>As web technologies continue to advance, we can expect even more sophisticated capabilities while maintaining the core privacy advantages that make browser-based processing so appealing in our privacy-conscious world.</p>
      `,
      date: "August 30, 2025",
      readTime: "5 min read",
      category: "Technology",
      author: "Marjono",
      tags: ["privacy", "browser technology", "client-side processing", "web security"]
    },
    "duotone-photography-guide": {
      id: "duotone-photography-guide",
      title: "Complete Guide to Duotone Photography Effects",
      content: `
        <h2>What is Duotone Photography?</h2>
        <p>Duotone photography is a creative technique that transforms images using only two contrasting colors, creating striking visual effects that can dramatically change the mood and impact of your photos. The technique originated in traditional printing but has found new life in the digital age.</p>
        
        <h2>Understanding Color Theory</h2>
        <p>The magic of duotone effects lies in understanding color relationships. When you choose two colors for your duotone effect, you're essentially creating a new color palette that can evoke specific emotions and visual responses.</p>
        
        <h3>Popular Color Combinations</h3>
        <ul>
          <li><strong>Pink and Green:</strong> Creates a vibrant, modern aesthetic popular in digital art</li>
          <li><strong>Blue and Orange:</strong> Provides high contrast and cinematic feel</li>
          <li><strong>Purple and Yellow:</strong> Offers complementary contrast with artistic flair</li>
          <li><strong>Red and Cyan:</strong> Creates dramatic, high-impact visuals</li>
        </ul>

        <h2>Technical Implementation</h2>
        <p>Creating duotone effects involves mapping the highlights and shadows of your image to your chosen colors. The lighter areas typically take on one color while the darker areas adopt the contrasting shade.</p>

        <h3>Key Steps:</h3>
        <ol>
          <li>Start with a high-contrast image</li>
          <li>Convert to grayscale if needed</li>
          <li>Apply your color mapping</li>
          <li>Fine-tune the balance</li>
          <li>Export in the appropriate format</li>
        </ol>

        <h2>Best Practices</h2>
        <p>For the most effective duotone images, consider these professional tips:</p>
        
        <h3>Image Selection</h3>
        <p>Choose images with clear contrast and simple compositions. Portraits, architecture, and landscapes with strong geometric elements work particularly well.</p>

        <h3>Color Psychology</h3>
        <p>Consider the emotional impact of your color choices. Pink and green combinations, like those used in our tool, create a sense of energy and modernity while remaining visually comfortable.</p>

        <h2>Creative Applications</h2>
        <p>Duotone effects aren't just for artistic expression. They're widely used in:</p>
        <ul>
          <li>Social media marketing</li>
          <li>Brand identity design</li>
          <li>Website headers and backgrounds</li>
          <li>Print advertising</li>
          <li>Album covers and posters</li>
        </ul>

        <h2>Advanced Techniques</h2>
        <p>Once you've mastered basic duotone effects, consider exploring:</p>
        <ul>
          <li>Gradient mapping for smoother transitions</li>
          <li>Multiple color stops for complex effects</li>
          <li>Blending modes for unique results</li>
          <li>Masking for selective application</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Duotone photography offers endless creative possibilities. Whether you're a beginner looking to add visual interest to your photos or a professional seeking to develop a distinctive style, understanding and mastering duotone techniques will significantly expand your creative toolkit.</p>

        <p>The key is experimentation – try different color combinations, work with various image types, and don't be afraid to push the boundaries of conventional color relationships. With tools like Filterhijaupink, you can explore these techniques safely and privately, with all processing happening right in your browser.</p>
      `,
      date: "September 2, 2025",
      readTime: "8 min read",
      category: "Tutorial",
      author: "Marjono",
      tags: ["duotone", "photography", "tutorial", "color theory"]
    }
  };
  
  return posts[id as keyof typeof posts] || null;
};

const BlogPost = () => {
  const { id } = useParams();
  const post = getBlogPost(id || "");

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <Navigation />
        <div className="container mx-auto px-4 py-8 max-w-4xl text-center">
          <h1 className="text-2xl font-bold text-primary mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-primary hover:text-primary/80">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link 
          to="/blog"
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>

        {/* Article Header */}
        <Card className="p-8 mb-8 shadow-card">
          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {post.date}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              {post.readTime}
            </div>
            <div>
              By {post.author}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </Card>

        {/* Article Content */}
        <Card className="p-8 shadow-card">
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              lineHeight: '1.7',
              color: 'hsl(var(--foreground))'
            }}
          />
        </Card>

        {/* Tags */}
        <Card className="p-6 mt-8 shadow-card">
          <h3 className="font-semibold mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Related Articles */}
        <Card className="p-8 mt-8 shadow-card">
          <h3 className="text-xl font-bold text-primary mb-6">Related Articles</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-semibold mb-2">
                <Link to="/blog/pink-green-color-psychology" className="text-primary hover:text-primary/80">
                  The Psychology Behind Pink and Green Color Combinations
                </Link>
              </h4>
              <p className="text-sm text-muted-foreground">
                Discover why the pink and green duotone effect is so visually appealing...
              </p>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-semibold mb-2">
                <Link to="/blog/browser-image-processing" className="text-primary hover:text-primary/80">
                  How Browser-Based Image Processing Protects Your Privacy
                </Link>
              </h4>
              <p className="text-sm text-muted-foreground">
                Understanding the technical advantages of client-side image processing...
              </p>
            </div>
          </div>
        </Card>

        {/* Newsletter CTA */}
        <Card className="p-8 mt-8 text-center shadow-card">
          <h3 className="text-xl font-bold text-primary mb-4">
            Enjoyed this article?
          </h3>
          <p className="text-muted-foreground mb-6">
            Subscribe to our newsletter for more tutorials and tips on duotone photography.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-md border border-border bg-background"
            />
            <Button>Subscribe</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BlogPost;