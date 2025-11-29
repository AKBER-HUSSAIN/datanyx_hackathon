"use client";

import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EntryCard } from "@/components/entry-card";
import { mockEntries } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Search, Filter, TrendingUp } from "lucide-react";
import { useState } from "react";

const expenseEntries = mockEntries.filter((e) => e.type === "expense");

export default function ExpensesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEntries = expenseEntries.filter((entry) => {
    if (!searchQuery) return true;
    const platform = mockEntries.find((e) => e.id === entry.id);
    return platform?.notes?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Expenses</h1>
        </div>

        {/* Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Summary</CardTitle>
            <CardDescription>Current month expenses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
                <p className="text-2xl font-bold">{formatCurrency(5300)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">vs Last Month</p>
                <p className="text-2xl font-bold text-success">-8.5%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Top Category</p>
                <p className="text-2xl font-bold">Fuel</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search expenses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Expenses List */}
        <div className="space-y-3">
          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">No expenses found</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Monthly Summary Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Expense Trends</CardTitle>
            <CardDescription>Monthly breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-accent" />
                  <span className="text-sm">Fuel</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent"
                      style={{ width: "47%" }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium">{formatCurrency(2500)}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-primary" />
                  <span className="text-sm">Service</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: "23%" }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium">{formatCurrency(1200)}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-success" />
                  <span className="text-sm">Repairs</span>
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-success"
                      style={{ width: "15%" }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium">{formatCurrency(800)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <BottomTabBar />
    </div>
  );
}

