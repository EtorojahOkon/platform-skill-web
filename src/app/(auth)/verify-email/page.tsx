"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { Input, Button } from "@/components/ui";
import { useUserStore } from "@/store";
import { useRouter } from "next/navigation";

export default function VerifyEmailPage() {
  const router = useRouter();
  const { pendingEmail, user } = useUserStore();
  const { verifyEmail, loading, errors } = useAuth();
  const [code, setCode] = useState("");

  useEffect(() => {
    if (!pendingEmail && !user) {
      router.replace("/get-started");
    }
  }, [pendingEmail, user, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await verifyEmail(code);
  };

  if (!pendingEmail) {
      return null; // Don't render if redirecting
  }

  return (
    <>
      <AuthHeader
        title="Verify your email"
        subtitle={`We've sent a 6-digit code to ${pendingEmail}`}
      />
      
      <form className="space-y-6" onSubmit={handleSubmit}>
        <Input
            id="code"
            name="code"
            type="text"
            label="Verification Code"
            autoComplete="one-time-code"
            required
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').substring(0, 6))}
            error={errors.code || (typeof errors === 'string' ? errors : undefined)} 
            disabled={loading}
            helperText="Enter the 6-digit code from your email"
            className="text-center text-2xl tracking-widest"
        />

        <div>
          <Button type="submit" loading={loading} disabled={code.length !== 6 || loading}>
            Verify Email <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-center text-sm text-slate-600">
            Didn't receive the code?{" "}
            <button 
                type="button" 
                className="font-medium text-blue-600 hover:text-blue-500 disabled:opacity-50"
                onClick={() => {/* TODO: Implement resend logic */}}
                disabled={loading}
            >
                Resend
            </button>
        </p>
      </form>
    </>
  );
}
