import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Copy } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const discounts = [
  { id: 1, code: "SUMMER20", type: "Percentage", value: "20%", usage: 450, status: "Active" },
  { id: 2, code: "WELCOME10", type: "Percentage", value: "10%", usage: 1200, status: "Active" },
  { id: 3, code: "FREESHIP", type: "Fixed Amount", value: "Free Shipping", usage: 89, status: "Expired" },
  { id: 4, code: "FLASH50", type: "Percentage", value: "50%", usage: 50, status: "Scheduled" },
];

export default function DiscountsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Discounts</h1>
            <p className="text-muted-foreground mt-1">Create and manage bulk discount codes.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="mr-2 h-4 w-4" /> Create Discount
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Active Codes</CardTitle>
            <CardDescription>Manage your currently active discount campaigns.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Usage Count</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {discounts.map((discount) => (
                  <TableRow key={discount.id}>
                    <TableCell className="font-mono font-medium">
                      <div className="flex items-center gap-2">
                        {discount.code}
                        <Copy className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
                      </div>
                    </TableCell>
                    <TableCell>{discount.type}</TableCell>
                    <TableCell>{discount.value}</TableCell>
                    <TableCell>{discount.usage}</TableCell>
                    <TableCell>
                      <Badge variant={discount.status === 'Active' ? 'default' : 'outline'}>
                        {discount.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Details</Button>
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
