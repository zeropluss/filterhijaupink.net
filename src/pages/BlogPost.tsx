import { Link, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Navigation from "@/components/Navigation";

// In a real app, this would come from a CMS or database
const getBlogPost = (id: string) => {
  const posts = {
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