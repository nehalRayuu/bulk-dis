import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mail, ArrowRight } from "lucide-react";
import logo from "@assets/generated_images/minimalist_saas_logo_for_shopify_influencers.png";

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 text-center">
      <Link href="/" className="mb-8">
        <img src={logo} alt="Logo" className="h-12 w-12" />
      </Link>
      
      <div className="max-w-md w-full space-y-8 bg-card p-8 rounded-xl shadow-sm border border-border">
        <div className="flex justify-center">
          <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <Mail className="h-8 w-8" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-display font-bold">Check your email</h1>
          <p className="text-muted-foreground">
            We've sent a verification link to your email address. Please click the link to verify your account.
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/login">
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Back to Sign In <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          
          <div className="text-sm text-muted-foreground">
            Didn't receive the email? <button className="text-primary hover:underline font-medium">Click to resend</button>
          </div>
        </div>
      </div>
    </div>
  );
}
