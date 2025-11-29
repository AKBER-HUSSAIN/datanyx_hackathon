"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const forgotPasswordSchema = z.object({
  phoneOrEmail: z.string().min(1, "Phone or email is required"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"request" | "otp" | "reset">("request");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    console.log("Forgot password data:", data);
    toast.success("OTP sent to your phone/email");
    setStep("otp");
  };

  const handleOTPSubmit = () => {
    toast.success("OTP verified!");
    setStep("reset");
  };

  const handleResetSubmit = () => {
    toast.success("Password reset successfully!");
    // Redirect to sign in
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Reset Password</CardTitle>
          <CardDescription>
            {step === "request" && "Enter your phone or email to receive OTP"}
            {step === "otp" && "Enter the OTP sent to your phone/email"}
            {step === "reset" && "Enter your new password"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "request" && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="phoneOrEmail">Phone or Email</Label>
                <Input
                  id="phoneOrEmail"
                  {...register("phoneOrEmail")}
                  className={errors.phoneOrEmail ? "border-accent" : ""}
                />
                {errors.phoneOrEmail && (
                  <p className="text-sm text-accent mt-1">
                    {errors.phoneOrEmail.message}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full">
                Send OTP
              </Button>
            </form>
          )}

          {step === "otp" && (
            <form onSubmit={(e) => { e.preventDefault(); handleOTPSubmit(); }} className="space-y-4">
              <div>
                <Label htmlFor="otp">OTP</Label>
                <Input id="otp" type="text" placeholder="Enter 6-digit OTP" maxLength={6} />
              </div>
              <Button type="submit" className="w-full">
                Verify OTP
              </Button>
            </form>
          )}

          {step === "reset" && (
            <form onSubmit={(e) => { e.preventDefault(); handleResetSubmit(); }} className="space-y-4">
              <div>
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" />
              </div>
              <div>
                <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                <Input id="confirmNewPassword" type="password" />
              </div>
              <Button type="submit" className="w-full">
                Reset Password
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter>
          <Link
            href="/auth/signin"
            className="text-sm text-primary hover:underline w-full text-center"
          >
            Back to Sign In
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}

