"use client";

import { Header } from "@/components/header";
import { BottomTabBar } from "@/components/bottom-tab-bar";
import { PlatformCard } from "@/components/platform-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/api";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

export default function PlatformsPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [platforms, setPlatforms] = useState<any[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPlatformName, setNewPlatformName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/signin");
      return;
    }
    if (isAuthenticated) {
      loadPlatforms();
    }
  }, [isAuthenticated, authLoading]);

  const loadPlatforms = async () => {
    try {
      const data = await apiClient.getPlatforms();
      setPlatforms(data);
    } catch (error) {
      console.error("Failed to load platforms:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPlatform = async () => {
    if (!newPlatformName.trim()) return;
    
    setIsLoading(true);
    try {
      await apiClient.createPlatform({ name: newPlatformName.trim() });
      toast.success("Platform added successfully!");
      setNewPlatformName("");
      setShowAddForm(false);
      loadPlatforms();
    } catch (error: any) {
      toast.error(error.message || "Failed to add platform");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Your Platforms</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {platforms.map((platform) => (
            <PlatformCard
              key={platform.id}
              platform={platform}
              earnings={0}
            />
          ))}

          {showAddForm ? (
            <Card>
              <CardContent className="p-6 space-y-4">
                <Input
                  placeholder="Platform name"
                  value={newPlatformName}
                  onChange={(e) => setNewPlatformName(e.target.value)}
                />
                <div className="flex gap-2">
                  <Button onClick={handleAddPlatform} className="flex-1" disabled={isLoading}>
                    {isLoading ? "Adding..." : "Add"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowAddForm(false);
                      setNewPlatformName("");
                    }}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="hover:border-primary/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center justify-center h-full min-h-[200px]">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Plus className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground mb-2">Add Other Platform</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAddForm(true)}
                  >
                    Add Platform
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <BottomTabBar />
    </div>
  );
}

