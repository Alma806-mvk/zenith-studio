import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Crown, Calendar, CreditCard, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import UpgradeModal from "./UpgradeModal";

interface Subscription {
  id: string;
  status: string;
  current_period_end: number;
  cancel_at_period_end: boolean;
  plan: {
    id: string;
    amount: number;
    currency: string;
    interval: string;
  };
}

export default function SubscriptionManager() {
  const { currentUser } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    if (currentUser) {
      fetchSubscription();
    }
  }, [currentUser]);

  const fetchSubscription = async () => {
    if (!currentUser) return;

    try {
      const response = await fetch(`/api/payments/subscription?userId=${currentUser.id}`);
      const data = await response.json();

      if (response.ok) {
        setSubscription(data.subscription);
      } else {
        setError(data.error || 'Failed to fetch subscription');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!subscription || !window.confirm('Are you sure you want to cancel your subscription?')) {
      return;
    }

    setActionLoading(true);
    setError("");

    try {
      const response = await fetch('/api/payments/cancel-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subscriptionId: subscription.id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubscription({
          ...subscription,
          status: 'canceled',
          cancel_at_period_end: true,
        });
        alert('Subscription canceled successfully. You can continue using Pro features until the end of your billing period.');
      } else {
        setError(data.error || 'Failed to cancel subscription');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getPlanName = (planId: string) => {
    if (planId.includes('pro')) return 'Pro';
    if (planId.includes('enterprise')) return 'Enterprise';
    return 'Unknown';
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Loading subscription...</p>
        </CardContent>
      </Card>
    );
  }

  if (!subscription) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Subscription
          </CardTitle>
          <CardDescription>
            You're currently on the free plan
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="text-center py-6">
            <Crown className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No active subscription</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Upgrade to Pro or Enterprise for unlimited workflows and advanced features.
            </p>
            
            <Button onClick={() => setShowUpgradeModal(true)}>
              <Crown className="w-4 h-4 mr-2" />
              Upgrade Now
            </Button>
          </div>
        </CardContent>

        <UpgradeModal 
          isOpen={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
        />
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5" />
          Subscription Management
        </CardTitle>
        <CardDescription>
          Manage your FlowForge AI subscription
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Current plan */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold flex items-center gap-2">
                {getPlanName(subscription.plan.id)} Plan
                <Badge variant={subscription.status === 'active' ? 'default' : 'secondary'}>
                  {subscription.status}
                </Badge>
              </h3>
              <p className="text-sm text-muted-foreground">
                ${subscription.plan.amount / 100} / {subscription.plan.interval}
              </p>
            </div>
            
            <div className="text-right">
              <Crown className="w-8 h-8 text-primary" />
            </div>
          </div>

          <Separator />

          {/* Billing info */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Next billing date:</span>
              <span className="text-sm">{formatDate(subscription.current_period_end)}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Status:</span>
              <div className="flex items-center gap-2">
                {subscription.status === 'active' ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                )}
                <span className="text-sm capitalize">{subscription.status}</span>
              </div>
            </div>

            {subscription.cancel_at_period_end && (
              <Alert>
                <Calendar className="h-4 w-4" />
                <AlertDescription>
                  Your subscription will be canceled on {formatDate(subscription.current_period_end)}. 
                  You can continue using Pro features until then.
                </AlertDescription>
              </Alert>
            )}
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-3">
            {subscription.status === 'active' && !subscription.cancel_at_period_end && (
              <>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setShowUpgradeModal(true)}
                >
                  Change Plan
                </Button>
                
                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={handleCancelSubscription}
                  disabled={actionLoading}
                >
                  {actionLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Canceling...
                    </>
                  ) : (
                    'Cancel Subscription'
                  )}
                </Button>
              </>
            )}

            {subscription.cancel_at_period_end && (
              <Button 
                className="w-full"
                onClick={() => setShowUpgradeModal(true)}
              >
                Reactivate Subscription
              </Button>
            )}
          </div>
        </div>

        {/* Plan benefits reminder */}
        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-medium mb-2">Your {getPlanName(subscription.plan.id)} benefits:</h4>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Unlimited workflows on all platforms</li>
            <li>• Priority support & faster generation</li>
            <li>• Advanced workflow templates</li>
            <li>• Team collaboration features</li>
            {getPlanName(subscription.plan.id) === 'Enterprise' && (
              <>
                <li>• SSO integration</li>
                <li>• Dedicated customer success manager</li>
                <li>• 99.99% uptime SLA</li>
              </>
            )}
          </ul>
        </div>
      </CardContent>

      <UpgradeModal 
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </Card>
  );
}
