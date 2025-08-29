import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Github,
  Linkedin,
  MessageSquare,
  Clock,
  Globe
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Address",
    value: "chhetrijeshika88@gmail.com",
    description: "Best way to reach me for professional inquiries",
    color: "text-blue-400"
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "+977 9811549063",
    description: "Available during business hours",
    color: "text-green-400"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Gaindakot-15, Nawalpur",
    description: "Nepal",
    color: "text-purple-400"
  },
 
];

const socialLinks = [
  { icon: Github, name: "GitHub", url: "https://github.com/jeshikachhetri", color: "hover:text-gray-400" },
  { icon: Linkedin, name: "LinkedIn", url: "https://linkedin.com/in/jeshikachhetri", color: "hover:text-blue-400" },
  { icon: Mail, name: "Email", url: "mailto:chhetrijeshika88@gmail.com", color: "hover:text-green-400" },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
      
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="portfolio-section py-20">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-400/20">
            <MessageSquare className="w-4 h-4 mr-2" />
            Get In Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact <span className="gradient-text">Jeshika</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate or discuss opportunities? I'd love to hear from you. 
            Let's connect and explore how we can work together on exciting projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="portfolio-card">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and I'll respond within 24 hours
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="example@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select value={formData.subject} onValueChange={(value) => setFormData(prev => ({ ...prev, subject: value }))}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="job-opportunity">Job Opportunity</SelectItem>
                      <SelectItem value="project-collaboration">Project Collaboration</SelectItem>
                      <SelectItem value="freelance-work">Freelance Work</SelectItem>
                      <SelectItem value="technical-question">Technical Question</SelectItem>
                      <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project, opportunity, or question..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="bg-background resize-none"
                  />
                  <p className="text-sm text-muted-foreground">
                    Characters: {formData.message.length}/1000
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90" 
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="portfolio-card">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`p-3 bg-secondary rounded-lg ${info.color}`}>
                      <info.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{info.title}</h4>
                      <p className="text-foreground font-medium">{info.value}</p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Social Links */}
            <Card className="portfolio-card">
              <h3 className="text-xl font-bold mb-6">Connect Online</h3>
              <div className="space-y-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors ${link.color}`}
                  >
                    <link.icon className="w-5 h-5" />
                    <span className="font-medium">{link.name}</span>
                  </a>
                ))}
              </div>
            </Card>

            

            {/* Skills Summary */}
            <Card className="portfolio-card">
              <h3 className="text-xl font-bold mb-6">Quick Skills Overview</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Full Stack Development",
                  "React/TypeScript",
                  "Node.js",
                  "HTML5/CSS3",
                  "JavaScript",
                  "Bootstrap",
                  "Responsive Design",
                  "API Development"
                ].map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "What type of projects are you looking for?",
                answer: "I'm interested in full-stack web development projects, particularly those involving React, Node.js, and modern JavaScript frameworks. I'm open to both freelance work and full-time opportunities."
              },
              {
                question: "What's your typical response time?",
                answer: "I aim to respond to all professional inquiries within 24 hours during business days. For urgent matters, you can reach me directly via phone."
              },
              {
                question: "Do you work with international clients?",
                answer: "Absolutely! I'm comfortable working with clients across different time zones and have experience collaborating remotely with international teams."
              },
              {
                question: "What are your availability hours?",
                answer: "I'm generally available Monday through Friday, 9 AM to 6 PM GMT. However, I'm flexible and can adjust my schedule for important project requirements."
              }
            ].map((faq, index) => (
              <Card key={index} className="portfolio-card">
                <h4 className="font-semibold mb-3">{faq.question}</h4>
                <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}