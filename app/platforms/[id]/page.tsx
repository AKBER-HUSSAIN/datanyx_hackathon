"use client";

import dynamic from "next/dynamic";
import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
);
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
  { ssr: false }
);
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
);
const PieChart = dynamic(
  () => import("recharts").then((mod) => mod.PieChart),
  { ssr: false }
);
const Pie = dynamic(
  () => import("recharts").then((mod) => mod.Pie),
  { ssr: false }
);
const Cell = dynamic(
  () => import("recharts").then((mod) => mod.Cell),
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
import { formatCurrency } from "@/lib/utils";
import { use } from "react";

const dailyEarnings = [
  { date: "1", earnings: 450 },
  { date: "2", earnings: 520 },
  { date: "3", earnings: 380 },
  { date: "4", earnings: 600 },
  { date: "5", earnings: 550 },
  { date: "6", earnings: 480 },
  { date: "7", earnings: 420 },
];

const tripsData = [
  { date: "Mon", trips: 12, earnings: 450 },
  { date: "Tue", trips: 15, earnings: 520 },
  { date: "Wed", trips: 10, earnings: 380 },
  { date: "Thu", trips: 18, earnings: 600 },
  { date: "Fri", trips: 16, earnings: 550 },
  { date: "Sat", trips: 14, earnings: 480 },
  { date: "Sun", trips: 11, earnings: 420 },
];

const expenseData = [
  { name: "Fuel", value: 1200, color: "#FF8A3D" },
  { name: "Service", value: 500, color: "#1A9BB6" },
  { name: "Repairs", value: 300, color: "#4CD1A1" },
  { name: "Other", value: 200, color: "#64748B" },
];

export default function PlatformAnalyticsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const platformName = "Uber"; // This would come from API

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">{platformName} Analytics</h1>
          <p className="text-muted-foreground">Detailed insights for this platform</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Highest Day</p>
              <p className="text-xl font-bold">{formatCurrency(600)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Avg Daily</p>
              <p className="text-xl font-bold">{formatCurrency(485)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Trips</p>
              <p className="text-xl font-bold">96</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Surge Impact</p>
              <p className="text-xl font-bold">+15%</p>
            </CardContent>
          </Card>
        </div>

        {/* Time Period Selector */}
        <Tabs defaultValue="30days">
          <TabsList>
            <TabsTrigger value="7days">Last 7 days</TabsTrigger>
            <TabsTrigger value="30days">Last 30 days</TabsTrigger>
            <TabsTrigger value="3months">Last 3 months</TabsTrigger>
            <TabsTrigger value="custom">Custom</TabsTrigger>
          </TabsList>

          <TabsContent value="30days" className="space-y-6">
            {/* Daily Earnings Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Earnings</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dailyEarnings}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="earnings"
                      stroke="#1A9BB6"
                      strokeWidth={2}
                      name="Earnings"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trips Completed */}
            <Card>
              <CardHeader>
                <CardTitle>Trips Completed</CardTitle>
                <CardDescription>Daily trip count</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={tripsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="trips" fill="#4CD1A1" name="Trips" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Expense Split */}
            <Card>
              <CardHeader>
                <CardTitle>Expense Split</CardTitle>
                <CardDescription>Platform-specific expenses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={expenseData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {expenseData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {expenseData.map((expense) => (
                      <div
                        key={expense.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: expense.color }}
                          />
                          <span className="text-sm">{expense.name}</span>
                        </div>
                        <span className="text-sm font-medium">
                          {formatCurrency(expense.value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <BottomTabBar />
    </div>
  );
}

