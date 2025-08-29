import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Code, 
  Layout, 
  Accessibility, 
  Search,
  ExternalLink,
  Copy
} from "lucide-react";

const htmlFeatures = [
  {
    title: "Semantic HTML5",
    description: "Using proper semantic elements for better accessibility and SEO",
    icon: FileText,
    color: "text-orange-400"
  },
  {
    title: "Accessibility (WCAG)",
    description: "ARIA attributes, keyboard navigation, and screen reader support",
    icon: Accessibility,
    color: "text-blue-400"
  },
  {
    title: "SEO Optimization",
    description: "Meta tags, structured data, and search engine friendly markup",
    icon: Search,
    color: "text-green-400"
  },
  {
    title: "Modern Forms",
    description: "HTML5 form validation, input types, and user experience",
    icon: Layout,
    color: "text-purple-400"
  }
];

const codeExamples = {
  semantic: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Semantic HTML Example</title>
</head>
<body>
  <header>
    <nav role="navigation" aria-label="Main navigation">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <header>
        <h1>Article Title</h1>
        <time datetime="2024-01-15">January 15, 2024</time>
      </header>
      <section>
        <h2>Article Content</h2>
        <p>This demonstrates proper semantic structure...</p>
      </section>
    </article>
    
    <aside>
      <h2>Related Articles</h2>
      <ul>
        <li><a href="#">Related Article 1</a></li>
        <li><a href="#">Related Article 2</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 Jeshika Chhetri. All rights reserved.</p>
  </footer>
</body>
</html>`,
  
  accessibility: `<!-- Accessible Form Example -->
<form role="form" aria-labelledby="contact-form-title">
  <h2 id="contact-form-title">Contact Form</h2>
  
  <div class="form-group">
    <label for="full-name">
      Full Name <span aria-label="required">*</span>
    </label>
    <input 
      type="text" 
      id="full-name" 
      name="fullName" 
      required 
      aria-describedby="name-help"
      aria-invalid="false"
    >
    <div id="name-help" class="help-text">
      Enter your first and last name
    </div>
  </div>

  <fieldset>
    <legend>Preferred Contact Method</legend>
    <input type="radio" id="contact-email" name="contact" value="email">
    <label for="contact-email">Email</label>
    
    <input type="radio" id="contact-phone" name="contact" value="phone">
    <label for="contact-phone">Phone</label>
  </fieldset>

  <button type="submit" aria-describedby="submit-help">
    Send Message
  </button>
  <div id="submit-help" class="help-text">
    Form will be submitted after validation
  </div>
</form>`,
  
  seo: `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Essential Meta Tags -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jeshika Chhetri - Full Stack Developer Portfolio</title>
  <meta name="description" content="Full stack developer specializing in React, Node.js, and modern web technologies. View my portfolio and projects.">
  <meta name="keywords" content="full stack developer, React, Node.js, JavaScript, web development">
  <meta name="author" content="Jeshika Chhetri">

  <!-- Open Graph Meta Tags -->
  <meta property="og:title" content="Jeshika Chhetri - Full Stack Developer">
  <meta property="og:description" content="Portfolio showcasing full stack development skills">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://jeshikachhetri.dev">
  <meta property="og:image" content="https://jeshikachhetri.dev/og-image.jpg">

  <!-- Twitter Card Meta Tags -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Jeshika Chhetri - Full Stack Developer">
  <meta name="twitter:description" content="Portfolio showcasing full stack development skills">

  <!-- Structured Data (JSON-LD) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Jeshika Chhetri",
    "jobTitle": "Full Stack Developer",
    "url": "https://jeshikachhetri.dev",
    "sameAs": [
      "https://linkedin.com/in/jeshikachhetri",
      "https://github.com/jeshikachhetri"
    ]
  }
  </script>
<!-- Favicon -->
<link rel="icon" href="/favicon.ico" type="image/x-icon">
<link rel="canonical" href="https://jeshikachhetri.dev">


</head>`,

  forms: `<!-- Modern HTML5 Form with Validation -->
<form novalidate class="modern-form">
  <div class="form-grid">
    <div class="form-field">
      <label for="email">Email Address</label>
      <input 
        type="email" 
        id="email" 
        name="email" 
        required 
        placeholder="john@example.com"
        pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"
        title="Please enter a valid email address"
      >
      <span class="error-message"></span>
    </div>

    <div class="form-field">
      <label for="phone">Phone Number</label>
      <input 
        type="tel" 
        id="phone" 
        name="phone" 
        placeholder="(555) 123-4567"
        pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
        title="Format: 123-456-7890"
      >
    </div>

    <div class="form-field">
      <label for="birthdate">Date of Birth</label>
      <input 
        type="date" 
        id="birthdate" 
        name="birthdate" 
        min="1900-01-01" 
        max="2024-12-31"
      >
    </div>

    <div class="form-field">
      <label for="portfolio">Portfolio URL</label>
      <input 
        type="url" 
        id="portfolio" 
        name="portfolio" 
        placeholder="https://example.com"
      >
    </div>

    <div class="form-field">
      <label for="experience">Years of Experience</label>
      <input 
        type="range" 
        id="experience" 
        name="experience" 
        min="0" 
        max="20" 
        step="1" 
        value="3"
        oninput="this.nextElementSibling.value = this.value"
      >
      <output>3</output> years
    </div>

    <div class="form-field full-width">
      <label for="bio">Professional Bio</label>
      <textarea 
        id="bio" 
        name="bio" 
        rows="4" 
        maxlength="500" 
        placeholder="Tell us about your background..."
        required
      ></textarea>
      <small>Characters remaining: <span id="char-count">500</span></small>
    </div>
  </div>

  <button type="submit" class="submit-btn">Submit Application</button>
</form>`
};

export default function HTML() {
  return (
    <div className="portfolio-section py-20">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-orange-500/10 text-orange-400 border-orange-400/20">
            <FileText className="w-4 h-4 mr-2" />
            HTML Mastery
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Semantic <span className="gradient-text">HTML5</span> Expertise
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Modern HTML5 development with semantic markup, accessibility standards, 
            SEO optimization, and progressive enhancement techniques.
          </p>
        </div>

        {/* Key Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">HTML5 Expertise Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {htmlFeatures.map((feature, index) => (
              <Card key={index} className="portfolio-card">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 bg-secondary rounded-lg ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Code Examples */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Code Demonstrations</h2>
          <Card className="portfolio-card max-w-6xl mx-auto">
            <Tabs defaultValue="semantic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="semantic">Semantic HTML</TabsTrigger>
                <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
                <TabsTrigger value="seo">SEO Optimization</TabsTrigger>
                <TabsTrigger value="forms">Modern Forms</TabsTrigger>
              </TabsList>

              <TabsContent value="semantic" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Semantic HTML Structure</h3>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Code
                    </Button>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.semantic}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    This example demonstrates proper semantic HTML5 structure using elements like 
                    header, nav, main, article, section, aside, and footer for better accessibility and SEO.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="accessibility" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Accessible Form Design</h3>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Code
                    </Button>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.accessibility}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Demonstrates WCAG accessibility guidelines with proper ARIA labels, 
                    semantic form structure, and assistive technology support.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="seo" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">SEO-Optimized Head Section</h3>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Code
                    </Button>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.seo}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Complete SEO optimization including meta tags, Open Graph, Twitter Cards, 
                    structured data, and canonical URLs for better search engine visibility.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="forms" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">HTML5 Form Controls</h3>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Code
                    </Button>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.forms}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Modern HTML5 form elements with built-in validation, proper input types, 
                    and enhanced user experience features.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </section>

        {/* Working Example */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">Live Example</h2>
          <Card className="portfolio-card max-w-4xl mx-auto">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold">Interactive HTML5 Showcase</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A comprehensive demonstration of modern HTML5 features including semantic elements, 
                form validation, accessibility features, and responsive design principles.
              </p>
              
              

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-secondary/50 rounded-lg text-left">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Accessibility className="w-5 h-5 mr-2 text-blue-400" />
                    Accessibility Features
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• WCAG 2.1 AA compliant markup</li>
                    <li>• Screen reader optimization</li>
                    <li>• Keyboard navigation support</li>
                    <li>• High contrast color schemes</li>
                    <li>• Focus management</li>
                  </ul>
                </div>

                <div className="p-6 bg-secondary/50 rounded-lg text-left">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Search className="w-5 h-5 mr-2 text-green-400" />
                    SEO Optimization
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Semantic HTML structure</li>
                    <li>• Meta tag optimization</li>
                    <li>• Structured data markup</li>
                    <li>• Mobile-friendly design</li>
                    <li>• Fast loading performance</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}