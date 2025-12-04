import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, ArrowRight, Zap, Users, Clock, Target } from "lucide-react";
import { WorkflowPlatform } from "@shared/api";
import { useAuth } from "@/contexts/AuthContext";
import WelcomeStep from "./WelcomeStep";
import PlatformSelectionStep from "./PlatformSelectionStep";
import UsageLimitsStep from "./UsageLimitsStep";

type OnboardingStep = 'welcome' | 'platform' | 'limits' | 'complete';

interface OnboardingFlowProps {
  isOpen: boolean;
  onComplete: () => void;
}

export default function OnboardingFlow({ isOpen, onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome');
  const [selectedPlatform, setSelectedPlatform] = useState<WorkflowPlatform | null>(null);
  const { updateUserProfile } = useAuth();

  const steps = [
    { id: 'welcome', title: 'Welcome', description: 'Get started with FlowForge AI' },
    { id: 'platform', title: 'Platform', description: 'Choose your primary platform' },
    { id: 'limits', title: 'Setup', description: 'Review your account' },
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    switch (currentStep) {
      case 'welcome':
        setCurrentStep('platform');
        break;
      case 'platform':
        setCurrentStep('limits');
        break;
      case 'limits':
        setCurrentStep('complete');
        break;
    }
  };

  const handlePlatformSelection = async (platform: WorkflowPlatform) => {
    setSelectedPlatform(platform);
    
    // Update user's primary platform and usage limits
    const usageData = {
      n8n: { 
        used: 0, 
        limit: platform === 'n8n' ? 3 : 10, 
        isPrimary: platform === 'n8n',
        resetDate: getNextMonthDate()
      },
      zapier: { 
        used: 0, 
        limit: platform === 'zapier' ? 3 : 10, 
        isPrimary: platform === 'zapier',
        resetDate: getNextMonthDate()
      },
      make: { 
        used: 0, 
        limit: platform === 'make' ? 3 : 10, 
        isPrimary: platform === 'make',
        resetDate: getNextMonthDate()
      },
      power_automate: { 
        used: 0, 
        limit: platform === 'power_automate' ? 3 : 10, 
        isPrimary: platform === 'power_automate',
        resetDate: getNextMonthDate()
      }
    };

    await updateUserProfile({
      primaryPlatform: platform,
      usageData
    });

    // Auto-advance after selection
    setTimeout(() => {
      handleNext();
    }, 1000);
  };

  const getNextMonthDate = () => {
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    nextMonth.setDate(1);
    return nextMonth.toISOString();
  };

  const handleComplete = () => {
    onComplete();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 bg-primary rounded-lg">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl">FlowForge AI Setup</CardTitle>
          </div>
          
          {/* Progress indicator */}
          <div className="space-y-3">
            <div className="flex justify-center gap-4 text-sm">
              {steps.map((step, index) => (
                <div 
                  key={step.id}
                  className={`flex items-center gap-2 ${
                    index <= currentStepIndex ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {index < currentStepIndex ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      index === currentStepIndex ? 'border-primary bg-primary' : 'border-muted-foreground'
                    }`} />
                  )}
                  <span className="hidden sm:inline">{step.title}</span>
                </div>
              ))}
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent>
          {currentStep === 'welcome' && (
            <WelcomeStep onNext={handleNext} />
          )}

          {currentStep === 'platform' && (
            <PlatformSelectionStep 
              onPlatformSelect={handlePlatformSelection}
              selectedPlatform={selectedPlatform}
            />
          )}

          {currentStep === 'limits' && selectedPlatform && (
            <UsageLimitsStep 
              selectedPlatform={selectedPlatform}
              onComplete={handleComplete}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
