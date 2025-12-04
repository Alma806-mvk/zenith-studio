import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Shield, 
  Users, 
  HeadphonesIcon, 
  Server, 
  Lock, 
  BarChart3,
  Building,
  Calendar,
  Star,
  ArrowRight,
  CheckCircle,
  Loader2,
  Phone,
  Mail
} from "lucide-react";
import Header from "@/components/layout/Header";
import { EnterpriseLeadForm } from "@shared/api";

export default function Enterprise() {
  const [formData, setFormData] = useState<EnterpriseLeadForm>({
    company: '',
    email: '',
    role: '',
    companySize: '50-200',
    useCase: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const enterpriseFeatures = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 Type II, HIPAA, GDPR compliance with end-to-end encryption",
      details: ["Data encryption at rest and in transit", "Regular security audits", "Compliance reporting"]
    },
    {
      icon: Users,
      title: "Team Management",
      description: "Advanced user roles, SSO integration, and centralized administration",
      details: ["SAML/OAuth/Active Directory", "Role-based access control", "Team analytics"]
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Support",
      description: "24/7 priority support with dedicated customer success manager",
      details: ["Direct phone and email support", "Custom SLA agreements", "Priority bug fixes"]
    },
    {
      icon: Server,
      title: "Custom Deployment",
      description: "On-premise, private cloud, or hybrid deployment options",
      details: ["On-premise installation", "Private cloud deployment", "Hybrid configurations"]
    },
    {
      icon: Lock,
      title: "Advanced Security",
      description: "Custom security configurations and audit trails",
      details: ["Custom security policies", "Detailed audit logs", "IP allowlisting"]
    },
    {
      icon: BarChart3,
      title: "Enterprise Analytics",
      description: "Advanced reporting and business intelligence dashboards",
      details: ["Custom reporting", "Usage analytics", "Performance metrics"]
    }
  ];

  const testimonials = [
    {
      company: "GlobalTech Corp",
      logo: "GT",
      quote: "FlowForge AI Enterprise reduced our automation development time by 95%. ROI was immediate.",
      author: "Sarah Johnson",
      role: "CTO",
      employees: "15,000+",
      industry: "Technology"
    },
    {
      company: "Financial Dynamics",
      logo: "FD",
      quote: "The enterprise security features and compliance made FlowForge the obvious choice for our regulated environment.",
      author: "Michael Chen",
      role: "Chief Information Officer",
      employees: "8,500+",
      industry: "Financial Services"
    },
    {
      company: "MedTech Solutions",
      logo: "MS",
      quote: "We saved $2M in development costs in our first year. The dedicated support team is exceptional.",
      author: "Dr. Jennifer Park",
      role: "VP of Technology",
      employees: "5,000+",
      industry: "Healthcare"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Mock API call for demo
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Enterprise demo request:', formData);
      setSubmitted(true);
    } catch (err: any) {
      setError('Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof EnterpriseLeadForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/20 to-primary/10 py-20">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                <Building className="w-4 h-4 mr-2" />
                Enterprise Solutions
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Scale automation across your{" "}
                <span className="text-primary">entire organization</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto">
                Enterprise-grade workflow automation with advanced security, compliance, 
                and dedicated support for teams of 50+ developers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" className="text-lg px-8 py-6 h-auto">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Enterprise Demo
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto">
                  <Phone className="mr-2 h-5 w-5" />
                  Talk to Sales
                </Button>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Enterprise customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99.99%</div>
                <div className="text-sm text-muted-foreground">Uptime SLA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">SOC 2</div>
                <div className="text-sm text-muted-foreground">Type II Certified</div>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Features */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Built for enterprise scale and security
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Everything your enterprise needs to deploy, manage, and scale 
                workflow automation across your organization.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {enterpriseFeatures.map((feature, index) => (
                <Card key={index} className="border-0 bg-gradient-to-b from-card to-card/50">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <feature.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                        <CardDescription className="text-sm leading-relaxed mb-4">
                          {feature.description}
                        </CardDescription>
                        <ul className="space-y-1">
                          {feature.details.map((detail, i) => (
                            <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                              <CheckCircle className="w-3 h-3 text-green-500" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Request Form */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Form */}
              <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-primary" />
                    Get a Personalized Demo
                  </CardTitle>
                  <CardDescription>
                    See how FlowForge AI Enterprise can transform your organization's automation workflow.
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {submitted ? (
                    <div className="text-center py-8">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Demo Request Submitted!</h3>
                      <p className="text-muted-foreground mb-4">
                        Our enterprise team will contact you within 24 hours to schedule your personalized demo.
                      </p>
                      <Button variant="outline" onClick={() => setSubmitted(false)}>
                        Submit Another Request
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="company">Company name *</Label>
                          <Input 
                            id="company" 
                            value={formData.company}
                            onChange={(e) => handleInputChange('company', e.target.value)}
                            placeholder="Your company" 
                            required 
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Work email *</Label>
                          <Input 
                            id="email" 
                            type="email" 
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="you@company.com" 
                            required 
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="role">Your role *</Label>
                          <Input 
                            id="role" 
                            value={formData.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                            placeholder="e.g. CTO, Engineering Manager" 
                            required 
                          />
                        </div>
                        <div>
                          <Label htmlFor="company-size">Company size *</Label>
                          <Select value={formData.companySize} onValueChange={(value: any) => handleInputChange('companySize', value)} required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="50-200">50-200 employees</SelectItem>
                              <SelectItem value="200-1000">200-1000 employees</SelectItem>
                              <SelectItem value="1000+">1000+ employees</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="use-case">Tell us about your automation needs</Label>
                        <Textarea 
                          id="use-case" 
                          value={formData.useCase}
                          onChange={(e) => handleInputChange('useCase', e.target.value)}
                          placeholder="Describe your current workflow challenges and automation goals..."
                          rows={3}
                        />
                      </div>

                      {error && (
                        <Alert variant="destructive">
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}

                      <Button type="submit" size="lg" className="w-full" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Schedule Demo Call
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </>
                        )}
                      </Button>

                      <p className="text-sm text-muted-foreground text-center">
                        🔒 Your information is secure and will only be used to contact you about FlowForge AI.
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Benefits and testimonials */}
              <div className="space-y-8">
                {/* Key benefits */}
                <div>
                  <h3 className="text-2xl font-bold mb-6">Why enterprises choose FlowForge AI</h3>
                  <div className="space-y-4">
                    {[
                      "Deploy in 30 days vs 6+ months for custom solutions",
                      "95% reduction in workflow development time",
                      "Enterprise-grade security and compliance built-in",
                      "Dedicated customer success manager",
                      "$2M+ average savings in first year"
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Star className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer testimonials */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">What our enterprise customers say</h4>
                  <div className="space-y-4">
                    {testimonials.map((testimonial, index) => (
                      <Card key={index} className="border-l-4 border-l-primary">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-sm font-bold text-primary">
                                {testimonial.logo}
                              </span>
                            </div>
                            <div>
                              <div className="font-semibold">{testimonial.company}</div>
                              <div className="text-xs text-muted-foreground">
                                {testimonial.employees} • {testimonial.industry}
                              </div>
                            </div>
                          </div>
                          <blockquote className="text-sm italic mb-3">
                            "{testimonial.quote}"
                          </blockquote>
                          <div className="text-xs text-muted-foreground">
                            — {testimonial.author}, {testimonial.role}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Contact info */}
                <Card className="bg-muted/50">
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <Mail className="w-5 h-5 text-primary" />
                      Need to talk to someone right away?
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p><strong>Sales:</strong> sales@flowforge.ai</p>
                      <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                      <p><strong>Hours:</strong> Monday-Friday, 9 AM - 6 PM PST</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
