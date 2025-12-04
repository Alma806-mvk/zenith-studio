import { Card, CardContent } from "@/components/ui/card";
import { X, Check, Clock, AlertTriangle, Zap, Target } from "lucide-react";

export default function ProblemSolutionSection() {
  const problems = [
    {
      icon: Clock,
      text: "Hours spent learning platform syntax",
      color: "text-red-500"
    },
    {
      icon: AlertTriangle,
      text: "Trial and error workflow building",
      color: "text-red-500"
    },
    {
      icon: X,
      text: "Debugging complex automation logic",
      color: "text-red-500"
    },
    {
      icon: X,
      text: "Managing multiple platform differences",
      color: "text-red-500"
    }
  ];

  const solutions = [
    {
      icon: Zap,
      text: "30-second workflow generation",
      color: "text-green-500"
    },
    {
      icon: Check,
      text: "Production-ready code every time",
      color: "text-green-500"
    },
    {
      icon: Target,
      text: "Works across all major platforms",
      color: "text-green-500"
    },
    {
      icon: Check,
      text: "AI-optimized for performance",
      color: "text-green-500"
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Stop wasting hours building workflows manually
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            While others struggle with complex automation tools, FlowForge AI users generate 
            production-ready workflows in seconds, not hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Without FlowForge */}
          <Card className="border-red-200 bg-red-50/50 dark:border-red-900 dark:bg-red-950/20">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full mb-4">
                  <X className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">
                  Without FlowForge
                </h3>
                <p className="text-red-700 dark:text-red-300 mt-2">
                  The old way of building workflows
                </p>
              </div>
              
              <ul className="space-y-4">
                {problems.map((problem, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <problem.icon className={`w-5 h-5 ${problem.color} flex-shrink-0`} />
                    <span className="text-red-800 dark:text-red-200">{problem.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <div className="text-red-900 dark:text-red-100 font-semibold text-lg">
                  Average time per workflow: 4-8 hours
                </div>
                <div className="text-red-700 dark:text-red-300 text-sm mt-1">
                  Plus debugging and maintenance time
                </div>
              </div>
            </CardContent>
          </Card>

          {/* With FlowForge */}
          <Card className="border-green-200 bg-green-50/50 dark:border-green-900 dark:bg-green-950/20 relative">
            {/* Popular badge */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                ⚡ The FlowForge Way
              </div>
            </div>
            
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                  <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">
                  With FlowForge
                </h3>
                <p className="text-green-700 dark:text-green-300 mt-2">
                  The AI-powered revolution
                </p>
              </div>
              
              <ul className="space-y-4">
                {solutions.map((solution, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <solution.icon className={`w-5 h-5 ${solution.color} flex-shrink-0`} />
                    <span className="text-green-800 dark:text-green-200">{solution.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <div className="text-green-900 dark:text-green-100 font-semibold text-lg">
                  Average time per workflow: 30 seconds
                </div>
                <div className="text-green-700 dark:text-green-300 text-sm mt-1">
                  Ready to deploy immediately
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ROI Calculator */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Calculate Your Time Savings</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">20+ hours</div>
                  <div className="text-sm text-muted-foreground">Saved per month</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">$2,400+</div>
                  <div className="text-sm text-muted-foreground">Value at $120/hour</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">12,600%</div>
                  <div className="text-sm text-muted-foreground">ROI vs $19/month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
