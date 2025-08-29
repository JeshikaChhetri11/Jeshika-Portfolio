import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Server, 
  Database, 
  Globe, 
  Code2, 
  Layers, 
  ArrowRight,
  Check,
  ExternalLink
} from "lucide-react";

const technologies = {
  frontend: ["React", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  backend: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Authentication"],
  database: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Database Design"],
  tools: ["Git", "Docker", "AWS", "Vercel", "npm/yarn", "Webpack"]
};

const fullStackConcepts = [
  {
    title: "Client-Server Architecture",
    description: "Understanding how frontend and backend communicate through HTTP/HTTPS protocols"
  },
  {
    title: "RESTful API Design", 
    description: "Creating scalable APIs with proper HTTP methods, status codes, and resource modeling"
  },
  {
    title: "Database Management",
    description: "Designing efficient database schemas and optimizing queries for performance"
  },
  {
    title: "Authentication & Security",
    description: "Implementing secure user authentication, authorization, and data protection"
  },
  {
    title: "DevOps & Deployment",
    description: "Version control, CI/CD pipelines, and cloud deployment strategies"
  },
  {
    title: "Performance Optimization",
    description: "Code splitting, caching, compression, and monitoring application performance"
  }
];

export default function FullStack() {
  return (
    <div className="portfolio-section py-20">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-400/20">
            <Layers className="w-4 h-4 mr-2" />
            Full Stack Development
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Complete Web Development <span className="gradient-text">Lifecycle</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Full stack development encompasses both frontend and backend technologies, 
            creating end-to-end web applications with seamless user experiences and robust server-side functionality.
          </p>
        </div>

        {/* Technology Stack */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Technology Stack Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="portfolio-card text-center">
              <Globe className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Frontend</h3>
              <div className="space-y-2">
                {technologies.frontend.map((tech) => (
                  <Badge key={tech} variant="outline" className="mr-2 mb-2">{tech}</Badge>
                ))}
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <Server className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Backend</h3>
              <div className="space-y-2">
                {technologies.backend.map((tech) => (
                  <Badge key={tech} variant="outline" className="mr-2 mb-2">{tech}</Badge>
                ))}
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <Database className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Database</h3>
              <div className="space-y-2">
                {technologies.database.map((tech) => (
                  <Badge key={tech} variant="outline" className="mr-2 mb-2">{tech}</Badge>
                ))}
              </div>
            </Card>

            <Card className="portfolio-card text-center">
              <Code2 className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Tools & DevOps</h3>
              <div className="space-y-2">
                {technologies.tools.map((tech) => (
                  <Badge key={tech} variant="outline" className="mr-2 mb-2">{tech}</Badge>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Core Concepts */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Core Full Stack Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {fullStackConcepts.map((concept, index) => (
              <Card key={index} className="portfolio-card">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Check className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{concept.title}</h3>
                    <p className="text-muted-foreground">{concept.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Development Process */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Development Process</h2>
          <Card className="portfolio-card max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-blue-400">1</span>
                </div>
                <h3 className="font-semibold mb-2">Planning</h3>
                <p className="text-sm text-muted-foreground">Requirements analysis and system architecture design</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-green-400">2</span>
                </div>
                <h3 className="font-semibold mb-2">Frontend</h3>
                <p className="text-sm text-muted-foreground">User interface development with modern frameworks</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-purple-400">3</span>
                </div>
                <h3 className="font-semibold mb-2">Backend</h3>
                <p className="text-sm text-muted-foreground">Server-side logic and database integration</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-orange-400">4</span>
                </div>
                <h3 className="font-semibold mb-2">Deploy</h3>
                <p className="text-sm text-muted-foreground">Testing, optimization, and production deployment</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Working Example */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">Working Example</h2>
          <Card className="portfolio-card max-w-4xl mx-auto">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold">Task Management Application</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A complete full-stack application demonstrating CRUD operations, user authentication, 
                real-time updates, and responsive design. Built with React frontend, Node.js backend, 
                and MongoDB database.
              </p>
              
              <div className="text-center">
                <p className="text-muted-foreground">
                  This portfolio itself demonstrates full-stack development principles with React frontend, 
                  responsive design, and modern development practices.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <h4 className="font-semibold mb-2">Frontend Features</h4>
                  <ul className="text-sm text-muted-foreground text-left space-y-1">
                    <li>• Responsive React components</li>
                    <li>• State management with hooks</li>
                    <li>• Form validation</li>
                    <li>• Real-time UI updates</li>
                  </ul>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <h4 className="font-semibold mb-2">Backend Features</h4>
                  <ul className="text-sm text-muted-foreground text-left space-y-1">
                    <li>• RESTful API endpoints</li>
                    <li>• JWT authentication</li>
                    <li>• Data validation</li>
                    <li>• Error handling</li>
                  </ul>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <h4 className="font-semibold mb-2">Database Design</h4>
                  <ul className="text-sm text-muted-foreground text-left space-y-1">
                    <li>• User management</li>
                    <li>• Task relationships</li>
                    <li>• Index optimization</li>
                    <li>• Data consistency</li>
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