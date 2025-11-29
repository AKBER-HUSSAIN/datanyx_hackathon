"use client";

import { Button } from "@/components/ui/button";
import { Settings, User, LogOut } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { useAuth } from "@/lib/auth-context";

export function Header() {
  const { logout, user } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-colors">
      <div className="container flex h-14 items-center justify-between px-4">
        <Link href="/dashboard" className="flex items-center">
          <h1 className="text-xl font-bold text-primary">Gig Finance</h1>
        </Link>
        <div className="flex items-center gap-2">
          {user && (
            <span className="text-sm text-muted-foreground hidden md:block">
              {user.name}
            </span>
          )}
          <ThemeToggle />
          <Link href="/settings">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={logout} title="Logout">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

