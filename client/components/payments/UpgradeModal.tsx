import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Crown, Check, Star, Zap, ArrowRight, X } from "lucide-react";
import { PRICING_PLANS, PlanType } from "@/lib/stripe";
import { useAuth } from "@/contexts/AuthContext";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: PlanType;
  trigger?: 'usage_limit' | 'general' | 'trial';
}

export default function UpgradeModal({ isOpen, onClose, initialPlan = 'pro', trigger = 'general' }: UpgradeModalProps) {
  const { currentUser } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(initialPlan);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpgrade = async () => {
    if (!currentUser) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch('/api/payments/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: PRICING_PLANS[selectedPlan].priceId,
          userId: currentUser.id,
          successUrl: `${window.location.origin}/dashboard?upgrade=success`,
          cancelUrl: `${window.location.origin}/dashboard?upgrade=canceled`,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // In a real implementation, this would redirect to Stripe Checkout
      // For demo purposes, we'll simulate success
      console.log('Mock checkout redirect to:', data.url);
      
      // Simulate successful upgrade
      setTimeout(() => {
        alert('🎉 Upgrade successful! (This is a demo)');
        onClose();
        window.location.reload(); // Refresh to show new subscription status
      }, 2000);

    } catch (err: any) {
      setError(err.message || 'An error occurred during checkout');
    } finally {
      setLoading(false);
    }
  };

  const getModalContent = () => {
    switch (trigger) {
      case 'usage_limit':
        return {
          title: "🔥 You've hit your workflow limit!",
          description: "Upgrade now to continue generating unlimited workflows",
          urgency: "Don't let limits slow down your productivity"
        };
      case 'trial':
        return {
          title: "Start your free trial",
          description: "Experience the full power of FlowForge AI with unlimited workflows",
          urgency: "No credit card required for trial"
        };
      default:
        return {
          title: "Unlock unlimited workflow generation",
          description: "Choose the plan that fits your needs and scale your automation",
          urgency: "Join thousands of developers already using Pro"
        };
    }
  };

  const content = getModalContent();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">{content.title}</DialogTitle>
              <DialogDescription className="text-base mt-2">
                {content.description}
              </DialogDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {content.urgency && (
            <Alert>
              <Star className="h-4 w-4" />
              <AlertDescription>{content.urgency}</AlertDescription>
            </Alert>
          )}

          {/* Plan selection */}
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(PRICING_PLANS).map(([planKey, plan]) => {
              const isSelected = selectedPlan === planKey;
              const isPopular = planKey === 'pro';

              return (
                <Card 
                  key={planKey}
                  className={`cursor-pointer transition-all duration-200 ${
                    isSelected ? 'ring-2 ring-primary shadow-lg' : 'hover:border-primary/50'
                  } ${isPopular ? 'border-primary' : ''}`}
                  onClick={() => setSelectedPlan(planKey as PlanType)}
                >
                  {isPopular && (
                    <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium">
                      <Star className="w-4 h-4 inline mr-1" />
                      Most Popular
                    </div>
                  )}

                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-2">
                      {planKey === 'pro' ? (
                        <Crown className="w-8 h-8 text-primary" />
                      ) : (
                        <Zap className="w-8 h-8 text-orange-500" />
                      )}
                    </div>
                    
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    
                    <div className="py-2">
                      <div className="flex items-baseline justify-center">
                        <span className="text-3xl font-bold">${plan.price}</span>
                        <span className="text-muted-foreground ml-1">/{plan.interval}</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button 
                      variant={isSelected ? "default" : "outline"}
                      className="w-full"
                      onClick={() => setSelectedPlan(planKey as PlanType)}
                    >
                      {isSelected && <Check className="w-4 h-4 mr-2" />}
                      Select {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* ROI Calculator */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 text-center">Your Return on Investment</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">20+ hours</div>
                  <div className="text-sm text-muted-foreground">Saved per month</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">$2,400</div>
                  <div className="text-sm text-muted-foreground">Value at $120/hour</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {Math.round((2400 / PRICING_PLANS[selectedPlan].price) * 100)}%
                  </div>
                  <div className="text-sm text-muted-foreground">ROI monthly</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            <Button 
              onClick={handleUpgrade}
              disabled={loading}
              size="lg"
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Crown className="mr-2 h-4 w-4" />
                  Upgrade to {PRICING_PLANS[selectedPlan].name} - ${PRICING_PLANS[selectedPlan].price}/month
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                🔒 Secure payment powered by Stripe • Cancel anytime
              </p>
              <div className="flex justify-center gap-4 text-xs text-muted-foreground">
                <span>✅ 14-day money-back guarantee</span>
                <span>✅ No setup fees</span>
                <span>✅ Instant access</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
