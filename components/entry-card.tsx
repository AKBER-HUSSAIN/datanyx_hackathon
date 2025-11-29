import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowUpCircle, ArrowDownCircle } from "lucide-react";

interface EntryCardProps {
  entry: any; // Entry from API
  platformName?: string;
}

export function EntryCard({ entry, platformName }: EntryCardProps) {
  const isEarning = entry.type === "earning";
  const entryDate = entry.date ? new Date(entry.date) : new Date();

  return (
    <Card className="hover:border-primary/50 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 cursor-pointer group">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-full transition-all duration-300 ${
                isEarning ? "bg-success/10 group-hover:bg-success/20" : "bg-accent/10 group-hover:bg-accent/20"
              }`}
            >
              {isEarning ? (
                <ArrowUpCircle className="h-5 w-5 text-success transition-transform duration-300 group-hover:scale-110" />
              ) : (
                <ArrowDownCircle className="h-5 w-5 text-accent transition-transform duration-300 group-hover:scale-110" />
              )}
            </div>
            <div>
              <p className="font-semibold">
                {isEarning ? "Earning" : "Expense"}
              </p>
              <p className="text-sm text-muted-foreground">
                {platformName || "Unknown"} • {formatDate(entryDate)}
              </p>
              {entry.expenseType && (
                <p className="text-xs text-muted-foreground capitalize">
                  {entry.expenseType}
                </p>
              )}
            </div>
          </div>
          <div className="text-right">
            <p
              className={`text-lg font-bold ${
                isEarning ? "text-success" : "text-accent"
              }`}
            >
              {isEarning ? "+" : "-"}
              {formatCurrency(entry.amount)}
            </p>
            {entry.distance && (
              <p className="text-xs text-muted-foreground">
                {entry.distance} km
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

