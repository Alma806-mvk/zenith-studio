import { loadStripe, Stripe } from '@stripe/stripe-js';

// Mock Stripe configuration for development
const STRIPE_PUBLISHABLE_KEY = 'pk_test_mock_key_for_development';

// Initialize Stripe (mock for development)
let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    // In development, return a mock Stripe instance
    stripePromise = new Promise((resolve) => {
      // Mock Stripe object
      const mockStripe = {
        redirectToCheckout: async (options: any) => {
          console.log('Mock Stripe: Redirecting to checkout with options:', options);
          // Simulate successful checkout redirect
          return { error: null };
        },
        elements: () => ({
          create: (type: string, options?: any) => ({
            mount: (selector: string) => console.log(`Mock element ${type} mounted to ${selector}`),
            on: (event: string, handler: Function) => console.log(`Mock event listener for ${event}`),
            unmount: () => console.log('Mock element unmounted'),
          }),
        }),
        createPaymentMethod: async (options: any) => {
          console.log('Mock Stripe: Creating payment method with options:', options);
          return {
            paymentMethod: {
              id: 'pm_mock_' + Math.random().toString(36).substr(2, 9),
              type: 'card',
            },
            error: null,
          };
        },
        confirmCardPayment: async (clientSecret: string, options?: any) => {
          console.log('Mock Stripe: Confirming card payment:', clientSecret);
          return {
            paymentIntent: {
              id: 'pi_mock_' + Math.random().toString(36).substr(2, 9),
              status: 'succeeded',
            },
            error: null,
          };
        },
      } as any;

      resolve(mockStripe);
    });
  }
  return stripePromise;
};

// Pricing configuration
export const PRICING_PLANS = {
  pro: {
    name: 'Pro',
    price: 19,
    priceId: 'price_mock_pro_monthly',
    interval: 'month' as const,
    features: [
      'Unlimited workflows on all platforms',
      'Priority support & faster generation',
      'Advanced workflow templates',
      'Team collaboration features',
      'Export to multiple formats',
      'Version history & rollback',
      'Custom workflow libraries',
      'API access with higher limits'
    ]
  },
  enterprise: {
    name: 'Enterprise',
    price: 149,
    priceId: 'price_mock_enterprise_monthly',
    interval: 'month' as const,
    features: [
      'Everything in Pro',
      'SSO integration (SAML, OAuth)',
      'Advanced audit logs & compliance',
      'Custom integrations & templates',
      'Dedicated customer success manager',
      '99.99% uptime SLA',
      'On-premise deployment options',
      'White-label solutions',
      'Priority feature requests'
    ]
  }
} as const;

export type PlanType = keyof typeof PRICING_PLANS;
