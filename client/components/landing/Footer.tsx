import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Zap, Twitter, Linkedin, Github, Mail } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";

export default function Footer() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const footerSections = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Demo", href: "#demo" },
        { name: "Enterprise", href: "#enterprise" },
        { name: "API Docs", href: "/docs" },
        { name: "Roadmap", href: "/roadmap" }
      ]
    },
    {
      title: "Platforms",
      links: [
        { name: "n8n Integration", href: "/platforms/n8n" },
        { name: "Zapier Integration", href: "/platforms/zapier" },
        { name: "Make Integration", href: "/platforms/make" },
        { name: "Power Automate", href: "/platforms/power-automate" },
        { name: "Custom Platforms", href: "/platforms/custom" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "/docs" },
        { name: "Tutorials", href: "/tutorials" },
        { name: "Blog", href: "/blog" },
        { name: "Community", href: "/community" },
        { name: "Templates", href: "/templates" },
        { name: "Support", href: "/support" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Contact", href: "/contact" },
        { name: "Privacy", href: "/privacy" },
        { name: "Terms", href: "/terms" },
        { name: "Security", href: "/security" }
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, href: "https://twitter.com/flowforgeai", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/flowforge-ai", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/flowforge-ai", label: "GitHub" },
    { icon: Mail, href: "mailto:hello@flowforge.ai", label: "Email" }
  ];

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 max-w-7xl py-16">
        {/* Final CTA */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to 10x your automation workflow?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join 50,000+ developers who've already transformed their automation process
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 py-6 h-auto"
              onClick={() => setShowAuthModal(true)}
            >
              Start building for free
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto">
              Schedule enterprise demo
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            14-day money-back guarantee • No credit card required
          </p>
        </div>

        <Separator className="mb-12" />

        {/* Footer links */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary rounded-lg">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">FlowForge AI</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              The world's leading AI-powered workflow automation generator. 
              Transform ideas into production-ready workflows in seconds.
            </p>
            
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-9 h-9 p-0"
                  asChild
                >
                  <a href={social.href} aria-label={social.label}>
                    <social.icon className="w-4 h-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 FlowForge AI. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span>🌍 Available worldwide</span>
            <span>⚡ 99.99% uptime</span>
            <span>🔒 SOC 2 compliant</span>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode="signup"
      />
    </footer>
  );
}
