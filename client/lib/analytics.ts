// Analytics tracking for FlowForge AI
// In production, this would integrate with services like Mixpanel, Google Analytics, etc.

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  userId?: string;
  timestamp?: number;
}

interface UserProperties {
  userId: string;
  email?: string;
  plan?: string;
  primaryPlatform?: string;
  signupDate?: string;
}

class Analytics {
  private events: AnalyticsEvent[] = [];
  private users: Map<string, UserProperties> = new Map();

  // Track events
  track(eventName: string, properties?: Record<string, any>, userId?: string) {
    const event: AnalyticsEvent = {
      name: eventName,
      properties: {
        ...properties,
        url: window.location.href,
        userAgent: navigator.userAgent,
      },
      userId,
      timestamp: Date.now(),
    };

    this.events.push(event);
    
    // In production, send to analytics service
    console.log('📊 Analytics Event:', event);
    
    // Store in localStorage for demo purposes
    this.persistEvent(event);
  }

  // Identify users
  identify(userId: string, properties: Partial<UserProperties>) {
    const userProps: UserProperties = {
      userId,
      ...properties,
    };

    this.users.set(userId, userProps);
    
    console.log('👤 User Identified:', userProps);
    
    // Store in localStorage for demo purposes
    this.persistUser(userProps);
  }

  // Track page views
  page(pageName: string, properties?: Record<string, any>, userId?: string) {
    this.track('page_viewed', {
      page: pageName,
      ...properties,
    }, userId);
  }

  // Track conversions
  conversion(type: string, properties?: Record<string, any>, userId?: string) {
    this.track('conversion', {
      type,
      ...properties,
    }, userId);
  }

  // Get analytics data (for admin dashboard)
  getEvents(limit?: number): AnalyticsEvent[] {
    const stored = this.getStoredEvents();
    return limit ? stored.slice(-limit) : stored;
  }

  getUsers(): UserProperties[] {
    const stored = this.getStoredUsers();
    return Array.from(stored.values());
  }

  // Get metrics
  getMetrics() {
    const events = this.getStoredEvents();
    const users = this.getStoredUsers();
    
    const totalUsers = users.size;
    const totalEvents = events.length;
    
    // Calculate conversion rates
    const signups = events.filter(e => e.name === 'user_registered').length;
    const activatedUsers = events.filter(e => e.name === 'workflow_generated').length;
    const upgrades = events.filter(e => e.name === 'subscription_created').length;
    
    // Recent activity (last 24 hours)
    const yesterday = Date.now() - (24 * 60 * 60 * 1000);
    const recentEvents = events.filter(e => (e.timestamp || 0) > yesterday);
    
    return {
      totalUsers,
      totalEvents,
      signups,
      activatedUsers,
      upgrades,
      recentEvents: recentEvents.length,
      conversionRates: {
        signupToActivated: activatedUsers > 0 ? (activatedUsers / signups) * 100 : 0,
        activatedToUpgrade: upgrades > 0 ? (upgrades / activatedUsers) * 100 : 0,
      },
      platformUsage: this.getPlatformUsage(events),
      dailyStats: this.getDailyStats(events),
    };
  }

  private getPlatformUsage(events: AnalyticsEvent[]) {
    const workflowEvents = events.filter(e => e.name === 'workflow_generated');
    const platformCounts: Record<string, number> = {};
    
    workflowEvents.forEach(event => {
      const platform = event.properties?.platform;
      if (platform) {
        platformCounts[platform] = (platformCounts[platform] || 0) + 1;
      }
    });
    
    return platformCounts;
  }

  private getDailyStats(events: AnalyticsEvent[]) {
    const last7Days = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dayStart = new Date(date.setHours(0, 0, 0, 0)).getTime();
      const dayEnd = new Date(date.setHours(23, 59, 59, 999)).getTime();
      
      const dayEvents = events.filter(e => 
        (e.timestamp || 0) >= dayStart && (e.timestamp || 0) <= dayEnd
      );
      
      last7Days.push({
        date: date.toLocaleDateString(),
        events: dayEvents.length,
        signups: dayEvents.filter(e => e.name === 'user_registered').length,
        workflows: dayEvents.filter(e => e.name === 'workflow_generated').length,
      });
    }
    
    return last7Days;
  }

  // Persistence methods (localStorage for demo)
  private persistEvent(event: AnalyticsEvent) {
    try {
      const stored = this.getStoredEvents();
      stored.push(event);
      localStorage.setItem('flowforge_analytics_events', JSON.stringify(stored));
    } catch (e) {
      console.warn('Failed to persist analytics event:', e);
    }
  }

  private persistUser(user: UserProperties) {
    try {
      const stored = this.getStoredUsers();
      stored.set(user.userId, user);
      localStorage.setItem('flowforge_analytics_users', JSON.stringify(Array.from(stored.entries())));
    } catch (e) {
      console.warn('Failed to persist user data:', e);
    }
  }

  private getStoredEvents(): AnalyticsEvent[] {
    try {
      const stored = localStorage.getItem('flowforge_analytics_events');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  private getStoredUsers(): Map<string, UserProperties> {
    try {
      const stored = localStorage.getItem('flowforge_analytics_users');
      const parsed = stored ? JSON.parse(stored) : [];
      return new Map(parsed);
    } catch (e) {
      return new Map();
    }
  }
}

// Global analytics instance
export const analytics = new Analytics();

// Convenience functions for common events
export const trackEvent = (name: string, properties?: Record<string, any>, userId?: string) => {
  analytics.track(name, properties, userId);
};

export const trackPageView = (pageName: string, userId?: string) => {
  analytics.page(pageName, undefined, userId);
};

export const trackConversion = (type: string, properties?: Record<string, any>, userId?: string) => {
  analytics.conversion(type, properties, userId);
};

export const identifyUser = (userId: string, properties: Partial<UserProperties>) => {
  analytics.identify(userId, properties);
};

// React hook for analytics
export const useAnalytics = () => {
  return {
    track: trackEvent,
    page: trackPageView,
    conversion: trackConversion,
    identify: identifyUser,
    getMetrics: () => analytics.getMetrics(),
    getEvents: (limit?: number) => analytics.getEvents(limit),
    getUsers: () => analytics.getUsers(),
  };
};
