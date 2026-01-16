import { Switch, Route, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import Profile from "@/pages/profile";
import InfluencersPage from "@/pages/influencers";
import DiscountsPage from "@/pages/discounts";
import AnalyticsPage from "@/pages/analytics";
import VerifyEmailPage from "@/pages/verify-email";
import { AuthProvider, useAuth } from "@/lib/mock-auth";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return null; // Or a loading spinner

  if (!user) {
    return <Redirect to="/login" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      
      <Route path="/login">
        <AuthPage type="login" />
      </Route>
      <Route path="/signup">
        <AuthPage type="signup" />
      </Route>
      <Route path="/forgot-password">
        <AuthPage type="forgot-password" />
      </Route>
      <Route path="/reset-password">
        <AuthPage type="forgot-password" />
      </Route>
      <Route path="/verify-email" component={VerifyEmailPage} />

      {/* Protected Routes */}
      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/influencers">
        <ProtectedRoute component={InfluencersPage} />
      </Route>
      <Route path="/discounts">
        <ProtectedRoute component={DiscountsPage} />
      </Route>
      <Route path="/analytics">
        <ProtectedRoute component={AnalyticsPage} />
      </Route>
      <Route path="/settings">
        <ProtectedRoute component={Profile} />
      </Route>
      <Route path="/profile">
        <ProtectedRoute component={Profile} />
      </Route>

      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
