import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Layout, 
  Smartphone, 
  Palette, 
  Zap,
  ExternalLink,
  Copy,
  Grid3X3
} from "lucide-react";

const bootstrapFeatures = [
  {
    title: "Responsive Grid System",
    description: "12-column flexible grid system with breakpoints for all devices",
    icon: Grid3X3,
    color: "text-pink-400"
  },
  {
    title: "Component Library",
    description: "Pre-built UI components for rapid development and consistency",
    icon: Layout,
    color: "text-blue-400"
  },
  {
    title: "Utility Classes",
    description: "Comprehensive utility classes for spacing, typography, and styling",
    icon: Zap,
    color: "text-purple-400"
  },
  {
    title: "Customizable Themes",
    description: "Sass variables and custom CSS for personalized design systems",
    icon: Palette,
    color: "text-green-400"
  }
];

const codeExamples = {
  grid: `<!-- Bootstrap Grid System -->
<div class="container-fluid">
  <div class="row">
    <!-- Mobile: full width, Tablet: half, Desktop: one-third -->
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">Responsive Card 1</h5>
          <p class="card-text">This card adapts to different screen sizes seamlessly.</p>
        </div>
      </div>
    </div>
    
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">Responsive Card 2</h5>
          <p class="card-text">Bootstrap's grid system makes responsive design effortless.</p>
        </div>
      </div>
    </div>
    
    <div class="col-12 col-md-12 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">Responsive Card 3</h5>
          <p class="card-text">Perfect for modern web applications.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Advanced Grid with Offsets and Ordering -->
<div class="container">
  <div class="row">
    <div class="col-md-8 offset-md-2">
      <h2 class="text-center mb-4">Centered Content</h2>
    </div>
  </div>
  
  <div class="row">
    <div class="col-md-4 order-md-2">
      <div class="sidebar">Sidebar (appears second on desktop)</div>
    </div>
    <div class="col-md-8 order-md-1">
      <div class="main-content">Main content (appears first on desktop)</div>
    </div>
  </div>
</div>`,

  components: `<!-- Bootstrap Navigation Component -->
<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container">
    <a class="navbar-brand" href="#">
      <i class="fas fa-code me-2"></i>
      Portfolio
    </a>
    
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" aria-controls="navbarNav" 
            aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <a class="nav-link active" href="#home">Home</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" 
             data-bs-toggle="dropdown" aria-expanded="false">
            Portfolio
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#fullstack">Full Stack</a></li>
            <li><a class="dropdown-item" href="#html">HTML</a></li>
            <li><a class="dropdown-item" href="#css">CSS</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#javascript">JavaScript</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#contact">Contact</a>
        </li>
      </ul>
    </div>
  </div>
</nav>

<!-- Bootstrap Modal Component -->
<div class="modal fade" id="portfolioModal" tabindex="-1" 
     aria-labelledby="portfolioModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="portfolioModalLabel">
          Project Details
        </h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" 
                aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <div class="row">
          <div class="col-md-6">
            <img src="project-image.jpg" class="img-fluid rounded" 
                 alt="Project Screenshot">
          </div>
          <div class="col-md-6">
            <h5>Technologies Used:</h5>
            <div class="mb-3">
              <span class="badge bg-primary me-1">React</span>
              <span class="badge bg-secondary me-1">Bootstrap</span>
              <span class="badge bg-success me-1">Node.js</span>
            </div>
            <p>Detailed project description and implementation details...</p>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
          Close
        </button>
        <button type="button" class="btn btn-primary">
          <i class="fas fa-external-link-alt me-1"></i>
          View Live Demo
        </button>
      </div>
    </div>
  </div>
</div>`,

  forms: `<!-- Bootstrap Form with Validation -->
<form class="needs-validation" novalidate>
  <div class="container">
    <div class="row">
      <div class="col-md-8 offset-md-2">
        <h3 class="mb-4">Contact Form</h3>
        
        <!-- Name Fields -->
        <div class="row">
          <div class="col-md-6 mb-3">
            <label for="firstName" class="form-label">First Name</label>
            <input type="text" class="form-control" id="firstName" 
                   placeholder="John" required>
            <div class="valid-feedback">Looks good!</div>
            <div class="invalid-feedback">
              Please provide a valid first name.
            </div>
          </div>
          
          <div class="col-md-6 mb-3">
            <label for="lastName" class="form-label">Last Name</label>
            <input type="text" class="form-control" id="lastName" 
                   placeholder="Doe" required>
            <div class="valid-feedback">Looks good!</div>
            <div class="invalid-feedback">
              Please provide a valid last name.
            </div>
          </div>
        </div>
        
        <!-- Email & Phone -->
        <div class="row">
          <div class="col-md-8 mb-3">
            <label for="email" class="form-label">Email Address</label>
            <div class="input-group">
              <span class="input-group-text">@</span>
              <input type="email" class="form-control" id="email" 
                     placeholder="john@example.com" required>
              <div class="invalid-feedback">
                Please provide a valid email address.
              </div>
            </div>
          </div>
          
          <div class="col-md-4 mb-3">
            <label for="phone" class="form-label">Phone</label>
            <input type="tel" class="form-control" id="phone" 
                   placeholder="(555) 123-4567">
          </div>
        </div>
        
        <!-- Subject & Message -->
        <div class="mb-3">
          <label for="subject" class="form-label">Subject</label>
          <select class="form-select" id="subject" required>
            <option selected disabled value="">Choose...</option>
            <option value="general">General Inquiry</option>
            <option value="project">Project Discussion</option>
            <option value="collaboration">Collaboration</option>
          </select>
          <div class="invalid-feedback">
            Please select a valid subject.
          </div>
        </div>
        
        <div class="mb-3">
          <label for="message" class="form-label">Message</label>
          <textarea class="form-control" id="message" rows="5" 
                    placeholder="Your message here..." required></textarea>
          <div class="invalid-feedback">
            Please provide a message.
          </div>
        </div>
        
        <!-- File Upload -->
        <div class="mb-3">
          <label for="attachment" class="form-label">Attachment (Optional)</label>
          <input class="form-control" type="file" id="attachment" 
                 accept=".pdf,.doc,.docx">
          <div class="form-text">
            Accepted formats: PDF, DOC, DOCX (Max 5MB)
          </div>
        </div>
        
        <!-- Checkbox -->
        <div class="mb-3 form-check">
          <input class="form-check-input" type="checkbox" value="" 
                 id="newsletter" checked>
          <label class="form-check-label" for="newsletter">
            Subscribe to newsletter for updates
          </label>
        </div>
        
        <div class="mb-3 form-check">
          <input class="form-check-input" type="checkbox" value="" 
                 id="terms" required>
          <label class="form-check-label" for="terms">
            I agree to the <a href="#" class="text-decoration-none">
            terms and conditions</a>
          </label>
          <div class="invalid-feedback">
            You must agree before submitting.
          </div>
        </div>
        
        <button class="btn btn-primary btn-lg" type="submit">
          <i class="fas fa-paper-plane me-2"></i>
          Send Message
        </button>
      </div>
    </div>
  </div>
</form>`,

  customization: `/* Custom Bootstrap Theme - SCSS Variables */
// Color System Override
$primary: #6366f1;
$secondary: #64748b;
$success: #10b981;
$info: #06b6d4;
$warning: #f59e0b;
$danger: #ef4444;
$light: #f8fafc;
$dark: #0f172a;

// Custom Color Palette
$indigo-600: #4f46e5;
$purple-600: #9333ea;
$pink-600: #db2777;

$custom-colors: (
  "indigo": $indigo-600,
  "purple": $purple-600,
  "pink": $pink-600
);

// Merge with Bootstrap's colors
$theme-colors: map-merge($theme-colors, $custom-colors);

// Typography
$font-family-sans-serif: 'Inter', system-ui, -apple-system, sans-serif;
$font-family-monospace: 'Fira Code', 'SF Mono', Monaco, monospace;

$font-size-base: 1rem;
$line-height-base: 1.6;

$h1-font-size: $font-size-base * 2.5;
$h2-font-size: $font-size-base * 2;
$h3-font-size: $font-size-base * 1.75;

// Spacing
$spacer: 1rem;
$spacers: (
  0: 0,
  1: $spacer * 0.25,
  2: $spacer * 0.5,
  3: $spacer,
  4: $spacer * 1.5,
  5: $spacer * 3,
  6: $spacer * 4,
  7: $spacer * 5,
  8: $spacer * 6
);

// Components
$border-radius: 0.75rem;
$border-radius-sm: 0.5rem;
$border-radius-lg: 1rem;
$border-radius-xl: 1.5rem;

// Cards
$card-border-radius: $border-radius-lg;
$card-box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 
                  0 4px 6px -2px rgba(0, 0, 0, 0.05);

// Buttons
$btn-border-radius: $border-radius;
$btn-border-radius-sm: $border-radius-sm;
$btn-border-radius-lg: $border-radius-lg;

// Custom Button Styles
.btn-gradient-primary {
  background: linear-gradient(135deg, $primary 0%, $indigo-600 100%);
  border: none;
  color: white;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba($primary, 0.4);
  }
}

.btn-gradient-success {
  background: linear-gradient(135deg, $success 0%, #059669 100%);
  border: none;
  color: white;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba($success, 0.4);
  }
}

// Import Bootstrap
@import "bootstrap";

// Custom Utility Classes
.text-gradient {
  background: linear-gradient(135deg, $primary 0%, $purple-600 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.shadow-soft {
  box-shadow: 0 15px 35px rgba(50, 50, 93, 0.1), 
              0 5px 15px rgba(0, 0, 0, 0.07) !important;
}

.bg-gradient-primary {
  background: linear-gradient(135deg, $primary 0%, $indigo-600 100%) !important;
}`
};

export default function Bootstrap() {
  return (
    <div className="portfolio-section py-20">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-pink-500/10 text-pink-400 border-pink-400/20">
            <Layout className="w-4 h-4 mr-2" />
            Bootstrap Framework
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Rapid Development with <span className="gradient-text">Bootstrap</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert-level Bootstrap development for rapid prototyping, responsive design, 
            and consistent UI components with custom themes and advanced techniques.
          </p>
        </div>

        {/* Key Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Bootstrap Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {bootstrapFeatures.map((feature, index) => (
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

        {/* Bootstrap Version Expertise */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Version Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="portfolio-card text-center">
              <div className="p-4 bg-blue-500/10 rounded-lg inline-block mb-4">
                <span className="text-2xl font-bold text-blue-400">5.x</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Bootstrap 5</h3>
              <p className="text-muted-foreground mb-4">Latest version with CSS Grid, improved utilities, and no jQuery dependency</p>
              <div className="space-y-1 text-sm">
                <Badge variant="outline" className="mr-1">CSS Grid</Badge>
                <Badge variant="outline" className="mr-1">Utility API</Badge>
                <Badge variant="outline" className="mr-1">RTL Support</Badge>
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <div className="p-4 bg-purple-500/10 rounded-lg inline-block mb-4">
                <span className="text-2xl font-bold text-purple-400">4.x</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Bootstrap 4</h3>
              <p className="text-muted-foreground mb-4">Flexbox-based grid system with comprehensive component library</p>
              <div className="space-y-1 text-sm">
                <Badge variant="outline" className="mr-1">Flexbox</Badge>
                <Badge variant="outline" className="mr-1">Sass</Badge>
                <Badge variant="outline" className="mr-1">Cards</Badge>
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <div className="p-4 bg-green-500/10 rounded-lg inline-block mb-4">
                <span className="text-2xl font-bold text-green-400">+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Extensions</h3>
              <p className="text-muted-foreground mb-4">Experience with Bootstrap themes, templates, and third-party extensions</p>
              <div className="space-y-1 text-sm">
                <Badge variant="outline" className="mr-1">AdminLTE</Badge>
                <Badge variant="outline" className="mr-1">Material-UI</Badge>
                <Badge variant="outline" className="mr-1">Bootswatch</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Code Examples */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Bootstrap Code Examples</h2>
          <Card className="portfolio-card max-w-6xl mx-auto">
            <Tabs defaultValue="grid" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="grid">Grid System</TabsTrigger>
                <TabsTrigger value="components">Components</TabsTrigger>
                <TabsTrigger value="forms">Forms</TabsTrigger>
                <TabsTrigger value="customization">Customization</TabsTrigger>
              </TabsList>

              <TabsContent value="grid" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Responsive Grid Layout</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.grid}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Advanced Bootstrap grid system with responsive breakpoints, column offsets, 
                    and ordering for flexible layouts across all device sizes.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="components" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Navigation & Modal Components</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.components}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Professional navigation bar with dropdown menus and accessible modal 
                    component with proper ARIA attributes and Bootstrap JavaScript functionality.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="forms" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Form Validation & Controls</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.forms}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Comprehensive Bootstrap form with validation states, input groups, 
                    file uploads, and accessibility features for professional applications.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="customization" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Custom Theme with Sass</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.customization}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Advanced Bootstrap customization using Sass variables, custom color palettes, 
                    typography systems, and utility class extensions for unique branding.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </section>

        {/* Bootstrap Integration */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Integration Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="portfolio-card text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <span className="text-blue-400 font-bold">JS</span>
              </div>
              <h4 className="font-semibold mb-2">JavaScript Frameworks</h4>
              <p className="text-sm text-muted-foreground">React Bootstrap, Vue Bootstrap, Angular Bootstrap integration</p>
            </Card>

            <Card className="portfolio-card text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-green-500/10 rounded-lg flex items-center justify-center">
                <span className="text-green-400 font-bold">CDN</span>
              </div>
              <h4 className="font-semibold mb-2">CDN & Build Tools</h4>
              <p className="text-sm text-muted-foreground">Webpack, Parcel, Vite integration with custom builds</p>
            </Card>

            <Card className="portfolio-card text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <span className="text-purple-400 font-bold">API</span>
              </div>
              <h4 className="font-semibold mb-2">JavaScript API</h4>
              <p className="text-sm text-muted-foreground">Modal, tooltip, dropdown, and collapse programmatic control</p>
            </Card>

            <Card className="portfolio-card text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <span className="text-orange-400 font-bold">CSS</span>
              </div>
              <h4 className="font-semibold mb-2">CSS Customization</h4>
              <p className="text-sm text-muted-foreground">Theme customization, utility extensions, component overrides</p>
            </Card>
          </div>
        </section>

        {/* Working Example */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">Bootstrap Showcase</h2>
          <Card className="portfolio-card max-w-4xl mx-auto">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold">Professional Dashboard Template</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A complete Bootstrap-based admin dashboard with responsive design, 
                interactive components, and custom theming demonstrating advanced framework usage.
              </p>
              
              <div className="text-center">
                <p className="text-muted-foreground">
                  This portfolio demonstrates Bootstrap's responsive grid system, custom theming, 
                  and professional component implementation across all sections.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="p-6 bg-secondary/50 rounded-lg text-left">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Smartphone className="w-5 h-5 mr-2 text-blue-400" />
                    Responsive Features
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Mobile-first grid system</li>
                    <li>• Collapsible navigation</li>
                    <li>• Responsive tables</li>
                    <li>• Adaptive typography</li>
                    <li>• Touch-friendly controls</li>
                  </ul>
                </div>

                <div className="p-6 bg-secondary/50 rounded-lg text-left">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Layout className="w-5 h-5 mr-2 text-pink-400" />
                    UI Components
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Interactive modals</li>
                    <li>• Dynamic tooltips</li>
                    <li>• Progress indicators</li>
                    <li>• Form validation</li>
                    <li>• Carousel galleries</li>
                  </ul>
                </div>

                <div className="p-6 bg-secondary/50 rounded-lg text-left">
                  <h4 className="font-semibold mb-4 flex items-center">
                    <Palette className="w-5 h-5 mr-2 text-green-400" />
                    Custom Theme
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Custom color palette</li>
                    <li>• Brand typography</li>
                    <li>• Consistent spacing</li>
                    <li>• Utility extensions</li>
                    <li>• Dark/light modes</li>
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