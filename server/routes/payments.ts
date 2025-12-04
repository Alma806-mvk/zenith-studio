import { RequestHandler } from "express";

// Mock Stripe for development
const mockStripe = {
  checkout: {
    sessions: {
      create: async (params: any) => {
        console.log('Mock Stripe: Creating checkout session with params:', params);
        return {
          id: 'cs_mock_' + Math.random().toString(36).substr(2, 9),
          url: `/mock-checkout?session_id=cs_mock_${Math.random().toString(36).substr(2, 9)}`,
          payment_status: 'unpaid',
          customer: params.customer || 'cus_mock_' + Math.random().toString(36).substr(2, 9),
        };
      },
      retrieve: async (sessionId: string) => {
        console.log('Mock Stripe: Retrieving checkout session:', sessionId);
        return {
          id: sessionId,
          payment_status: 'paid',
          subscription: 'sub_mock_' + Math.random().toString(36).substr(2, 9),
          customer: 'cus_mock_' + Math.random().toString(36).substr(2, 9),
        };
      }
    }
  },
  customers: {
    create: async (params: any) => {
      console.log('Mock Stripe: Creating customer with params:', params);
      return {
        id: 'cus_mock_' + Math.random().toString(36).substr(2, 9),
        email: params.email,
        name: params.name,
      };
    },
    retrieve: async (customerId: string) => {
      console.log('Mock Stripe: Retrieving customer:', customerId);
      return {
        id: customerId,
        email: 'user@example.com',
        name: 'Test User',
        subscriptions: {
          data: [
            {
              id: 'sub_mock_' + Math.random().toString(36).substr(2, 9),
              status: 'active',
              items: {
                data: [
                  {
                    price: {
                      id: 'price_mock_pro_monthly',
                      unit_amount: 1900,
                      currency: 'usd',
                      recurring: { interval: 'month' }
                    }
                  }
                ]
              },
              current_period_end: Math.floor((Date.now() + 30 * 24 * 60 * 60 * 1000) / 1000),
              cancel_at_period_end: false,
            }
          ]
        }
      };
    }
  },
  subscriptions: {
    cancel: async (subscriptionId: string) => {
      console.log('Mock Stripe: Canceling subscription:', subscriptionId);
      return {
        id: subscriptionId,
        status: 'canceled',
        canceled_at: Math.floor(Date.now() / 1000),
      };
    },
    update: async (subscriptionId: string, params: any) => {
      console.log('Mock Stripe: Updating subscription:', subscriptionId, params);
      return {
        id: subscriptionId,
        status: 'active',
        items: {
          data: [
            {
              price: {
                id: params.items[0].price,
                unit_amount: params.items[0].price === 'price_mock_enterprise_monthly' ? 14900 : 1900,
                currency: 'usd',
                recurring: { interval: 'month' }
              }
            }
          ]
        }
      };
    }
  },
  webhookEndpoints: {
    create: async (params: any) => {
      console.log('Mock Stripe: Creating webhook endpoint:', params);
      return {
        id: 'we_mock_' + Math.random().toString(36).substr(2, 9),
        url: params.url,
        enabled_events: params.enabled_events,
      };
    }
  }
};

// Create checkout session for subscription
export const handleCreateCheckoutSession: RequestHandler = async (req, res) => {
  try {
    const { priceId, userId, successUrl, cancelUrl } = req.body;

    if (!priceId || !userId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: priceId, userId'
      });
    }

    // Mock customer creation/retrieval
    const customer = await mockStripe.customers.create({
      metadata: { userId }
    });

    // Create checkout session
    const session = await mockStripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl || `${req.headers.origin}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${req.headers.origin}/dashboard?canceled=true`,
      metadata: {
        userId,
      },
    });

    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });

  } catch (error: any) {
    console.error('Checkout session creation error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create checkout session'
    });
  }
};

// Get customer subscription info
export const handleGetSubscription: RequestHandler = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'Missing userId parameter'
      });
    }

    // Mock subscription retrieval
    const customer = await mockStripe.customers.retrieve('cus_mock_' + userId);
    
    if (!customer.subscriptions?.data?.length) {
      return res.json({
        success: true,
        subscription: null,
      });
    }

    const subscription = customer.subscriptions.data[0];
    
    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        current_period_end: subscription.current_period_end,
        cancel_at_period_end: subscription.cancel_at_period_end,
        plan: {
          id: subscription.items.data[0].price.id,
          amount: subscription.items.data[0].price.unit_amount,
          currency: subscription.items.data[0].price.currency,
          interval: subscription.items.data[0].price.recurring.interval,
        }
      }
    });

  } catch (error: any) {
    console.error('Subscription retrieval error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve subscription'
    });
  }
};

// Cancel subscription
export const handleCancelSubscription: RequestHandler = async (req, res) => {
  try {
    const { subscriptionId } = req.body;

    if (!subscriptionId) {
      return res.status(400).json({
        success: false,
        error: 'Missing subscriptionId'
      });
    }

    const subscription = await mockStripe.subscriptions.cancel(subscriptionId);

    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        canceled_at: subscription.canceled_at,
      }
    });

  } catch (error: any) {
    console.error('Subscription cancellation error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to cancel subscription'
    });
  }
};

// Update subscription (change plan)
export const handleUpdateSubscription: RequestHandler = async (req, res) => {
  try {
    const { subscriptionId, newPriceId } = req.body;

    if (!subscriptionId || !newPriceId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: subscriptionId, newPriceId'
      });
    }

    const subscription = await mockStripe.subscriptions.update(subscriptionId, {
      items: [
        {
          price: newPriceId,
        },
      ],
      proration_behavior: 'create_prorations',
    });

    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        plan: {
          id: subscription.items.data[0].price.id,
          amount: subscription.items.data[0].price.unit_amount,
          currency: subscription.items.data[0].price.currency,
          interval: subscription.items.data[0].price.recurring.interval,
        }
      }
    });

  } catch (error: any) {
    console.error('Subscription update error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update subscription'
    });
  }
};

// Webhook handler for Stripe events
export const handleStripeWebhook: RequestHandler = async (req, res) => {
  try {
    // Mock webhook handling
    const event = req.body;
    
    console.log('Mock Stripe webhook received:', event.type);

    switch (event.type) {
      case 'checkout.session.completed':
        console.log('Checkout session completed:', event.data.object);
        // Update user subscription status in database
        break;
      
      case 'customer.subscription.created':
        console.log('Subscription created:', event.data.object);
        break;
      
      case 'customer.subscription.updated':
        console.log('Subscription updated:', event.data.object);
        break;
      
      case 'customer.subscription.deleted':
        console.log('Subscription deleted:', event.data.object);
        break;
      
      case 'invoice.payment_succeeded':
        console.log('Payment succeeded:', event.data.object);
        break;
      
      case 'invoice.payment_failed':
        console.log('Payment failed:', event.data.object);
        break;
      
      default:
        console.log('Unhandled event type:', event.type);
    }

    res.json({ received: true });

  } catch (error: any) {
    console.error('Webhook error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Webhook processing failed'
    });
  }
};
