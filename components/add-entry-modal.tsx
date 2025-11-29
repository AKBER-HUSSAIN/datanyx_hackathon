"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";
import { useState, useEffect } from "react";

const entrySchema = z.object({
  date: z.string(),
  time: z.string(),
  platformId: z.string().min(1, "Platform is required"),
  amount: z.number().min(1, "Amount must be greater than 0"),
  distance: z.number().optional(),
  expenseType: z
    .enum(["fuel", "service", "repairs", "penalties", "tolls", "tips", "misc"])
    .optional(),
  notes: z.string().optional(),
});

type EntryFormData = z.infer<typeof entrySchema>;

interface AddEntryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function AddEntryModal({ open, onOpenChange, onSuccess }: AddEntryModalProps) {
  const [entryType, setEntryType] = useState<"earning" | "expense">("earning");
  const [platforms, setPlatforms] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<EntryFormData>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().slice(0, 5),
    },
  });

  useEffect(() => {
    if (open) {
      loadPlatforms();
    }
  }, [open]);

  const loadPlatforms = async () => {
    try {
      const data = await apiClient.getPlatforms();
      setPlatforms(data);
    } catch (error) {
      console.error("Failed to load platforms:", error);
    }
  };

  const onSubmit = async (data: EntryFormData) => {
    setIsLoading(true);
    try {
      const entryData = {
        ...data,
        type: entryType,
        date: new Date(data.date + "T" + data.time).toISOString(),
      };
      await apiClient.createEntry(entryData);
      toast.success(
        `${entryType === "earning" ? "Earning" : "Expense"} added successfully!`
      );
      reset();
      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || "Failed to add entry");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Entry</DialogTitle>
          <DialogDescription>
            Track your earnings and expenses
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={entryType}
          onValueChange={(value) => setEntryType(value as "earning" | "expense")}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="earning">Earning</TabsTrigger>
            <TabsTrigger value="expense">Expense</TabsTrigger>
          </TabsList>
        </Tabs>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                {...register("date")}
                className={errors.date ? "border-accent" : ""}
              />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                {...register("time")}
                className={errors.time ? "border-accent" : ""}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="platform">Platform</Label>
            <Select
              onValueChange={(value) => setValue("platformId", value)}
              value={watch("platformId")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent>
                {platforms.map((platform) => (
                  <SelectItem key={platform.id} value={platform.id}>
                    {platform.name}
                  </SelectItem>
                ))}
                {platforms.length === 0 && (
                  <SelectItem value="" disabled>No platforms. Add one first.</SelectItem>
                )}
              </SelectContent>
            </Select>
            {errors.platformId && (
              <p className="text-sm text-accent mt-1">
                {errors.platformId.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="amount">Amount (₹)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              {...register("amount", { valueAsNumber: true })}
              className={errors.amount ? "border-accent" : ""}
            />
            {errors.amount && (
              <p className="text-sm text-accent mt-1">
                {errors.amount.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="distance">Distance (km)</Label>
            <Input
              id="distance"
              type="number"
              step="0.1"
              {...register("distance", { valueAsNumber: true })}
            />
          </div>

          {entryType === "expense" && (
            <div>
              <Label htmlFor="expenseType">Expense Type</Label>
              <Select
                onValueChange={(value) =>
                  setValue("expenseType", value as any)
                }
                value={watch("expenseType")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fuel">Fuel</SelectItem>
                  <SelectItem value="service">Service</SelectItem>
                  <SelectItem value="repairs">Repairs</SelectItem>
                  <SelectItem value="penalties">Penalties</SelectItem>
                  <SelectItem value="tolls">Tolls</SelectItem>
                  <SelectItem value="tips">Tips</SelectItem>
                  <SelectItem value="misc">Misc</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Input
              id="notes"
              {...register("notes")}
              placeholder="Optional notes"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Entry"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

