"use client";

import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { PiggyBank, TrendingUp, Target, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

export default function SavingsPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [enabledRules, setEnabledRules] = useState<string[]>([]);
  const [savingsRules, setSavingsRules] = useState<any>(null);
  const [savingsGoals, setSavingsGoals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/signin");
      return;
    }
    if (isAuthenticated) {
      loadSavingsData();
    }
  }, [isAuthenticated, authLoading]);

  const loadSavingsData = async () => {
    try {
      setLoading(true);
      const [rules, goals] = await Promise.all([
        apiClient.getSavingsRules(),
        apiClient.getSavingsGoals(),
      ]);
      setSavingsRules(rules);
      setSavingsGoals(goals);
    } catch (error) {
      console.error("Failed to load savings data:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleRule = (ruleId: string) => {
    setEnabledRules((prev) =>
      prev.includes(ruleId)
        ? prev.filter((id) => id !== ruleId)
        : [...prev, ruleId]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading savings data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Savings & Investments</h1>
          <p className="text-muted-foreground">
            Build your savings with smart rules and micro-investments
          </p>
        </div>

        {/* Current Savings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5" />
              Current Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary mb-2">
              {formatCurrency(
                savingsGoals.reduce((sum, goal) => sum + (goal.currentAmount || 0), 0)
              )}
            </p>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  Active Goals
                </span>
                <span className="text-sm font-semibold">{savingsGoals.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Savings Rules */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Savings Rules</h2>
          <div className="space-y-4">
            {savingsRules && (
              <>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{savingsRules.roundUp?.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {savingsRules.roundUp?.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            savingsRules.roundUp?.enabled
                              ? "bg-success/10 text-success"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {savingsRules.roundUp?.enabled ? "Active" : "Inactive"}
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Estimated: {formatCurrency(savingsRules.roundUp?.amount || 0)}/month
                          </span>
                        </div>
                      </div>
                      <Button
                        variant={savingsRules.roundUp?.enabled ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleRule("roundup")}
                      >
                        {savingsRules.roundUp?.enabled ? "Enabled" : "Enable"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{savingsRules.fivePercent?.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {savingsRules.fivePercent?.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            savingsRules.fivePercent?.enabled
                              ? "bg-success/10 text-success"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {savingsRules.fivePercent?.enabled ? "Active" : "Inactive"}
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Auto-calculated
                          </span>
                        </div>
                      </div>
                      <Button
                        variant={savingsRules.fivePercent?.enabled ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleRule("5percent")}
                      >
                        {savingsRules.fivePercent?.enabled ? "Enabled" : "Enable"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{savingsRules.fuelBuffer?.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {savingsRules.fuelBuffer?.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            savingsRules.fuelBuffer?.enabled
                              ? "bg-success/10 text-success"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {savingsRules.fuelBuffer?.enabled ? "Active" : "Inactive"}
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Target: {formatCurrency(savingsRules.fuelBuffer?.amount || 0)}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant={savingsRules.fuelBuffer?.enabled ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleRule("fuel")}
                      >
                        {savingsRules.fuelBuffer?.enabled ? "Enabled" : "Enable"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>

        {/* Micro-SIP Ideas */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Micro-SIP Ideas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Equity SIP</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Minimum Investment</p>
                    <p className="text-lg font-semibold">{formatCurrency(500)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Expected Returns (Educational)
                    </p>
                    <p className="text-lg font-semibold text-success">10-12% p.a.</p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Debt SIP</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Minimum Investment</p>
                    <p className="text-lg font-semibold">{formatCurrency(500)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Expected Returns (Educational)
                    </p>
                    <p className="text-lg font-semibold text-success">6-8% p.a.</p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            * For educational purposes only. Consult a financial advisor before investing.
          </p>
        </div>

        {/* Savings Goals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Savings Goals
            </CardTitle>
            <CardDescription>Track your progress towards goals</CardDescription>
          </CardContent>
          <CardContent>
            <div className="space-y-4">
              {savingsGoals.length > 0 ? (
                savingsGoals.map((goal) => {
                  const progress = (goal.currentAmount / goal.targetAmount) * 100;
                  return (
                    <div key={goal.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-semibold">{goal.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Target: {formatCurrency(goal.targetAmount)}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-primary">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden mt-2">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-muted-foreground text-center py-4">
                  No savings goals yet. Create one to get started!
                </p>
              )}
              <Button variant="outline" className="w-full">
                <Target className="h-4 w-4 mr-2" />
                Add New Goal
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Encouraging Message */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6 text-center">
            <Sparkles className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="font-semibold text-lg mb-1">You're doing great!</p>
            <p className="text-sm text-muted-foreground">
              Keep tracking your expenses and savings to build a secure future.
            </p>
          </CardContent>
        </Card>
      </main>
      <BottomTabBar />
    </div>
  );
}

