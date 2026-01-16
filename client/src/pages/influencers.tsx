import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter, Copy, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

const influencers = [
  { id: 1, name: "Sarah Johnson", handle: "@sarahj_style", platform: "Instagram", followers: "45K", sales: "$12,450", status: "Active", code: "SARAH20" },
  { id: 2, name: "Mike Chen", handle: "@tech_mike", platform: "YouTube", followers: "120K", sales: "$45,200", status: "Active", code: "MIKETECH" },
  { id: 3, name: "Jessica Smith", handle: "@jess_fitness", platform: "TikTok", followers: "890K", sales: "$8,300", status: "Paused", code: "JESSFIT" },
  { id: 4, name: "Alex Rivera", handle: "@alexr_vlogs", platform: "YouTube", followers: "25K", sales: "$2,100", status: "Active", code: "ALEXVLOG" },
  { id: 5, name: "Emma Wilson", handle: "@emma_travels", platform: "Instagram", followers: "12K", sales: "$560", status: "Pending", code: "EMMATRAVEL" },
];

export default function InfluencersPage() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Influencers</h1>
            <p className="text-muted-foreground mt-1">Manage your partner relationships and their individual discount codes.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="mr-2 h-4 w-4" /> Add Influencer
          </Button>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle>Partner Network</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search influencers..." className="pl-8" />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Influencer</TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead>Discount Code</TableHead>
                  <TableHead>Total Sales</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {influencers.map((influencer) => (
                  <TableRow key={influencer.id}>
                    <TableCell className="font-medium">
                      <div>
                        <div className="font-semibold">{influencer.name}</div>
                        <div className="text-sm text-muted-foreground">{influencer.handle}</div>
                      </div>
                    </TableCell>
                    <TableCell>{influencer.platform}</TableCell>
                    <TableCell>
                      <div 
                        className="flex items-center gap-2 cursor-pointer group w-fit"
                        onClick={() => copyToClipboard(influencer.code, influencer.id)}
                      >
                        <Badge variant="outline" className="font-mono font-bold px-2 py-0.5 group-hover:bg-primary/5 transition-colors">
                          {influencer.code}
                        </Badge>
                        {copiedId === influencer.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{influencer.sales}</TableCell>
                    <TableCell>
                      <Badge variant={influencer.status === 'Active' ? 'default' : influencer.status === 'Paused' ? 'secondary' : 'outline'}>
                        {influencer.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Manage</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
