/**
 * Shared code between client and server
 * FlowForge AI - Workflow Automation Generator
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Supported workflow automation platforms
 */
export type WorkflowPlatform = 'n8n' | 'zapier' | 'make' | 'power_automate';

/**
 * User subscription plans
 */
export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

/**
 * User account interface
 */
export interface User {
  id: string;
  email: string;
  name: string;
  primaryPlatform: WorkflowPlatform;
  plan: SubscriptionPlan;
  usageData: UsageData;
  createdAt: string;
  lastActiveAt: string;
}

/**
 * Usage tracking data
 */
export interface UsageData {
  n8n: PlatformUsage;
  zapier: PlatformUsage;
  make: PlatformUsage;
  power_automate: PlatformUsage;
}

export interface PlatformUsage {
  used: number;
  limit: number;
  isPrimary: boolean;
  resetDate: string;
}

/**
 * Workflow generation request
 */
export interface WorkflowGenerationRequest {
  input: string;
  platform: WorkflowPlatform;
  userId: string;
}

/**
 * Generated workflow response
 */
export interface WorkflowGenerationResponse {
  success: boolean;
  workflow: any; // Platform-specific workflow JSON
  metadata: {
    platform: WorkflowPlatform;
    nodesCount: number;
    complexity: 'simple' | 'medium' | 'complex';
    generationTime: number;
  };
  error?: string;
}

/**
 * Saved workflow
 */
export interface SavedWorkflow {
  id: string;
  userId: string;
  title: string;
  description: string;
  platform: WorkflowPlatform;
  workflow: any;
  metadata: WorkflowGenerationResponse['metadata'];
  createdAt: string;
  updatedAt: string;
}

/**
 * Usage limit check response
 */
export interface UsageLimitResponse {
  allowed: boolean;
  remaining: number;
  willTriggerConversion: boolean;
  message?: string;
  reason?: 'primary_platform_limit' | 'secondary_platform_limit';
}

/**
 * Subscription pricing
 */
export interface PricingTier {
  name: string;
  price: number;
  period: 'month' | 'year';
  features: string[];
  popular?: boolean;
  cta: string;
}

/**
 * Enterprise lead form
 */
export interface EnterpriseLeadForm {
  company: string;
  email: string;
  role: string;
  companySize: '50-200' | '200-1000' | '1000+';
  useCase: string;
}
