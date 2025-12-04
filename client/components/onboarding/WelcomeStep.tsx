import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Clock, Target, ArrowRight, Users } from "lucide-react";

interface WelcomeStepProps {
  onNext: () => void;
}

export default function WelcomeStep({ onNext }: WelcomeStepProps) {
  const valueProps = [
    {
      icon: Zap,
      title: "Generate workflows in 30 seconds",
      description: "AI-powered automation that just works"
    },
    {
      icon: Clock, 
      title: "Save 20+ hours per month",
      description: "Focus on strategy, not implementation"
    },
    {
      icon: Target,
      title: "Works with all major platforms",
      description: "n8n, Zapier, Make, Power Automate"
    }
  ];

  return (
    <div className="space-y-8 text-center">
      <div>
        <h1 className="text-3xl font-bold mb-4">
          Welcome to FlowForge AI! 🚀
        </h1>
        <p className="text-lg text-muted-foreground mb-6">
          You're about to join 50,000+ developers who've revolutionized their automation workflow.
        </p>
        
        <Badge variant="secondary" className="px-4 py-2">
          <Users className="w-4 h-4 mr-2" />
          Trusted by developers worldwide
        </Badge>
      </div>

      <div className="grid gap-6">
        {valueProps.map((prop, index) => (
          <Card key={index} className="border-0 bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <prop.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold mb-1">{prop.title}</h3>
                  <p className="text-sm text-muted-foreground">{prop.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30 rounded-lg p-6">
        <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">
          🎯 Your Success is Guaranteed
        </h3>
        <p className="text-sm text-green-700 dark:text-green-300">
          Join thousands of developers who've already saved hundreds of hours with FlowForge AI.
          Get up and running in less than 2 minutes.
        </p>
      </div>

      <Button 
        onClick={onNext}
        size="lg"
        className="w-full group"
      >
        Let's get started
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Button>

      <p className="text-xs text-muted-foreground">
        This will only take 2 minutes to complete
      </p>
    </div>
  );
}
