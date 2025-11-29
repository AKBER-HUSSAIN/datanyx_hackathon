"use client";

import dynamic from "next/dynamic";
import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
);
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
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
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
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
import Link from "next/link";
import { Plus, TrendingUp, DollarSign, BarChart3, Receipt, Target } from "lucide-react";

const incomeData = [
  { date: "Mon", amount: 450 },
  { date: "Tue", amount: 520 },
  { date: "Wed", amount: 380 },
  { date: "Thu", amount: 600 },
  { date: "Fri", amount: 550 },
  { date: "Sat", amount: 480 },
  { date: "Sun", amount: 420 },
];

const expenseData = [
  { name: "Fuel", value: 2500, color: "#FF8A3D" },
  { name: "Service", value: 1200, color: "#1A9BB6" },
  { name: "Repairs", value: 800, color: "#4CD1A1" },
  { name: "Penalties", value: 500, color: "#FFE27A" },
  { name: "Tolls", value: 300, color: "#64748B" },
];

const platformData = [
  { name: "Uber", value: 4500, color: "#1A9BB6" },
  { name: "Ola", value: 3200, color: "#4CD1A1" },
  { name: "Zomato", value: 2800, color: "#FF8A3D" },
  { name: "Swiggy", value: 2100, color: "#FFE27A" },
];

export default function DetailedDashboardPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Detailed Analytics</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Entry
            </Button>
          </div>
        </div>

        {/* Income Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Income Overview</CardTitle>
            <CardDescription>Your earnings over time</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="daily">
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
              <TabsContent value="daily" className="mt-4">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={incomeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#1A9BB6"
                      strokeWidth={2}
                      name="Earnings"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Income</p>
                <p className="text-2xl font-bold">{formatCurrency(3400)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-success">+12.5%</p>
                <p className="text-xs text-muted-foreground">vs last week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>Where your money goes</CardDescription>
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
                <p className="font-semibold mb-4">Total Expenses: {formatCurrency(5300)}</p>
                {expenseData.map((expense) => (
                  <div key={expense.name} className="flex items-center justify-between">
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

        {/* Platform Contribution */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Contribution</CardTitle>
            <CardDescription>Earnings by platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={platformData}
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
                    {platformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {platformData.map((platform) => (
                  <div key={platform.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: platform.color }}
                      />
                      <span>{platform.name}</span>
                    </div>
                    <span className="font-semibold">
                      {formatCurrency(platform.value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Link href="/dashboard">
            <Button variant="outline" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Earning
            </Button>
          </Link>
          <Link href="/expenses">
            <Button variant="outline" className="w-full">
              <Receipt className="h-4 w-4 mr-2" />
              Add Expense
            </Button>
          </Link>
          <Link href="/forecast">
            <Button variant="outline" className="w-full">
              <TrendingUp className="h-4 w-4 mr-2" />
              Forecast
            </Button>
          </Link>
          <Link href="/tax">
            <Button variant="outline" className="w-full">
              <DollarSign className="h-4 w-4 mr-2" />
              Tax Estimate
            </Button>
          </Link>
          <Link href="/savings">
            <Button variant="outline" className="w-full">
              <Target className="h-4 w-4 mr-2" />
              Savings Plan
            </Button>
          </Link>
        </div>
      </main>
      <BottomTabBar />
    </div>
  );
}

