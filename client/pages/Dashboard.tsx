import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import OnboardingFlow from "@/components/onboarding/OnboardingFlow";
import WorkflowGenerator from "@/components/workflow/WorkflowGenerator";
import UsageTracker from "@/components/workflow/UsageTracker";
import Header from "@/components/layout/Header";
import { WorkflowGenerationResponse } from "@shared/api";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [recentWorkflows, setRecentWorkflows] = useState<WorkflowGenerationResponse[]>([]);

  useEffect(() => {
    // Show onboarding for new users (created in the last 5 minutes)
    if (currentUser) {
      const createdAt = new Date(currentUser.createdAt);
      const now = new Date();
      const diffMinutes = (now.getTime() - createdAt.getTime()) / (1000 * 60);

      // Show onboarding for new users or users without a primary platform set
      if (diffMinutes < 5 || !currentUser.primaryPlatform) {
        setShowOnboarding(true);
      }
    }
  }, [currentUser]);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  const handleWorkflowGenerated = (workflow: WorkflowGenerationResponse) => {
    setRecentWorkflows(prev => [workflow, ...prev.slice(0, 4)]); // Keep last 5 workflows
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">Please sign in to access your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />

      <main className="pt-16">
        <div className="container mx-auto px-4 max-w-7xl py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {currentUser.name}! 👋
            </h1>
            <p className="text-muted-foreground">
              Ready to generate some powerful workflow automation?
            </p>
          </div>

          {/* Dashboard content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main workflow generator */}
            <div className="lg:col-span-2">
              <WorkflowGenerator onWorkflowGenerated={handleWorkflowGenerated} />
            </div>

            {/* Sidebar with usage tracking */}
            <div className="space-y-6">
              <UsageTracker />
            </div>
          </div>
        </div>
      </main>

      {/* Onboarding Flow */}
      <OnboardingFlow
        isOpen={showOnboarding}
        onComplete={handleOnboardingComplete}
      />
    </div>
  );
}
