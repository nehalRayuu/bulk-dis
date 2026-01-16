import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";
import { 
  SiGoogleanalytics 
} from "react-icons/si";
import { 
  LineChart as LineChartIcon, 
  Users, 
  MousePointer2, 
  Clock,
  ArrowUpRight,
  TrendingUp,
  Globe,
  Smartphone
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

// Mock GA Data
const trafficData = [
  { name: 'Mon', sessions: 2400, pageviews: 4000 },
  { name: 'Tue', sessions: 1398, pageviews: 3000 },
  { name: 'Wed', sessions: 9800, pageviews: 12000 },
  { name: 'Thu', sessions: 3908, pageviews: 5000 },
  { name: 'Fri', sessions: 4800, pageviews: 6500 },
  { name: 'Sat', sessions: 3800, pageviews: 4200 },
  { name: 'Sun', sessions: 4300, pageviews: 4800 },
];

const deviceData = [
  { name: 'Mobile', value: 65 },
  { name: 'Desktop', value: 30 },
  { name: 'Tablet', value: 5 },
];

export default function AnalyticsPage() {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleConnect = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsConnected(true);
      setIsLoading(false);
    }, 2000);
  };

  if (!isConnected) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 max-w-2xl mx-auto">
          <div className="bg-emerald-100 p-6 rounded-full">
            <LineChartIcon className="h-12 w-12 text-emerald-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-display font-bold">Connect Google Analytics</h1>
            <p className="text-muted-foreground text-lg">
              Unlock advanced influencer attribution and track visitor behavior by connecting your Google Analytics account.
            </p>
          </div>
          
          <Card className="w-full bg-slate-50 border-dashed">
            <CardContent className="pt-6">
              <ul className="text-left space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">1</Badge>
                  <span>Track specific landing page conversions from influencer links.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">2</Badge>
                  <span>Measure bounce rates and session duration per partner.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">3</Badge>
                  <span>Automated UTM tagging and campaign reporting.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 h-14 px-8 text-lg"
            onClick={handleConnect}
            disabled={isLoading}
          >
            {isLoading ? "Connecting..." : (
              <>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign in with Google Analytics
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground">
            Shopify Influencers will only have read-only access to your GA4 properties.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Advanced Analytics</h1>
            <p className="text-muted-foreground mt-1">Live data from your GA4 Property: <span className="text-foreground font-medium">UA-294851-1 (Shopify Store)</span></p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">GA4 Connected</Badge>
            <Button variant="ghost" size="sm" onClick={() => setIsConnected(false)}>Disconnect</Button>
          </div>
        </div>

        {/* Real-time Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128,430</div>
              <div className="flex items-center text-xs text-emerald-600 font-medium">
                <TrendingUp className="h-3 w-3 mr-1" /> +12% vs last period
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Session Duration</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3m 42s</div>
              <div className="flex items-center text-xs text-emerald-600 font-medium">
                <TrendingUp className="h-3 w-3 mr-1" /> +0.5s improvement
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conv. Rate</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.2%</div>
              <div className="flex items-center text-xs text-emerald-600 font-medium">
                <TrendingUp className="h-3 w-3 mr-1" /> +1.2% this week
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
              <MousePointer2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">32.1%</div>
              <div className="flex items-center text-xs text-emerald-600 font-medium">
                <TrendingUp className="h-3 w-3 mr-1" /> -5% (Decreased)
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-4 md:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Traffic Trends</CardTitle>
              <CardDescription>Daily sessions and pageviews over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} stroke="#888888" />
                  <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#888888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: 'var(--radius)' }}
                  />
                  <Area type="monotone" dataKey="sessions" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorSessions)" />
                  <Area type="monotone" dataKey="pageviews" stroke="#cbd5e1" fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Platform Distribution</CardTitle>
              <CardDescription>Sessions by device type.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] flex flex-col justify-center">
              <div className="space-y-6">
                {deviceData.map((device) => (
                  <div key={device.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {device.name === 'Mobile' ? <Smartphone className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
                        <span className="font-medium">{device.name}</span>
                      </div>
                      <span className="text-muted-foreground">{device.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-500" 
                        style={{ width: `${device.value}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
