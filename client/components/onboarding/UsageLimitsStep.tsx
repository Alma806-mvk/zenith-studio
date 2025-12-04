import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Crown, Star, ArrowRight, Zap, Target } from "lucide-react";
import { WorkflowPlatform } from "@shared/api";

interface UsageLimitsStepProps {
  selectedPlatform: WorkflowPlatform;
  onComplete: () => void;
}

export default function UsageLimitsStep({ selectedPlatform, onComplete }: UsageLimitsStepProps) {
  // The genius psychological pricing: less on primary, more on others
  const platforms = [
    { id: 'n8n', name: 'n8n', color: 'from-pink-500 to-rose-500' },
    { id: 'zapier', name: 'Zapier', color: 'from-orange-500 to-red-500' },
    { id: 'make', name: 'Make', color: 'from-purple-500 to-indigo-500' },
    { id: 'power_automate', name: 'Power Automate', color: 'from-blue-500 to-cyan-500' }
  ];

  const getLimit = (platformId: string) => {
    return platformId === selectedPlatform ? 3 : 10;
  };

  const isPrimary = (platformId: string) => {
    return platformId === selectedPlatform;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-3">
          Your FlowForge AI account is ready! 🎉
        </h2>
        <p className="text-muted-foreground">
          Here's what you get with your free account. You can upgrade anytime for unlimited access.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-center mb-4">
          Your monthly workflow allowances:
        </h3>
        
        <div className="grid gap-3">
          {platforms.map((platform) => {
            const limit = getLimit(platform.id);
            const primary = isPrimary(platform.id);
            
            return (
              <Card 
                key={platform.id}
                className={`relative ${primary ? 'ring-2 ring-primary bg-primary/5' : ''}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center`}>
                        <span className="font-bold text-white">
                          {platform.name[0]}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{platform.name}</span>
                          {primary && (
                            <Badge variant="default" className="text-xs">
                              <Target className="w-3 h-3 mr-1" />
                              Your Primary
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {limit} workflows per month
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {limit}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        workflows
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress bar showing 0/limit */}
                  <div className="mt-3">
                    <Progress value={0} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>0 used</span>
                      <span>{limit} remaining</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* The conversion hook */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Crown className="w-5 h-5 text-primary" />
            <h4 className="font-semibold">Want unlimited workflows?</h4>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">
            Upgrade to Pro for unlimited workflows on all platforms, plus advanced features and priority support.
          </p>
          
          <div className="flex items-center justify-center gap-4 text-sm mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              <span>Unlimited workflows</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-green-500" />
              <span>Priority support</span>
            </div>
          </div>
          
          <Button variant="outline" size="sm" className="mb-2">
            See Pro features
          </Button>
          
          <p className="text-xs text-muted-foreground">
            Start with free plan, upgrade anytime
          </p>
        </CardContent>
      </Card>

      {/* Smart messaging */}
      <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4">
        <p className="text-sm text-blue-800 dark:text-blue-200 text-center">
          💡 <strong>Smart tip:</strong> Since {selectedPlatform} is your primary platform, try the other platforms too! 
          You get more free workflows to explore their features.
        </p>
      </div>

      <Button 
        onClick={onComplete}
        size="lg"
        className="w-full group"
      >
        Start generating workflows
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Your usage resets monthly • No credit card required
      </p>
    </div>
  );
}
