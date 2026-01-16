import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/mock-auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import logo from "@assets/generated_images/minimalist_saas_logo_for_shopify_influencers.png";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const authSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  name: z.string().optional(),
});

export default function AuthPage({ type }: { type: 'login' | 'signup' | 'forgot-password' }) {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useLocation();

  const form = useForm<z.infer<typeof authSchema>>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  async function onSubmit(values: z.infer<typeof authSchema>) {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (type === 'login' || type === 'signup') {
      login(values.email);
    } else {
      // Mock forgot password
      alert("Reset link sent!");
      setIsLoading(false);
    }
  }

  const titles = {
    'login': { title: 'Welcome back', subtitle: 'Enter your email to sign in to your account', action: 'Sign In' },
    'signup': { title: 'Create an account', subtitle: 'Enter your email below to create your account', action: 'Create Account' },
    'forgot-password': { title: 'Reset Password', subtitle: 'Enter your email to receive a reset link', action: 'Send Reset Link' },
  };

  const content = titles[type];

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <Link href="/" className="mx-auto mb-4">
               <img src={logo} alt="Logo" className="h-10 w-10" />
            </Link>
            <h1 className="text-2xl font-semibold tracking-tight">{content.title}</h1>
            <p className="text-sm text-muted-foreground">{content.subtitle}</p>
          </div>

          <div className="grid gap-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                {type === 'signup' && (
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {type !== 'forgot-password' && (
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center justify-between">
                          <FormLabel>Password</FormLabel>
                          {type === 'login' && (
                            <Link href="/forgot-password" className="text-xs text-primary hover:underline">
                              Forgot password?
                            </Link>
                          )}
                        </div>
                        <FormControl>
                          <Input type="password" placeholder="********" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {content.action}
                </Button>
              </form>
            </Form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
          </div>

          <div className="px-8 text-center text-sm text-muted-foreground">
             {type === 'login' ? (
                <>
                  Don't have an account?{" "}
                  <Link href="/signup" className="underline underline-offset-4 hover:text-primary">
                    Sign up
                  </Link>
                </>
             ) : type === 'signup' ? (
                <>
                  Already have an account?{" "}
                  <Link href="/login" className="underline underline-offset-4 hover:text-primary">
                    Sign in
                  </Link>
                </>
             ) : (
                <Link href="/login" className="underline underline-offset-4 hover:text-primary">
                  Back to Sign In
                </Link>
             )}
          </div>
        </div>
      </div>

      {/* Right: Feature Image/Gradient */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-slate-900 text-white p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-slate-900 to-slate-900"></div>
        <div className="relative z-10 max-w-lg text-center space-y-6">
          <h2 className="text-3xl font-display font-bold">
            "This platform revolutionized how we manage our influencer partnerships."
          </h2>
          <div className="flex flex-col items-center gap-2">
            <p className="font-medium text-lg">Sarah Johnson</p>
            <p className="text-slate-400">Marketing Director, GlowUp Cosmetics</p>
          </div>
        </div>
      </div>
    </div>
  );
}
