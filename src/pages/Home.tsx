import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Code2, 
  Database, 
  Palette, 
  Layout, 
  Zap, 
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail
} from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const skills = [
  { name: "TypeScript", level: "Intermediate", icon: Code2 },
  { name: "Node.js", level: "Intermediate", icon: Database },
  { name: "CSS/Sass", level: "Advanced", icon: Palette },
  { name: "Bootstrap", level: "Advanced", icon: Layout },
  { name: "JavaScript", level: "Advanced", icon: Zap },
];

const portfolioSections = [
  {
    title: "Full Stack Development",
    description: "Understanding of complete web development lifecycle",
    icon: Database,
    href: "/fullstack",
    color: "bg-blue-500/10 text-blue-400 border-blue-400/20"
  },
  {
    title: "HTML Mastery",
    description: "Semantic markup and modern HTML5 features",
    icon: Code2,
    href: "/html",
    color: "bg-orange-500/10 text-orange-400 border-orange-400/20"
  },
  {
    title: "CSS Expertise", 
    description: "Responsive design and modern CSS techniques",
    icon: Palette,
    href: "/css",
    color: "bg-purple-500/10 text-purple-400 border-purple-400/20"
  },
  {
    title: "Bootstrap Framework",
    description: "Rapid prototyping with Bootstrap components",
    icon: Layout,
    href: "/bootstrap",
    color: "bg-pink-500/10 text-pink-400 border-pink-400/20"
  },
  {
    title: "JavaScript Development",
    description: "Modern ES6+ and interactive web applications",
    icon: Zap,
    href: "/javascript",
    color: "bg-yellow-500/10 text-yellow-400 border-yellow-400/20"
  },
];

export default function Home() {
  return (
    <div className="portfolio-section">
      {/* Hero Section */}
      <section className="portfolio-hero min-h-screen flex items-center relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                <span className="gradient-text">Jeshika</span>
                <br />
                <span className="text-foreground">Chhetri</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance">
                Full Stack Developer 
              </p>
              <p className="text-lg text-muted-foreground/80 max-w-3xl mx-auto">
                Passionate about creating modern, responsive web applications with clean code and exceptional user experiences. 
                This portfolio demonstrates comprehensive understanding of full-stack development technologies.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {skills.map((skill) => (
                <Badge key={skill.name} className="tech-badge">
                  <skill.icon className="w-4 h-4 mr-2" />
                  {skill.name}
                </Badge>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link to="/fullstack" className="flex items-center">
                  <Code2 className="w-5 h-5 mr-2" />
                  Explore Portfolio
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <Link to="/contact" className="flex items-center">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </Link>
              </Button>
            </div>

            
          </div>
        </div>
      </section>

      {/* Portfolio Sections */}
      <section className="py-20 bg-secondary/20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Portfolio Sections</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore my technical expertise through detailed examples and explanations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {portfolioSections.map((section) => (
              <Link key={section.title} to={section.href} className="group">
                <Card className="portfolio-card h-full p-6 group-hover:scale-105 transition-all duration-300">
                  <div className={`inline-flex p-3 rounded-xl mb-4 ${section.color}`}>
                    <section.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{section.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-1">{section.description}</p>
                  <div className="flex items-center text-primary font-medium">
                    Explore Section
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">5+</div>
              <div className="text-muted-foreground">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">10+</div>
              <div className="text-muted-foreground">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">100%</div>
              <div className="text-muted-foreground">Dedication</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">2024</div>
              <div className="text-muted-foreground">Graduate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}