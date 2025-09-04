import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "duotone-photography-guide",
    title: "Complete Guide to Duotone Photography Effects",
    excerpt: "Learn everything you need to know about creating stunning duotone effects in your photography, from color theory to practical applications.",
    date: "September 2, 2025",
    readTime: "8 min read",
    category: "Tutorial",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1964&q=80"
  },
  {
    id: "pink-green-color-psychology",
    title: "The Psychology Behind Pink and Green Color Combinations",
    excerpt: "Discover why the pink and green duotone effect is so visually appealing and how it affects viewer emotions and perceptions.",
    date: "September 1, 2025",
    readTime: "6 min read",
    category: "Psychology",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
  },
  {
    id: "browser-image-processing",
    title: "How Browser-Based Image Processing Protects Your Privacy",
    excerpt: "Understanding the technical advantages of client-side image processing and why it's the future of online photo editing.",
    date: "August 30, 2025",
    readTime: "5 min read",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "duotone-history-design",
    title: "The History of Duotone in Graphic Design",
    excerpt: "From traditional printing techniques to modern digital art, explore the evolution of duotone effects in visual design.",
    date: "August 28, 2025",
    readTime: "7 min read",
    category: "History",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "duotone-mobile-photography",
    title: "Mobile Duotone Photography: Tips and Techniques",
    excerpt: "Master the art of creating stunning duotone effects with your smartphone camera and mobile editing apps.",
    date: "August 26, 2025",
    readTime: "4 min read",
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80"
  },
  {
    id: "accessibility-color-blind-duotone",
    title: "Creating Accessible Duotone Images for Color-Blind Users",
    excerpt: "Learn how to design duotone effects that are inclusive and accessible to users with color vision differences.",
    date: "August 24, 2025",
    readTime: "9 min read",
    category: "Accessibility",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "social-media-duotone-marketing",
    title: "Social Media Marketing with Duotone Photography",
    excerpt: "Leverage the power of duotone effects to create engaging social media content that drives brand awareness and engagement.",
    date: "August 22, 2025",
    readTime: "12 min read",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "professional-duotone-techniques",
    title: "Professional Photography Techniques for Duotone Effects",
    excerpt: "Master advanced techniques used by professional photographers to create stunning duotone images that stand out.",
    date: "August 20, 2025",
    readTime: "15 min read",
    category: "Professional",
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "color-perception-digital-images",
    title: "The Science of Color Perception in Digital Images",
    excerpt: "Explore the fascinating science behind how we perceive colors in digital images and how it affects duotone photography.",
    date: "August 18, 2025",
    readTime: "18 min read",
    category: "Science",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "duotone-small-business-branding",
    title: "Duotone Photography for Small Business Branding",
    excerpt: "Discover how small businesses can use duotone photography to create professional, memorable brand imagery on a budget.",
    date: "August 16, 2025",
    readTime: "14 min read",
    category: "Business",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: "advanced-duotone-effects",
    title: "Advanced Photo Editing: Beyond Basic Duotone Effects",
    excerpt: "Take your duotone skills to the next level with advanced techniques, custom workflows, and professional-grade results.",
    date: "August 14, 2025",
    readTime: "16 min read",
    category: "Advanced",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  }
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navigation />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Our Blog
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Insights, tutorials, and inspiration for duotone photography and image editing
          </p>
        </header>

        {/* Featured Post */}
        <Card className="mb-12 overflow-hidden shadow-card">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1964&q=80" 
                alt="Complete Guide to Duotone Photography Effects with pink and green color combinations" 
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="p-8 md:w-1/2">
              <Badge className="mb-3">Featured</Badge>
              <h2 className="text-2xl font-bold text-primary mb-4">
                <Link 
                  to={`/blog/${blogPosts[0].id}`}
                  className="hover:text-primary/80 transition-colors"
                >
                  {blogPosts[0].title}
                </Link>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {blogPosts[0].excerpt}
              </p>
              <div className="flex items-center text-sm text-muted-foreground space-x-4">
                <span>{blogPosts[0].date}</span>
                <span>•</span>
                <span>{blogPosts[0].readTime}</span>
                <span>•</span>
                <Badge variant="outline">{blogPosts[0].category}</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post) => (
            <Card key={post.id} className="overflow-hidden shadow-card group hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Badge variant="outline" className="mb-3">
                  {post.category}
                </Badge>
                <h3 className="text-xl font-bold text-primary mb-3">
                  <Link 
                    to={`/blog/${post.id}`}
                    className="hover:text-primary/80 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-sm text-muted-foreground space-x-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="mt-16 p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold text-primary mb-4">
            Stay Updated
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get the latest tutorials, tips, and insights about duotone photography and image editing delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-md border border-border bg-background"
            />
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
              Subscribe
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Blog;