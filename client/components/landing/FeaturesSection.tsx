import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Target, 
  Shield, 
  Users, 
  BarChart3, 
  Plug, 
  Sparkles,
  Globe,
  Clock,
  Code2,
  Database,
  Bot
} from "lucide-react";

export default function FeaturesSection() {
  const mainFeatures = [
    {
      icon: Zap,
      title: "Instant Generation",
      description: "From idea to working workflow in under 30 seconds",
      badge: "Lightning Fast"
    },
    {
      icon: Target,
      title: "Multi-Platform",
      description: "Deploy to n8n, Zapier, Make, and Power Automate",
      badge: "Universal"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 compliant with end-to-end encryption",
      badge: "Bank-Grade"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Share workflows and collaborate in real-time",
      badge: "Team-Ready"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Track performance and optimize workflows",
      badge: "Data-Driven"
    },
    {
      icon: Plug,
      title: "API Access",
      description: "Integrate FlowForge into your development pipeline",
      badge: "Developer-First"
    }
  ];

  const technicalFeatures = [
    {
      icon: Sparkles,
      title: "AI-Powered Generation",
      description: "Advanced GPT-4 models understand context and generate optimized workflows"
    },
    {
      icon: Globe,
      title: "Global Infrastructure",
      description: "99.99% uptime with worldwide CDN and auto-scaling capabilities"
    },
    {
      icon: Clock,
      title: "Real-time Processing",
      description: "Instant workflow generation with live preview and syntax highlighting"
    },
    {
      icon: Code2,
      title: "Production-Ready Code",
      description: "Generated workflows include error handling, best practices, and documentation"
    },
    {
      icon: Database,
      title: "Smart Caching",
      description: "Intelligent caching system for faster generation of similar workflows"
    },
    {
      icon: Bot,
      title: "Continuous Learning",
      description: "AI models continuously improve based on successful workflow patterns"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Main heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything you need to scale automation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From instant workflow generation to enterprise-grade security, 
            FlowForge AI provides all the tools your team needs to automate at scale.
          </p>
        </div>

        {/* Main features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <Card key={index} className="relative group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-b from-card to-card/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Technical features */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Built for developers, by developers
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powered by cutting-edge AI technology and enterprise-grade infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalFeatures.map((feature, index) => (
              <Card key={index} className="group hover:shadow-md transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-accent rounded-lg group-hover:bg-primary/10 transition-colors">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Platform support showcase */}
        <div className="bg-gradient-to-r from-muted/50 to-accent/30 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Works with all major automation platforms
            </h3>
            <p className="text-lg text-muted-foreground">
              Generate workflows for any platform with platform-specific optimizations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "n8n", description: "Open-source workflows" },
              { name: "Zapier", description: "Popular automation" },
              { name: "Make", description: "Visual workflows" },
              { name: "Power Automate", description: "Microsoft ecosystem" }
            ].map((platform, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-card rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-all duration-200">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-primary text-sm">{platform.name[0]}</span>
                  </div>
                </div>
                <h4 className="font-semibold mb-1">{platform.name}</h4>
                <p className="text-xs text-muted-foreground">{platform.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
