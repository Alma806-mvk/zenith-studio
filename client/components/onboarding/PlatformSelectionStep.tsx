import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, TrendingUp } from "lucide-react";
import { WorkflowPlatform } from "@shared/api";

interface PlatformSelectionStepProps {
  onPlatformSelect: (platform: WorkflowPlatform) => void;
  selectedPlatform: WorkflowPlatform | null;
}

export default function PlatformSelectionStep({ onPlatformSelect, selectedPlatform }: PlatformSelectionStepProps) {
  const platforms = [
    {
      id: 'n8n' as WorkflowPlatform,
      name: 'n8n',
      description: 'Open-source workflow automation',
      features: ['Self-hosted', 'Open source', 'Highly customizable'],
      popularity: 'Popular with developers',
      badge: 'Developer Choice',
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 'zapier' as WorkflowPlatform,
      name: 'Zapier',
      description: 'Popular automation platform',
      features: ['Easy to use', '5000+ integrations', 'No coding required'],
      popularity: 'Most popular overall',
      badge: 'Most Popular',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'make' as WorkflowPlatform,
      name: 'Make',
      description: 'Visual workflow builder',
      features: ['Visual interface', 'Advanced logic', 'Powerful routing'],
      popularity: 'Great for complex workflows',
      badge: 'Power User',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'power_automate' as WorkflowPlatform,
      name: 'Power Automate',
      description: 'Microsoft\'s automation tool',
      features: ['Microsoft 365', 'Enterprise ready', 'Deep Office integration'],
      popularity: 'Enterprise favorite',
      badge: 'Enterprise',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'exploring' as any,
      name: 'Other/Exploring',
      description: 'I\'m exploring different options',
      features: ['Compare platforms', 'Learn as I go', 'Flexible approach'],
      popularity: 'Perfect for beginners',
      badge: 'Beginner Friendly',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-3">
          Which automation platform do you primarily use?
        </h2>
        <p className="text-muted-foreground">
          This helps us personalize your experience and show you the most relevant features.
          Don't worry - FlowForge AI works with all platforms!
        </p>
      </div>

      <div className="grid gap-4">
        {platforms.map((platform) => (
          <Card 
            key={platform.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedPlatform === platform.id ? 'ring-2 ring-primary shadow-lg' : 'hover:border-primary/50'
            }`}
            onClick={() => onPlatformSelect(platform.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${platform.color} rounded-lg flex items-center justify-center`}>
                    <span className="font-bold text-white text-lg">
                      {platform.name[0]}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">{platform.name}</CardTitle>
                    <CardDescription>{platform.description}</CardDescription>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {platform.badge}
                  </Badge>
                  {selectedPlatform === platform.id && (
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="w-4 h-4" />
                  <span>{platform.popularity}</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {platform.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs">
                      <Star className="w-3 h-3 text-yellow-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4">
        <p className="text-sm text-blue-800 dark:text-blue-200 text-center">
          💡 <strong>Pro tip:</strong> You can generate workflows for any platform regardless of your choice. 
          This just helps us customize your dashboard!
        </p>
      </div>
    </div>
  );
}
