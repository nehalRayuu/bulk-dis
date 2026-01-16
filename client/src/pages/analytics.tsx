import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
       <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Advanced Analytics</h1>
          <p className="text-muted-foreground mt-1">Deep dive into your program performance.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
           <Card className="h-96 flex items-center justify-center bg-muted/20 border-dashed">
              <p className="text-muted-foreground">Advanced Revenue Attribution Chart (Mock)</p>
           </Card>
           <Card className="h-96 flex items-center justify-center bg-muted/20 border-dashed">
              <p className="text-muted-foreground">Geographic Distribution Map (Mock)</p>
           </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
