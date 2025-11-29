"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { KPICard } from "@/components/kpi-card";
import { PlatformCard } from "@/components/platform-card";
import { EntryCard } from "@/components/entry-card";
import { FloatingAddButton } from "@/components/floating-add-button";
import { ChatAssistant } from "@/components/chat-assistant";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  AlertCircle,
  PiggyBank,
} from "lucide-react";
import { apiClient } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    todayEarnings: 0,
    weekEarnings: 0,
    monthEarnings: 0,
    totalExpenses: 0,
    netSavings: 0,
    platformBreakdown: [],
    expenseBreakdown: [],
  });
  const [platforms, setPlatforms] = useState<any[]>([]);
  const [recentEntries, setRecentEntries] = useState<any[]>([]);
  const [forecast, setForecast] = useState({ next7Days: 0, confidence: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/signin");
      return;
    }

    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, authLoading]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsData, platformsData, entriesData, forecastData] = await Promise.all([
        apiClient.getDashboardStats(),
        apiClient.getPlatforms(),
        apiClient.getEntries({ limit: 5 }),
        apiClient.getForecast().catch(() => ({ next7Days: 0, confidence: 0 })),
      ]);

      setStats(statsData);
      setPlatforms(platformsData);
      setRecentEntries(entriesData);
      setForecast(forecastData);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <KPICard
            title="Income Today"
            value={stats.todayEarnings}
            icon={DollarSign}
            variant="success"
          />
          <KPICard
            title="Income This Week"
            value={stats.weekEarnings}
            icon={TrendingUp}
            variant="success"
          />
          <KPICard
            title="Income This Month"
            value={stats.monthEarnings}
            icon={Calendar}
            variant="success"
          />
          <KPICard
            title="Total Expenses"
            value={stats.totalExpenses}
            icon={AlertCircle}
            variant="accent"
          />
          <KPICard
            title="Net Savings"
            value={stats.netSavings}
            icon={PiggyBank}
            variant="default"
          />
        </div>

        {/* Quick Forecast Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Forecast</CardTitle>
            <CardDescription>Next 7 days prediction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(forecast.next7Days)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Confidence: {Math.round(forecast.confidence * 100)}%
                </p>
              </div>
              <Link href="/forecast">
                <Button variant="outline">View Full Forecast</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Platform Shortcuts */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Your Platforms</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {platforms.slice(0, 4).map((platform) => {
              const platformEarnings = stats.platformBreakdown.find(
                (p: any) => p.platformId === platform.id
              );
              return (
                <PlatformCard
                  key={platform.id}
                  platform={platform}
                  earnings={platformEarnings?.total || 0}
                />
              );
            })}
            <Card className="hover:border-primary/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center justify-center h-full min-h-[120px]">
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">Add Other Platform</p>
                  <Link href="/platforms">
                    <Button variant="outline" size="sm">+ Add</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Entries */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Entries</h2>
            <Link href="/dashboard/detailed">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {recentEntries.length > 0 ? (
              recentEntries.map((entry) => {
                const platform = platforms.find((p) => p.id === entry.platformId);
                return (
                  <EntryCard
                    key={entry.id}
                    entry={entry}
                    platformName={platform?.name}
                  />
                );
              })
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground">No entries yet. Add your first entry!</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
      <BottomTabBar />
      <FloatingAddButton onEntryAdded={loadData} />
      <ChatAssistant />
    </div>
  );
}

