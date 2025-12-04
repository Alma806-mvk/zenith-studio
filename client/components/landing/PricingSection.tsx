import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, ArrowRight, Zap, Crown, Building } from "lucide-react";
import { PricingTier } from "@shared/api";
import AuthModal from "@/components/auth/AuthModal";

export default function PricingSection() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const pricingTiers: PricingTier[] = [
    {
      name: "Developer",
      price: 0,
      period: "month",
      features: [
        "3 workflows/month on your main platform",
        "10 workflows/month on other platforms", 
        "All platforms supported",
        "Community support",
        "Basic templates",
        "Standard generation speed"
      ],
      cta: "Start for free"
    },
    {
      name: "Pro",
      price: 19,
      period: "month",
      features: [
        "Unlimited workflows on ALL platforms",
        "Priority support & faster generation",
        "Advanced workflow templates",
        "Team collaboration features",
        "Export to multiple formats",
        "Version history & rollback",
        "Custom workflow libraries",
        "API access with higher limits"
      ],
      popular: true,
      cta: "Start free trial"
    },
    {
      name: "Enterprise", 
      price: 149,
      period: "month",
      features: [
        "Everything in Pro",
        "SSO integration (SAML, OAuth)",
        "Advanced audit logs & compliance",
        "Custom integrations & templates",
        "Dedicated customer success manager",
        "99.99% uptime SLA",
        "On-premise deployment options",
        "White-label solutions",
        "Priority feature requests"
      ],
      cta: "Contact sales"
    }
  ];

  const PricingCard = ({ tier, index }: { tier: PricingTier; index: number }) => {
    const isPopular = tier.popular;
    const isFree = tier.price === 0;
    const isEnterprise = tier.name === "Enterprise";

    return (
      <Card className={`relative ${isPopular ? 'border-primary shadow-lg scale-105' : ''} ${isFree ? 'border-muted' : ''}`}>
        {isPopular && (
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-primary text-primary-foreground px-4 py-1">
              <Star className="w-3 h-3 mr-1" />
              Most Popular
            </Badge>
          </div>
        )}

        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            {isFree && <Zap className="w-8 h-8 text-blue-500" />}
            {isPopular && <Crown className="w-8 h-8 text-primary" />}
            {isEnterprise && <Building className="w-8 h-8 text-orange-500" />}
          </div>
          
          <CardTitle className="text-2xl">{tier.name}</CardTitle>
          
          <div className="py-4">
            <div className="flex items-baseline justify-center">
              <span className="text-4xl font-bold">
                {tier.price === 0 ? 'Free' : `$${tier.price}`}
              </span>
              {tier.price > 0 && (
                <span className="text-muted-foreground ml-1">/{tier.period}</span>
              )}
            </div>
            
            {isPopular && (
              <div className="text-sm text-muted-foreground mt-2">
                Save $228/year vs monthly
              </div>
            )}
          </div>

          <CardDescription className="text-base">
            {isFree && "Perfect for trying FlowForge AI"}
            {isPopular && "Best value for growing teams"}
            {isEnterprise && "Enterprise-grade features & support"}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="space-y-4 mb-6">
            {tier.features.map((feature, featureIndex) => (
              <div key={featureIndex} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>

          <Button
            className={`w-full ${isPopular ? 'bg-primary hover:bg-primary/90' : ''}`}
            variant={isPopular ? 'default' : isFree ? 'outline' : 'default'}
            size="lg"
            onClick={() => !isEnterprise && setShowAuthModal(true)}
          >
            {tier.cta}
            {!isEnterprise && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>

          {isPopular && (
            <div className="text-center mt-4">
              <p className="text-sm text-muted-foreground">
                🔥 Limited time: 50% off first 3 months
              </p>
            </div>
          )}

          {isFree && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <p className="text-xs text-blue-800 dark:text-blue-200 text-center">
                💡 <strong>Smart Tip:</strong> Try different platforms with your free credits to find your favorite!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Simple pricing that scales with you
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start free and upgrade when you're ready. No hidden fees, no long-term contracts.
            Cancel anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>

        {/* Value proposition */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold mb-4">Why FlowForge AI delivers incredible value</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">$2,400+</div>
              <div className="text-sm text-muted-foreground">Monthly value at $120/hour</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">20+ hours</div>
              <div className="text-sm text-muted-foreground">Saved per month vs manual</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">12,600%</div>
              <div className="text-sm text-muted-foreground">ROI for Pro plan users</div>
            </div>
          </div>
        </div>

        {/* Guarantees */}
        <div className="bg-card rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-6">Risk-free guarantee</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>No setup or cancellation fees</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Cancel anytime, keep generated workflows</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ teaser */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Questions about pricing? Check our{" "}
            <a href="#faq" className="text-primary hover:underline">
              frequently asked questions
            </a>{" "}
            or{" "}
            <a href="#contact" className="text-primary hover:underline">
              contact our team
            </a>
          </p>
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
