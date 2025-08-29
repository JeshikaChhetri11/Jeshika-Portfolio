import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Palette, 
  Smartphone, 
  Zap, 
  Grid3X3,
  ExternalLink,
  Copy,
  Play
} from "lucide-react";

const cssFeatures = [
  {
    title: "Responsive Design",
    description: "Mobile-first approach with flexible layouts and media queries",
    icon: Smartphone,
    color: "text-purple-400"
  },
  {
    title: "Modern CSS Grid & Flexbox",
    description: "Advanced layout techniques for complex responsive designs",
    icon: Grid3X3,
    color: "text-blue-400"
  },
  {
    title: "CSS Animations",
    description: "Smooth transitions, keyframe animations, and micro-interactions",
    icon: Zap,
    color: "text-green-400"
  },
  {
    title: "Design Systems",
    description: "Scalable CSS architectures with custom properties and methodologies",
    icon: Palette,
    color: "text-orange-400"
  }
];

const codeExamples = {
  responsive: `.responsive-container {
  /* Mobile-first responsive design */
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

/* Responsive Grid Layout */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

/* Media Query Breakpoints */
@media (min-width: 640px) {
  .responsive-container {
    padding: 2rem;
  }
  
  .responsive-grid {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  }
}

@media (min-width: 768px) {
  .responsive-container {
    padding: 3rem;
  }
  
  .text-responsive {
    font-size: clamp(1.125rem, 2.5vw, 1.5rem);
  }
}

@media (min-width: 1024px) {
  .responsive-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Container Queries (Modern CSS) */
@container (min-width: 400px) {
  .card {
    display: flex;
    align-items: center;
  }
}`,

  layouts: `/* CSS Grid Advanced Layout */
.grid-layout {
  display: grid;
  grid-template-areas: 
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 250px 1fr 200px;
  min-height: 100vh;
  gap: 1rem;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }

/* Flexbox Utilities */
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Advanced Flexbox Layout */
.card-layout {
  display: flex;
  flex-direction: column;
  min-height: 300px;
}

.card-header {
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.card-body {
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-footer {
  padding: 1rem;
  margin-top: auto;
  background: rgba(255, 255, 255, 0.05);
}`,

  animations: `/* Keyframe Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Animation Classes */
.animate-fade-in {
  animation: fadeInUp 0.6s ease-out;
}

.animate-pulse {
  animation: pulse 2s infinite;
}

.animate-slide-in {
  animation: slideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Hover Effects */
.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateY(0);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.card-hover:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Loading Spinner */
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`,

  variables: `/* CSS Custom Properties (Design System) */
:root {
  /* Color Palette */
  --color-primary: hsl(220, 90%, 56%);
  --color-primary-dark: hsl(220, 90%, 46%);
  --color-primary-light: hsl(220, 90%, 66%);
  
  --color-secondary: hsl(280, 80%, 60%);
  --color-accent: hsl(340, 100%, 70%);
  
  --color-neutral-50: hsl(0, 0%, 98%);
  --color-neutral-100: hsl(0, 0%, 95%);
  --color-neutral-200: hsl(0, 0%, 90%);
  --color-neutral-800: hsl(0, 0%, 20%);
  --color-neutral-900: hsl(0, 0%, 10%);
  
  /* Typography */
  --font-family-primary: 'Inter', system-ui, sans-serif;
  --font-family-mono: 'Fira Code', monospace;
  
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  
  /* Spacing Scale */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  
  /* Border Radius */
  --radius-sm: 0.25rem;
  --radius: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  
  /* Transitions */
  --transition-base: all 150ms ease;
  --transition-slow: all 300ms ease;
  --transition-bounce: all 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Component Classes Using Variables */
.btn {
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius);
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  transition: var(--transition-base);
  cursor: pointer;
  border: none;
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow-lg);
}

.card {
  background: white;
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
  transition: var(--transition-slow);
}

.card:hover {
  box-shadow: var(--shadow-xl);
}`
};

export default function CSS() {
  return (
    <div className="portfolio-section py-20">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-400/20">
            <Palette className="w-4 h-4 mr-2" />
            CSS Expertise
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Modern <span className="gradient-text">CSS</span> Techniques
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advanced CSS development with responsive design, modern layout techniques, 
            animations, and scalable design systems using the latest CSS features.
          </p>
        </div>

        {/* Key Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">CSS Specializations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {cssFeatures.map((feature, index) => (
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
          <h2 className="text-3xl font-bold text-center mb-12">CSS Code Examples</h2>
          <Card className="portfolio-card max-w-6xl mx-auto">
            <Tabs defaultValue="responsive" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="responsive">Responsive</TabsTrigger>
                <TabsTrigger value="layouts">Layouts</TabsTrigger>
                <TabsTrigger value="animations">Animations</TabsTrigger>
                <TabsTrigger value="variables">Variables</TabsTrigger>
              </TabsList>

              <TabsContent value="responsive" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Responsive Design Patterns</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.responsive}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Mobile-first responsive design using CSS Grid, Flexbox, and modern techniques 
                    like container queries and clamp() for fluid typography.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="layouts" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Advanced Layout Techniques</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.layouts}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Complex layouts using CSS Grid areas, advanced Flexbox patterns, 
                    and responsive design principles for modern web applications.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="animations" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">CSS Animations & Transitions</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.animations}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Smooth animations using keyframes, transforms, and transitions with 
                    performance-optimized easing functions and hover effects.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="variables" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">CSS Custom Properties & Design System</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.variables}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Scalable design system using CSS custom properties for colors, typography, 
                    spacing, and component consistency across the application.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </section>

        {/* Interactive Demo */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Interactive CSS Showcase</h2>
          <Card className="portfolio-card max-w-4xl mx-auto overflow-hidden">
            <div className="p-6 space-y-6">
              <h3 className="text-2xl font-bold text-center">CSS Animation Gallery</h3>
              
              {/* Animation Examples */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg animate-pulse"></div>
                  <h4 className="font-semibold">Pulse Animation</h4>
                  <p className="text-sm text-muted-foreground">CSS keyframes with infinite loop</p>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg animate-float"></div>
                  <h4 className="font-semibold">Float Effect</h4>
                  <p className="text-sm text-muted-foreground">Smooth vertical motion</p>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-lg animate-glow"></div>
                  <h4 className="font-semibold">Glow Effect</h4>
                  <p className="text-sm text-muted-foreground">Dynamic box-shadow animation</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-muted-foreground">
                  These CSS animations demonstrate modern animation techniques using keyframes, 
                  transforms, and CSS custom properties for smooth, performant effects.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* CSS Methodology */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">CSS Methodologies & Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="portfolio-card text-center">
              <h3 className="text-xl font-semibold mb-4">BEM Methodology</h3>
              <p className="text-muted-foreground mb-4">
                Block Element Modifier naming convention for scalable and maintainable CSS
              </p>
              <div className="code-block text-left text-sm">
                <pre>{`.card { /* Block */ }
.card__title { /* Element */ }
.card--featured { /* Modifier */ }`}</pre>
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <h3 className="text-xl font-semibold mb-4">CSS Preprocessors</h3>
              <p className="text-muted-foreground mb-4">
                Experience with Sass/SCSS for variables, mixins, and nested styles
              </p>
              <div className="space-y-2">
                <Badge variant="outline">Sass/SCSS</Badge>
                <Badge variant="outline">PostCSS</Badge>
                <Badge variant="outline">Stylus</Badge>
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <h3 className="text-xl font-semibold mb-4">CSS Frameworks</h3>
              <p className="text-muted-foreground mb-4">
                Proficient in utility-first and component-based CSS frameworks
              </p>
              <div className="space-y-2">
                <Badge variant="outline">Tailwind CSS</Badge>
                <Badge variant="outline">Bootstrap</Badge>
                <Badge variant="outline">Bulma</Badge>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}