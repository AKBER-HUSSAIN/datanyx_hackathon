import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { Platform } from "@/lib/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface PlatformCardProps {
  platform: Platform;
  earnings?: number;
}

export function PlatformCard({ platform, earnings = 0 }: PlatformCardProps) {
  return (
    <Card className="hover:border-primary/50 transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.02] hover:-translate-y-1 cursor-pointer group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="transition-all duration-300 group-hover:translate-x-1">
            <h3 className="text-lg font-semibold transition-colors duration-300">{platform.name}</h3>
            <p className="text-sm text-muted-foreground transition-colors duration-300">
              Last 7 days: {formatCurrency(earnings)}
            </p>
          </div>
          {platform.logo && (
            <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              <span className="text-xl transition-transform duration-300">{platform.name[0]}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Link href={`/platforms/${platform.id}`} className="w-full">
          <Button variant="outline" className="w-full transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
            View Analytics
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

