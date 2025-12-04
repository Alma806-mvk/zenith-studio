import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity, 
  BarChart3,
  Target,
  Calendar,
  Zap
} from "lucide-react";
import Header from "@/components/layout/Header";
import { useAnalytics } from "@/lib/analytics";

export default function Analytics() {
  const { getMetrics, getEvents, getUsers } = useAnalytics();
  const [metrics, setMetrics] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    // Load analytics data
    setMetrics(getMetrics());
    setEvents(getEvents(50)); // Last 50 events
    setUsers(getUsers());
  }, []);

  if (!metrics) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="pt-16">
          <div className="container mx-auto px-4 max-w-7xl py-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold">Loading Analytics...</h1>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const MetricCard = ({ icon: Icon, title, value, change, color = "text-primary" }: any) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            {change && (
              <p className="text-sm text-green-600">
                +{change}% from last week
              </p>
            )}
          </div>
          <Icon className={`w-8 h-8 ${color}`} />
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      
      <main className="pt-16">
        <div className="container mx-auto px-4 max-w-7xl py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">FlowForge AI Analytics</h1>
            <p className="text-muted-foreground">
              Business intelligence and user analytics dashboard
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              icon={Users}
              title="Total Users"
              value={metrics.totalUsers.toLocaleString()}
              change={12}
            />
            <MetricCard
              icon={Activity}
              title="Total Events"
              value={metrics.totalEvents.toLocaleString()}
              change={8}
              color="text-green-600"
            />
            <MetricCard
              icon={Target}
              title="Activated Users"
              value={metrics.activatedUsers.toLocaleString()}
              change={15}
              color="text-blue-600"
            />
            <MetricCard
              icon={DollarSign}
              title="Upgrades"
              value={metrics.upgrades.toLocaleString()}
              change={25}
              color="text-orange-600"
            />
          </div>

          {/* Conversion Funnel */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Conversion Funnel
                </CardTitle>
                <CardDescription>
                  User journey from signup to paid subscription
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Signups</span>
                    <span className="text-sm text-muted-foreground">
                      {metrics.signups} users
                    </span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Activated (Generated Workflow)</span>
                    <span className="text-sm text-muted-foreground">
                      {metrics.activatedUsers} users ({metrics.conversionRates.signupToActivated.toFixed(1)}%)
                    </span>
                  </div>
                  <Progress value={metrics.conversionRates.signupToActivated} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Upgraded to Paid</span>
                    <span className="text-sm text-muted-foreground">
                      {metrics.upgrades} users ({metrics.conversionRates.activatedToUpgrade.toFixed(1)}%)
                    </span>
                  </div>
                  <Progress value={metrics.conversionRates.activatedToUpgrade} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Platform Usage
                </CardTitle>
                <CardDescription>
                  Workflow generation by platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(metrics.platformUsage).map(([platform, count]: [string, any]) => {
                    const total = Object.values(metrics.platformUsage).reduce((a: any, b: any) => a + b, 0);
                    const percentage = total > 0 ? (count / total) * 100 : 0;
                    
                    return (
                      <div key={platform}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium capitalize">{platform}</span>
                          <span className="text-sm text-muted-foreground">
                            {count} workflows ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analytics */}
          <Tabs defaultValue="activity" className="space-y-6">
            <TabsList>
              <TabsTrigger value="activity">Recent Activity</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="activity">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Events</CardTitle>
                  <CardDescription>
                    Latest user actions and system events
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {events.slice(0, 20).map((event, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <div>
                            <div className="font-medium text-sm">{event.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {event.properties?.platform && (
                                <Badge variant="outline" className="mr-2">
                                  {event.properties.platform}
                                </Badge>
                              )}
                              {event.userId && `User: ${event.userId.substring(0, 8)}...`}
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {event.timestamp && new Date(event.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>User Overview</CardTitle>
                  <CardDescription>
                    Registered users and their activity
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {users.slice(0, 20).map((user, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                        <div>
                          <div className="font-medium">{user.email || 'Unknown'}</div>
                          <div className="text-sm text-muted-foreground flex gap-2">
                            <Badge variant="outline">{user.plan || 'free'}</Badge>
                            {user.primaryPlatform && (
                              <Badge variant="secondary">{user.primaryPlatform}</Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {user.signupDate && new Date(user.signupDate).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trends">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    7-Day Trends
                  </CardTitle>
                  <CardDescription>
                    Daily statistics for the last week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {metrics.dailyStats.map((day: any, index: number) => (
                      <div key={index} className="grid grid-cols-4 gap-4 py-2">
                        <div className="font-medium text-sm">{day.date}</div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Events: </span>
                          {day.events}
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Signups: </span>
                          {day.signups}
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Workflows: </span>
                          {day.workflows}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
