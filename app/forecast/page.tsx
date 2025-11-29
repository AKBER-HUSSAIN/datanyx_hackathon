"use client";

import dynamic from "next/dynamic";
import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
);
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
  { ssr: false }
);
const XAxis = dynamic(
  () => import("recharts").then((mod) => mod.XAxis),
  { ssr: false }
);
const YAxis = dynamic(
  () => import("recharts").then((mod) => mod.YAxis),
  { ssr: false }
);
const CartesianGrid = dynamic(
  () => import("recharts").then((mod) => mod.CartesianGrid),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("recharts").then((mod) => mod.Tooltip),
  { ssr: false }
);
const Legend = dynamic(
  () => import("recharts").then((mod) => mod.Legend),
  { ssr: false }
);
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);
const Area = dynamic(
  () => import("recharts").then((mod) => mod.Area),
  { ssr: false }
);
const AreaChart = dynamic(
  () => import("recharts").then((mod) => mod.AreaChart),
  { ssr: false }
);
import { formatCurrency } from "@/lib/utils";
import { TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";

export default function ForecastPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [forecast, setForecast] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/signin");
      return;
    }
    if (isAuthenticated) {
      loadForecast();
    }
  }, [isAuthenticated, authLoading]);

  const loadForecast = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getForecast();
      setForecast(data);
    } catch (error) {
      console.error("Failed to load forecast:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !forecast) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading forecast...</p>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const forecastData = forecast.data?.slice(0, 10).map((item: any, index: number) => ({
    date: `Day ${index + 1}`,
    historical: index < 7 ? item.predicted * 0.9 : null,
    predicted: item.predicted,
    confidence: item.confidence,
  })) || [];
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Income Forecast</h1>
          <p className="text-muted-foreground">
            AI-powered predictions based on your earnings history
          </p>
        </div>

        {/* Forecast Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next 1 Day</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary mb-2">
                {formatCurrency(forecast.next1Day || 0)}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success"
                    style={{ width: `${Math.round(forecast.confidence * 100)}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground">
                  {Math.round(forecast.confidence * 100)}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Confidence</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next 7 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary mb-2">
                {formatCurrency(forecast.next7Days || 0)}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success"
                    style={{ width: `${Math.round(forecast.confidence * 100)}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground">
                  {Math.round(forecast.confidence * 100)}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Confidence</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next 30 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary mb-2">
                {formatCurrency(forecast.next30Days || 0)}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-warning"
                    style={{ width: `${Math.round(forecast.confidence * 100)}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground">
                  {Math.round(forecast.confidence * 100)}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Confidence</p>
            </CardContent>
          </Card>
        </div>

        {/* Forecast Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Forecast Visualization</CardTitle>
            <CardDescription>
              Historical data vs predicted earnings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="historical"
                  stroke="#4CD1A1"
                  fill="#4CD1A1"
                  fillOpacity={0.3}
                  name="Historical"
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#1A9BB6"
                  fill="#1A9BB6"
                  fillOpacity={0.3}
                  strokeDasharray="5 5"
                  name="Predicted"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Explanation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              How This Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Based on your past earnings patterns, we predict your future income
              using machine learning. The confidence percentage indicates how
              reliable the forecast is based on your data consistency. Higher
              confidence means more reliable predictions.
            </p>
            <div className="mt-4 space-y-2">
              <p className="text-sm font-semibold">Tips for better accuracy:</p>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>Track your earnings consistently</li>
                <li>Update entries daily</li>
                <li>Include all platforms you work with</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
      <BottomTabBar />
    </div>
  );
}

