import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
  ArrowRight
} from "lucide-react";

export default function EnterpriseSection() {
  const enterpriseFeatures = [
    {
      icon: Shield,
      title: "Single Sign-On",
      description: "SAML, OAuth, Active Directory integration with enterprise identity providers"
    },
    {
      icon: Lock,
      title: "Advanced Security",
      description: "SOC 2, HIPAA, GDPR compliant with end-to-end encryption and audit trails"
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Support",
      description: "24/7 priority support with dedicated customer success manager"
    },
    {
      icon: Server,
      title: "Custom Deployment",
      description: "On-premise, private cloud, or hybrid deployment options"
    },
    {
      icon: Users,
      title: "Team Management",
      description: "Advanced user roles, permissions, and centralized team administration"
    },
    {
      icon: BarChart3,
      title: "Enterprise Analytics",
      description: "Advanced reporting, usage analytics, and business intelligence dashboards"
    }
  ];

  const testimonials = [
    {
      company: "TechCorp Inc.",
      logo: "TC",
      quote: "FlowForge AI reduced our automation development time by 90%. Our team now focuses on strategy instead of implementation.",
      author: "Sarah Chen",
      role: "CTO",
      employees: "5,000+"
    },
    {
      company: "Global Dynamics",
      logo: "GD", 
      quote: "The enterprise security features and dedicated support made FlowForge an easy choice for our organization.",
      author: "Michael Rodriguez",
      role: "VP of Engineering",
      employees: "12,000+"
    },
    {
      company: "Innovation Labs",
      logo: "IL",
      quote: "ROI was immediate. We saved over $200K in development costs in the first quarter alone.",
      author: "Jennifer Park",
      role: "Head of Operations",
      employees: "2,500+"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            <Building className="w-4 h-4 mr-2" />
            Enterprise Solutions
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Trusted by enterprise teams worldwide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Scale workflow automation across your entire organization with enterprise-grade 
            security, compliance, and dedicated support.
          </p>
        </div>

        {/* Enterprise features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {enterpriseFeatures.map((feature, index) => (
            <Card key={index} className="border-0 bg-gradient-to-b from-card to-card/50">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Enterprise demo form and benefits */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Demo request form */}
          <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Calendar className="w-6 h-6 text-primary" />
                Schedule Enterprise Demo
              </CardTitle>
              <CardDescription>
                See how FlowForge AI can transform your organization's automation workflow.
                Get a personalized demo with our enterprise team.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Company name *</Label>
                  <Input id="company" placeholder="Your company" required />
                </div>
                <div>
                  <Label htmlFor="email">Work email *</Label>
                  <Input id="email" type="email" placeholder="you@company.com" required />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="role">Your role *</Label>
                  <Input id="role" placeholder="e.g. CTO, Engineering Manager" required />
                </div>
                <div>
                  <Label htmlFor="company-size">Company size *</Label>
                  <Select required>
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
                  placeholder="Describe your current workflow challenges and automation goals..."
                  rows={3}
                />
              </div>

              <Button size="lg" className="w-full">
                Schedule Demo Call
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                🔒 Your information is secure and will only be used to contact you about FlowForge AI.
              </p>
            </CardContent>
          </Card>

          {/* Benefits and social proof */}
          <div className="space-y-8">
            {/* Key benefits */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Why enterprises choose FlowForge AI</h3>
              <div className="space-y-4">
                {[
                  "Deploy in 30 days vs 6+ months for custom solutions",
                  "90% reduction in workflow development time",
                  "Enterprise-grade security and compliance built-in",
                  "Dedicated success manager and priority support",
                  "Custom integrations and white-label options"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{benefit}</span>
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
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">
                            {testimonial.logo}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{testimonial.company}</div>
                          <div className="text-xs text-muted-foreground">
                            {testimonial.employees} employees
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

            {/* Security certifications */}
            <div className="bg-muted/50 rounded-lg p-6">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Enterprise Security & Compliance
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>• SOC 2 Type II</div>
                <div>• GDPR Compliant</div>
                <div>• HIPAA Ready</div>
                <div>• ISO 27001</div>
                <div>• CCPA Compliant</div>
                <div>• 99.99% Uptime SLA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
