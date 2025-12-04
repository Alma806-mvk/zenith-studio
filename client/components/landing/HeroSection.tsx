import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Zap, Users, Clock, Shield } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";

export default function HeroSection() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/20 to-primary/10 pt-16 pb-20">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,transparent,black,transparent)] dark:bg-grid-slate-800"></div>
      
      <div className="container relative mx-auto px-4 max-w-7xl">
        {/* Trust indicator badge */}
        <div className="flex justify-center mb-6">
          <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
            <Users className="w-4 h-4 mr-2" />
            Trusted by 50,000+ developers worldwide
          </Badge>
        </div>

        {/* Main headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            The workflow automation platform{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              trusted by developers
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Transform any idea into production workflows in seconds. Generate automation for{" "}
            <span className="font-semibold text-foreground">n8n, Zapier, Make, and Power Automate</span>{" "}
            with AI.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            size="lg"
            className="text-lg px-8 py-6 h-auto group"
            onClick={() => setShowAuthModal(true)}
          >
            Start building for free
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto group">
            <Play className="mr-2 h-5 w-5" />
            Watch 2-minute demo
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="text-center text-sm text-muted-foreground mb-8">
          <p>Trusted by developers at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 mt-4 opacity-60">
            {['Google', 'Microsoft', 'Shopify', 'Stripe', 'GitHub', 'Notion'].map((company) => (
              <div key={company} className="text-lg font-semibold">
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Live metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50,000+</div>
            <div className="text-sm text-muted-foreground">Developers trust FlowForge</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">2M+</div>
            <div className="text-sm text-muted-foreground">Workflows generated</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime guarantee</div>
          </div>
        </div>

        {/* Hero demo preview */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl"></div>
            <div className="relative bg-card border rounded-lg p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="ml-4 text-sm text-muted-foreground">FlowForge AI - Workflow Generator</span>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Describe your workflow:</span>
                </div>
                
                <div className="bg-muted rounded-md p-3 text-sm">
                  <div className="typing-animation">
                    Send Slack notification when new GitHub issue is created with high priority label
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-muted-foreground">Generated in 3.2 seconds</span>
                  <Shield className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-muted-foreground">Production-ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode="signup"
      />
    </section>
  );
}
