"use client";

import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function TaxPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [annualIncome, setAnnualIncome] = useState(144000);
  const [taxRegime, setTaxRegime] = useState<"old" | "new">("new");
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [taxEstimate, setTaxEstimate] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/signin");
      return;
    }
  }, [isAuthenticated, authLoading]);

  useEffect(() => {
    if (annualIncome > 0) {
      calculateTax();
    }
  }, [annualIncome, taxRegime]);

  const calculateTax = async () => {
    try {
      setLoading(true);
      const estimate = await apiClient.estimateTax(annualIncome, taxRegime);
      setTaxEstimate(estimate);
    } catch (error) {
      console.error("Failed to calculate tax:", error);
      toast.error("Failed to calculate tax estimate");
    } finally {
      setLoading(false);
    }
  };

  const toggleCheck = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Tax & Advice</h1>
          <p className="text-muted-foreground">
            Estimate your taxes and get filing guidance
          </p>
        </div>

        {/* Tax Estimator */}
        <Card>
          <CardHeader>
            <CardTitle>Tax Estimator</CardTitle>
            <CardDescription>
              Calculate your estimated tax liability
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="annualIncome">Annual Income (₹)</Label>
              <Input
                id="annualIncome"
                type="number"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(Number(e.target.value))}
              />
            </div>
            <div>
              <Label htmlFor="taxRegime">Tax Regime</Label>
              <Select
                value={taxRegime}
                onValueChange={(value) => setTaxRegime(value as "old" | "new")}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="old">Old Regime</SelectItem>
                  <SelectItem value="new">New Regime</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">
                Estimated Tax Liability
              </p>
              <p className="text-3xl font-bold text-primary">
                {loading ? "Calculating..." : formatCurrency(taxEstimate?.estimatedTax || 0)}
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="font-semibold mb-2">Tax Breakdown:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Income up to ₹2.5L: Nil</li>
                <li>Income ₹2.5L - ₹5L: 5%</li>
                <li>Income ₹5L - ₹10L: 20%</li>
                <li>Income above ₹10L: 30%</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>Document Checklist</CardTitle>
            <CardDescription>
              Gather these documents before filing ITR
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                "Form 16 (if applicable)",
                "Bank statements",
                "Expense receipts",
                "Platform earnings statements",
                "PAN card",
                "Aadhaar card",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => toggleCheck(item)}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      checkedItems.includes(item)
                        ? "bg-primary border-primary"
                        : "border-muted-foreground"
                    }`}
                  >
                    {checkedItems.includes(item) && (
                      <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                    )}
                  </div>
                  <span className="flex-1">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ITR Filing Steps */}
        <Card>
          <CardHeader>
            <CardTitle>ITR Filing Steps</CardTitle>
            <CardDescription>Step-by-step guide to file your ITR</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Gather Documents</p>
                  <p className="text-sm text-muted-foreground">
                    Collect all required documents listed above
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Choose Tax Regime</p>
                  <p className="text-sm text-muted-foreground">
                    Select between old or new tax regime based on your deductions
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <div className="flex-1">
                  <p className="font-semibold">File ITR Online</p>
                  <p className="text-sm text-muted-foreground">
                    Visit the Income Tax e-filing portal
                  </p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Visit Portal
                    <ExternalLink className="h-3 w-3 ml-2" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  4
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Verify and Submit</p>
                  <p className="text-sm text-muted-foreground">
                    Review all details and submit your ITR
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Government Schemes */}
        <Card>
          <CardHeader>
            <CardTitle>Government Welfare Schemes</CardTitle>
            <CardDescription>
              Information about relevant schemes for gig workers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">PM-SYM (Pension Scheme)</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  A pension scheme for unorganized sector workers including gig
                  workers. Contribute ₹55-200 per month and get pension after 60.
                </p>
                <Button variant="outline" size="sm">
                  Learn More
                  <ExternalLink className="h-3 w-3 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <BottomTabBar />
    </div>
  );
}

