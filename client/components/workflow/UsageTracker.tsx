import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Crown, Target, Zap, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import UpgradeModal from "@/components/payments/UpgradeModal";

export default function UsageTracker() {
  const { currentUser } = useAuth();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeModalTrigger, setUpgradeModalTrigger] = useState<'usage_limit' | 'general' | 'trial'>('general');

  if (!currentUser?.usageData) {
    return null;
  }

  const platforms = [
    { id: 'n8n', name: 'n8n', color: 'from-pink-500 to-rose-500' },
    { id: 'zapier', name: 'Zapier', color: 'from-orange-500 to-red-500' },
    { id: 'make', name: 'Make', color: 'from-purple-500 to-indigo-500' },
    { id: 'power_automate', name: 'Power Automate', color: 'from-blue-500 to-cyan-500' }
  ];

  const totalUsed = Object.values(currentUser.usageData).reduce((sum, usage) => sum + usage.used, 0);
  const primaryPlatformUsage = currentUser.usageData[currentUser.primaryPlatform];
  const shouldShowUpgrade = primaryPlatformUsage && primaryPlatformUsage.used >= primaryPlatformUsage.limit * 0.8;

  return (
    <div className="space-y-6">
      {/* Usage overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            This Month's Usage
          </CardTitle>
          <CardDescription>
            Track your workflow generation across all platforms
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {platforms.map((platform) => {
            const usage = currentUser.usageData[platform.id as keyof typeof currentUser.usageData];
            if (!usage) return null;

            const percentage = (usage.used / usage.limit) * 100;
            const isPrimary = platform.id === currentUser.primaryPlatform;

            return (
              <div key={platform.id}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center`}>
                      <span className="font-bold text-white text-sm">
                        {platform.name[0]}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{platform.name}</span>
                        {isPrimary && (
                          <Badge variant="default" className="text-xs">
                            <Target className="w-3 h-3 mr-1" />
                            Primary
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {usage.used} of {usage.limit} workflows used
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold">
                      {usage.limit - usage.used}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      remaining
                    </div>
                  </div>
                </div>
                
                <Progress 
                  value={percentage} 
                  className="h-2"
                  indicatorClassName={percentage >= 80 ? 'bg-red-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-green-500'}
                />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Upgrade prompt - shown when primary platform usage is high */}
      {shouldShowUpgrade && (
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Crown className="w-6 h-6 text-primary" />
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold mb-2">
                  🔥 You're almost out of {currentUser.primaryPlatform} workflows!
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Upgrade to Pro for unlimited workflows on your main platform plus advanced features.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      setUpgradeModalTrigger('usage_limit');
                      setShowUpgradeModal(true);
                    }}
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro - $19/month
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setUpgradeModalTrigger('general');
                      setShowUpgradeModal(true);
                    }}
                  >
                    See all Pro features
                  </Button>
                </div>
                
                <p className="text-xs text-muted-foreground mt-2">
                  💡 Save 20+ hours/month vs building manually • 14-day money-back guarantee
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* General upgrade prompt for free users */}
      {!shouldShowUpgrade && currentUser.plan === 'free' && totalUsed > 5 && (
        <Card className="border-dashed border-2 border-primary/30">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Unlock unlimited workflows</h4>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4">
              You're getting great value from FlowForge AI! Upgrade to Pro for unlimited workflows on all platforms.
            </p>
            
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div>
                <div className="font-semibold text-primary">∞</div>
                <div className="text-muted-foreground">Unlimited workflows</div>
              </div>
              <div>
                <div className="font-semibold text-primary">⚡</div>
                <div className="text-muted-foreground">Priority generation</div>
              </div>
            </div>
            
            <Button
              size="sm"
              className="w-full"
              onClick={() => {
                setUpgradeModalTrigger('trial');
                setShowUpgradeModal(true);
              }}
            >
              Start 14-day free trial
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Usage insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Usage Insights</CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{totalUsed}</div>
              <div className="text-sm text-muted-foreground">Workflows generated</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500">
                {Math.round(totalUsed * 1.2)}h
              </div>
              <div className="text-sm text-muted-foreground">Time saved</div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-muted/50 rounded-lg">
            <p className="text-sm text-center text-muted-foreground">
              🌟 <strong>Pro tip:</strong> Try different platforms! You have more free workflows on platforms other than {currentUser.primaryPlatform}.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        trigger={upgradeModalTrigger}
      />
    </div>
  );
}
