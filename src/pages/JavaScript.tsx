import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Zap, 
  Code2, 
  Database, 
  Globe,
  ExternalLink,
  Copy,
  Play,
  Settings
} from "lucide-react";

const jsFeatures = [
  {
    title: "Modern ES6+ JavaScript",
    description: "Arrow functions, destructuring, modules, async/await, and latest features",
    icon: Zap,
    color: "text-yellow-400"
  },
  {
    title: "DOM Manipulation & Events",
    description: "Interactive web applications with event handling and dynamic content",
    icon: Globe,
    color: "text-blue-400"
  },
  {
    title: "Asynchronous Programming",
    description: "Promises, async/await, fetch API, and handling asynchronous operations",
    icon: Database,
    color: "text-green-400"
  },
  {
    title: "Object-Oriented Programming",
    description: "Classes, inheritance, encapsulation, and design patterns",
    icon: Settings,
    color: "text-purple-400"
  }
];

const codeExamples = {
  modern: `// Modern ES6+ JavaScript Features
class TaskManager {
  constructor() {
    this.tasks = [];
    this.filters = {
      status: 'all',
      priority: 'all'
    };
  }

  // Arrow function with destructuring
  addTask = ({ title, description, priority = 'medium', dueDate }) => {
    const task = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      dueDate: new Date(dueDate),
      completed: false,
      createdAt: new Date()
    };
    
    this.tasks = [...this.tasks, task];
    this.renderTasks();
    return task;
  };

  // Template literals and array methods
  filterTasks = (filters = {}) => {
    this.filters = { ...this.filters, ...filters };
    
    return this.tasks.filter(task => {
      const statusMatch = this.filters.status === 'all' || 
                         (this.filters.status === 'completed' && task.completed) ||
                         (this.filters.status === 'pending' && !task.completed);
      
      const priorityMatch = this.filters.priority === 'all' || 
                           task.priority === this.filters.priority;
      
      return statusMatch && priorityMatch;
    });
  };

  // Async method with error handling
  async saveToServer() {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(this.tasks)
      });

      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }

      const result = await response.json();
      console.log('Tasks saved successfully:', result);
      return result;
    } catch (error) {
      console.error('Failed to save tasks:', error);
      throw error;
    }
  }

  // Generator function for task iteration
  *getTasks(filter = 'all') {
    for (const task of this.tasks) {
      if (filter === 'all' || 
          (filter === 'completed' && task.completed) ||
          (filter === 'pending' && !task.completed)) {
        yield task;
      }
    }
  }
}

// Module pattern and event listeners
const taskManager = new TaskManager();

document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  // Event delegation for dynamic elements
  document.addEventListener('click', handleGlobalClicks);
  document.addEventListener('submit', handleFormSubmits);
  
  // Load initial data
  loadTasksFromStorage();
}`,

  dom: `// Advanced DOM Manipulation and Event Handling
class InteractivePortfolio {
  constructor() {
    this.currentSection = 'home';
    this.animationQueue = [];
    this.isAnimating = false;
    
    this.initializeEventListeners();
    this.setupIntersectionObserver();
  }

  initializeEventListeners() {
    // Smooth scrolling navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', this.handleSmoothScroll.bind(this));
    });

    // Dynamic form validation
    document.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', this.validateField.bind(this));
      input.addEventListener('blur', this.validateField.bind(this));
    });

    // Interactive project cards
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseenter', this.animateCardHover.bind(this));
      card.addEventListener('mouseleave', this.resetCardAnimation.bind(this));
    });

    // Keyboard navigation
    document.addEventListener('keydown', this.handleKeyboardNav.bind(this));
  }

  handleSmoothScroll(event) {
    event.preventDefault();
    const targetId = event.target.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Update active navigation state
      this.updateActiveNavItem(targetId);
    }
  }

  validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    const fieldType = field.type;
    
    let isValid = true;
    let errorMessage = '';

    // Validation logic
    switch (fieldType) {
      case 'email':
        isValid = this.validateEmail(value);
        errorMessage = isValid ? '' : 'Please enter a valid email address';
        break;
      case 'tel':
        isValid = this.validatePhone(value);
        errorMessage = isValid ? '' : 'Please enter a valid phone number';
        break;
      default:
        if (field.hasAttribute('required')) {
          isValid = value.length > 0;
          errorMessage = isValid ? '' : 'This field is required';
        }
    }

    // Update UI based on validation
    this.updateFieldValidation(field, isValid, errorMessage);
  }

  updateFieldValidation(field, isValid, message) {
    const fieldContainer = field.closest('.form-group');
    const errorElement = fieldContainer?.querySelector('.error-message');
    
    // Remove existing validation classes
    field.classList.remove('valid', 'invalid');
    
    // Add appropriate class
    field.classList.add(isValid ? 'valid' : 'invalid');
    
    // Update error message
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = message ? 'block' : 'none';
    }
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateOnScroll(entry.target);
        }
      });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  }

  animateOnScroll(element) {
    const animationType = element.dataset.animate;
    
    switch (animationType) {
      case 'fadeInUp':
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        
        requestAnimationFrame(() => {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        });
        break;
        
      case 'slideInLeft':
        element.style.opacity = '0';
        element.style.transform = 'translateX(-50px)';
        element.style.transition = 'all 0.8s ease-out';
        
        requestAnimationFrame(() => {
          element.style.opacity = '1';
          element.style.transform = 'translateX(0)';
        });
        break;
    }
  }
}

// Initialize when DOM is ready
new InteractivePortfolio();`,

  async: `// Asynchronous JavaScript and API Integration
class APIManager {
  constructor(baseURL, options = {}) {
    this.baseURL = baseURL;
    this.defaultOptions = {
      timeout: 10000,
      retries: 3,
      ...options
    };
  }

  // Generic fetch wrapper with error handling
  async request(endpoint, options = {}) {
    const url = \`\${this.baseURL}\${endpoint}\`;
    const config = {
      ...this.defaultOptions,
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...this.defaultOptions.headers,
        ...options.headers
      }
    };

    let lastError;
    
    for (let attempt = 1; attempt <= config.retries; attempt++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout);
        
        const response = await fetch(url, {
          ...config,
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
        }
        
        return await response.json();
      } catch (error) {
        lastError = error;
        
        if (attempt === config.retries) {
          throw error;
        }
        
        // Exponential backoff
        await this.delay(Math.pow(2, attempt) * 1000);
      }
    }
  }

  // Promise-based delay utility
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Parallel API calls with Promise.all
  async fetchPortfolioData() {
    try {
      const [projects, skills, experience, testimonials] = await Promise.all([
        this.request('/api/projects'),
        this.request('/api/skills'),
        this.request('/api/experience'),
        this.request('/api/testimonials')
      ]);

      return {
        projects: projects.data,
        skills: skills.data,
        experience: experience.data,
        testimonials: testimonials.data
      };
    } catch (error) {
      console.error('Failed to fetch portfolio data:', error);
      throw error;
    }
  }

  // Real-time data with WebSocket
  async connectToRealTimeUpdates() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(\`ws://\${this.baseURL}/live-updates\`);
      
      ws.addEventListener('open', () => {
        console.log('WebSocket connection established');
        resolve(ws);
      });

      ws.addEventListener('message', (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handleRealTimeUpdate(data);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      });

      ws.addEventListener('error', (error) => {
        console.error('WebSocket error:', error);
        reject(error);
      });

      ws.addEventListener('close', () => {
        console.log('WebSocket connection closed');
        // Attempt to reconnect after 5 seconds
        setTimeout(() => this.connectToRealTimeUpdates(), 5000);
      });
    });
  }

  // Async generators for paginated data
  async* fetchPaginatedProjects(pageSize = 10) {
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      try {
        const response = await this.request(\`/api/projects?page=\${page}&size=\${pageSize}\`);
        
        if (response.data.length === 0) {
          hasMore = false;
        } else {
          yield response.data;
          page++;
          hasMore = response.data.length === pageSize;
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        hasMore = false;
      }
    }
  }
}

// Usage examples
const apiManager = new APIManager('/api/v1');

// Load portfolio data on page load
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const portfolioData = await apiManager.fetchPortfolioData();
    renderPortfolio(portfolioData);
  } catch (error) {
    showErrorMessage('Failed to load portfolio data');
  }
});`,

  oop: `// Object-Oriented JavaScript with Design Patterns
// Singleton Pattern for App State Management
class AppState {
  constructor() {
    if (AppState.instance) {
      return AppState.instance;
    }
    
    this.state = {
      user: null,
      theme: 'light',
      language: 'en',
      notifications: []
    };
    
    this.observers = [];
    AppState.instance = this;
  }

  // Observer pattern for state changes
  subscribe(observer) {
    this.observers.push(observer);
    return () => {
      this.observers = this.observers.filter(obs => obs !== observer);
    };
  }

  notify(property, newValue, oldValue) {
    this.observers.forEach(observer => {
      observer.update(property, newValue, oldValue);
    });
  }

  setState(newState) {
    const oldState = { ...this.state };
    this.state = { ...this.state, ...newState };
    
    Object.keys(newState).forEach(key => {
      if (oldState[key] !== this.state[key]) {
        this.notify(key, this.state[key], oldState[key]);
      }
    });
  }

  getState() {
    return { ...this.state };
  }
}

// Factory Pattern for UI Components
class ComponentFactory {
  static components = new Map();

  static register(type, componentClass) {
    this.components.set(type, componentClass);
  }

  static create(type, props = {}) {
    const ComponentClass = this.components.get(type);
    if (!ComponentClass) {
      throw new Error(\`Component type "\${type}" not found\`);
    }
    return new ComponentClass(props);
  }
}

// Abstract Component Base Class
class Component {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
    this.children = [];
    this.state = {};
  }

  // Template method pattern
  render() {
    this.beforeRender();
    this.element = this.createElement();
    this.afterRender();
    return this.element;
  }

  beforeRender() {
    // Hook for subclasses
  }

  afterRender() {
    // Hook for subclasses
    this.attachEventListeners();
  }

  createElement() {
    throw new Error('createElement must be implemented by subclass');
  }

  attachEventListeners() {
    // Override in subclasses
  }

  update(newProps = {}) {
    this.props = { ...this.props, ...newProps };
    this.rerender();
  }

  rerender() {
    if (this.element && this.element.parentNode) {
      const newElement = this.createElement();
      this.element.parentNode.replaceChild(newElement, this.element);
      this.element = newElement;
      this.afterRender();
    }
  }

  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.children.forEach(child => child.destroy());
    this.children = [];
  }
}

// Concrete Component Classes
class Card extends Component {
  createElement() {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = \`
      <div class="card-header">
        <h3>\${this.props.title || 'Card Title'}</h3>
      </div>
      <div class="card-body">
        <p>\${this.props.content || 'Card content'}</p>
      </div>
      <div class="card-footer">
        <button class="btn-primary">Learn More</button>
      </div>
    \`;
    return card;
  }

  attachEventListeners() {
    const button = this.element.querySelector('.btn-primary');
    button.addEventListener('click', (event) => {
      if (this.props.onClick) {
        this.props.onClick(event, this.props);
      }
    });
  }
}

class Modal extends Component {
  constructor(props) {
    super(props);
    this.isVisible = false;
  }

  createElement() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'none';
    modal.innerHTML = \`
      <div class="modal-backdrop"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>\${this.props.title || 'Modal'}</h2>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          \${this.props.content || ''}
        </div>
      </div>
    \`;
    return modal;
  }

  attachEventListeners() {
    const closeBtn = this.element.querySelector('.modal-close');
    const backdrop = this.element.querySelector('.modal-backdrop');
    
    closeBtn.addEventListener('click', () => this.hide());
    backdrop.addEventListener('click', () => this.hide());
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isVisible) {
        this.hide();
      }
    });
  }

  show() {
    this.isVisible = true;
    this.element.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  hide() {
    this.isVisible = false;
    this.element.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Register components
ComponentFactory.register('card', Card);
ComponentFactory.register('modal', Modal);

// Usage
const appState = new AppState();
const card = ComponentFactory.create('card', {
  title: 'JavaScript Skills',
  content: 'Modern ES6+ development with OOP patterns',
  onClick: (event, props) => {
    console.log('Card clicked:', props.title);
  }
});

document.body.appendChild(card.render());`
};

export default function JavaScript() {
  return (
    <div className="portfolio-section py-20">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-yellow-500/10 text-yellow-400 border-yellow-400/20">
            <Zap className="w-4 h-4 mr-2" />
            JavaScript Development
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Modern <span className="gradient-text">JavaScript</span> Expertise
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advanced JavaScript development with ES6+ features, asynchronous programming, 
            DOM manipulation, and object-oriented design patterns for interactive web applications.
          </p>
        </div>

        {/* Key Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">JavaScript Specializations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {jsFeatures.map((feature, index) => (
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

        {/* JavaScript Ecosystem */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">JavaScript Ecosystem</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { name: "React", category: "Framework", color: "bg-blue-500/10 text-blue-400" },
              { name: "Node.js", category: "Runtime", color: "bg-green-500/10 text-green-400" },
              { name: "Express", category: "Backend", color: "bg-gray-500/10 text-gray-400" },
              { name: "MongoDB", category: "Database", color: "bg-green-600/10 text-green-600" },
              { name: "Webpack", category: "Bundler", color: "bg-blue-600/10 text-blue-600" },
              { name: "Jest", category: "Testing", color: "bg-red-500/10 text-red-400" },
              { name: "TypeScript", category: "Language", color: "bg-blue-700/10 text-blue-700" },
              { name: "npm", category: "Package", color: "bg-red-600/10 text-red-600" }
            ].map((tech) => (
              <Card key={tech.name} className="portfolio-card text-center p-4">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-lg flex items-center justify-center ${tech.color}`}>
                  <Code2 className="w-6 h-6" />
                </div>
                <h4 className="font-semibold">{tech.name}</h4>
                <p className="text-xs text-muted-foreground">{tech.category}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Code Examples */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">JavaScript Code Examples</h2>
          <Card className="portfolio-card max-w-6xl mx-auto">
            <Tabs defaultValue="modern" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="modern">ES6+ Features</TabsTrigger>
                <TabsTrigger value="dom">DOM & Events</TabsTrigger>
                <TabsTrigger value="async">Async/Await</TabsTrigger>
                <TabsTrigger value="oop">OOP Patterns</TabsTrigger>
              </TabsList>

              <TabsContent value="modern" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Modern JavaScript & ES6+ Features</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.modern}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Advanced ES6+ features including classes, arrow functions, destructuring, 
                    template literals, and modern JavaScript patterns for clean, maintainable code.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="dom" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">DOM Manipulation & Event Handling</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.dom}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Interactive web applications with advanced DOM manipulation, event delegation, 
                    form validation, and modern APIs like Intersection Observer.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="async" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Asynchronous Programming & APIs</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.async}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Professional API handling with error management, retry logic, WebSocket connections, 
                    and async generators for complex asynchronous workflows.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="oop" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Object-Oriented Programming & Design Patterns</h3>
                  </div>
                  <div className="code-block overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
                      {codeExamples.oop}
                    </pre>
                  </div>
                  <p className="text-muted-foreground">
                    Advanced OOP concepts with design patterns including Singleton, Factory, Observer, 
                    and Template Method patterns for scalable application architecture.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </section>

        {/* Interactive Demo */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Interactive JavaScript Demo</h2>
          <Card className="portfolio-card max-w-4xl mx-auto">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-center">Dynamic Task Manager</h3>
              <p className="text-center text-muted-foreground">
                A live demonstration of JavaScript concepts including DOM manipulation, 
                event handling, local storage, and modern ES6+ features.
              </p>
              
              {/* Mock Interactive Demo */}
              <div className="bg-secondary/20 p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Task List Demo</h4>
                  <Button variant="outline" size="sm">Add Task</Button>
                </div>
                
                <div className="space-y-2">
                  {[
                    { title: "Complete portfolio website", status: "completed", priority: "high" },
                    { title: "Study JavaScript design patterns", status: "pending", priority: "medium" },
                    { title: "Build React components", status: "pending", priority: "high" }
                  ].map((task, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded">
                      <div className="flex items-center space-x-3">
                        <input 
                          type="checkbox" 
                          checked={task.status === 'completed'}
                          className="rounded border-border"
                        />
                        <span className={task.status === 'completed' ? 'line-through text-muted-foreground' : ''}>
                          {task.title}
                        </span>
                        <Badge variant="outline" className={
                          task.priority === 'high' ? 'border-red-400 text-red-400' :
                          task.priority === 'medium' ? 'border-yellow-400 text-yellow-400' :
                          'border-green-400 text-green-400'
                        }>
                          {task.priority}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm">×</Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <p className="text-muted-foreground">
                  This interactive portfolio demonstrates all these JavaScript concepts 
                  working together in a real application environment.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* JavaScript Concepts */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">Core JavaScript Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Closures & Scope",
                description: "Understanding lexical scope, closures, and the JavaScript execution context",
                icon: "🔒"
              },
              {
                title: "Prototypes & Inheritance", 
                description: "Prototype chain, prototypal inheritance, and modern class syntax",
                icon: "🧬"
              },
              {
                title: "Event Loop",
                description: "Asynchronous JavaScript execution, call stack, and event loop mechanics",
                icon: "⚡"
              },
              {
                title: "Module Systems",
                description: "ES6 modules, CommonJS, and modern bundling with Webpack/Vite",
                icon: "📦"
              },
              {
                title: "Error Handling",
                description: "Try/catch blocks, custom errors, and debugging techniques",
                icon: "🛠️"
              },
              {
                title: "Performance",
                description: "Memory management, optimization techniques, and profiling tools",
                icon: "🚀"
              }
            ].map((concept, index) => (
              <Card key={index} className="portfolio-card text-center">
                <div className="text-4xl mb-4">{concept.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{concept.title}</h3>
                <p className="text-muted-foreground text-sm">{concept.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}