import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant?: "default" | "success" | "warning" | "accent";
  className?: string;
}

export function KPICard({
  title,
  value,
  icon: Icon,
  variant = "default",
  className,
}: KPICardProps) {
  const variantStyles = {
    default: "border-primary/20 bg-primary/5",
    success: "border-success/20 bg-success/5",
    warning: "border-warning/20 bg-warning/5",
    accent: "border-accent/20 bg-accent/5",
  };

  const iconColors = {
    default: "text-primary",
    success: "text-success",
    warning: "text-warning",
    accent: "text-accent",
  };

  return (
    <Card className={cn("p-4 border-2 transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 cursor-pointer group", variantStyles[variant], className)}>
      <CardContent className="p-0">
        <div className="flex items-center justify-between">
          <div className="transition-all duration-300 group-hover:translate-x-1">
            <p className="text-sm text-muted-foreground mb-1 transition-colors duration-300">{title}</p>
            <p className="text-2xl font-bold transition-all duration-300 group-hover:scale-105">{formatCurrency(value)}</p>
          </div>
          <div className={cn("p-3 rounded-full bg-background transition-all duration-300 group-hover:scale-110 group-hover:rotate-6", iconColors[variant])}>
            <Icon className="h-6 w-6 transition-transform duration-300" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

