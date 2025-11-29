"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";

const platforms = [
  "Uber",
  "Ola",
  "Zomato",
  "Swiggy",
  "Rapido",
  "Amazon Flex",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [workingHours, setWorkingHours] = useState(40);
  const [vehicleType, setVehicleType] = useState("");
  const [fuelCost, setFuelCost] = useState(5);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  s <= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s < step ? <CheckCircle2 className="h-5 w-5" /> : s}
              </div>
            ))}
          </div>
          {step === 1 && (
            <>
              <CardTitle>Welcome!</CardTitle>
              <CardDescription>
                Let's set up your profile to get started
              </CardDescription>
            </>
          )}
          {step === 2 && (
            <>
              <CardTitle>Platforms Used</CardTitle>
              <CardDescription>
                Select all platforms you work with
              </CardDescription>
            </>
          )}
          {step === 3 && (
            <>
              <CardTitle>Working Hours</CardTitle>
              <CardDescription>
                How many hours do you work per week?
              </CardDescription>
            </>
          )}
          {step === 4 && (
            <>
              <CardTitle>Vehicle Information</CardTitle>
              <CardDescription>Tell us about your vehicle</CardDescription>
            </>
          )}
          {step === 5 && (
            <>
              <CardTitle>You're All Set!</CardTitle>
              <CardDescription>Here are some tips to get started</CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="text-center py-8">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-12 w-12 text-primary" />
              </div>
              <p className="text-muted-foreground">
                Welcome to Gig Finance! We'll help you track your earnings and
                expenses.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              {platforms.map((platform) => (
                <div
                  key={platform}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedPlatforms.includes(platform)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => togglePlatform(platform)}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{platform}</span>
                    {selectedPlatforms.includes(platform) && (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </div>
              ))}
              <div className="mt-4">
                <Input
                  placeholder="Other platform name"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && e.currentTarget.value) {
                      setSelectedPlatforms([
                        ...selectedPlatforms,
                        e.currentTarget.value,
                      ]);
                      e.currentTarget.value = "";
                    }
                  }}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="hours">Hours per Week</Label>
                <Input
                  id="hours"
                  type="number"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(Number(e.target.value))}
                  min={1}
                  max={168}
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="vehicleType">Vehicle Type</Label>
                <Select value={vehicleType} onValueChange={setVehicleType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bike">Bike</SelectItem>
                    <SelectItem value="ev">EV</SelectItem>
                    <SelectItem value="scooter">Scooter</SelectItem>
                    <SelectItem value="car">Car</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="fuelCost">Fuel Cost per km (₹)</Label>
                <Input
                  id="fuelCost"
                  type="number"
                  step="0.1"
                  value={fuelCost}
                  onChange={(e) => setFuelCost(Number(e.target.value))}
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-semibold">Track Every Entry</p>
                    <p className="text-sm text-muted-foreground">
                      Record your earnings and expenses daily for accurate insights
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-semibold">Check Your Forecast</p>
                    <p className="text-sm text-muted-foreground">
                      Use the forecast feature to plan your income
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-semibold">Set Savings Goals</p>
                    <p className="text-sm text-muted-foreground">
                      Create goals and track your progress
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 mt-6">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            <Button onClick={handleNext} className="flex-1">
              {step === 5 ? "Get Started" : "Continue"}
              {step < 5 && <ArrowRight className="h-4 w-4 ml-2" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

