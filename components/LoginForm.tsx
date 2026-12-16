"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Demo sign-in for the proposal. Nothing typed here is sent anywhere or stored:
// submitting just opens the sample dashboard. The live build uses real accounts
// with hashed passwords and two-step sign-in, as on the Longton Pharmacy platform.
export default function LoginForm({ variant }: { variant: "patient" | "staff" }) {
  const router = useRouter();
  const [step, setStep] = useState<"password" | "code">("password");
  const staff = variant === "staff";
  const next = staff ? "/admin" : "/account";

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (staff && step === "password") {
      setStep("code");
      return;
    }
    router.push(next);
  };

  const field =
    "mt-1.5 block w-full border border-border bg-background px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-primary";

  return (
    <form onSubmit={onSubmit} className="space-y-5" autoComplete="off">
      {step === "password" ? (
        <>
          <label className="block">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-foreground">Email</span>
            <input type="email" name="demo-email" placeholder={staff ? "you@thenineclinic.com" : "you@example.com"} className={field} autoComplete="off" />
          </label>
          <label className="block">
            <span className="flex items-center justify-between font-sans text-xs font-bold uppercase tracking-[0.12em] text-foreground">
              Password
              <a href="#" className="font-normal normal-case tracking-normal text-accent hover:text-foreground">Forgot password?</a>
            </span>
            <input type="password" name="demo-password" placeholder="••••••••" className={field} autoComplete="new-password" />
          </label>
        </>
      ) : (
        <label className="block">
          <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-foreground">Six-digit code</span>
          <span className="mt-1 block font-sans text-xs text-muted">Sent to your authenticator app. Staff accounts always use two-step sign-in.</span>
          <input inputMode="numeric" name="demo-code" placeholder="000 000" className={`${field} tracking-[0.4em]`} autoComplete="off" />
        </label>
      )}

      <button
        type="submit"
        className="w-full cursor-pointer bg-gold px-6 py-3.5 font-sans text-[15px] text-primary transition-colors duration-200 hover:bg-[#b6a37b]"
      >
        {staff ? (step === "password" ? "Continue" : "Sign in to the staff portal") : "Sign in"}
      </button>

      {!staff && (
        <p className="text-center font-sans text-sm text-muted">
          New patient?{" "}
          <a href="#" className="font-bold text-accent hover:text-foreground">Create an account</a>
        </p>
      )}

      <p className="border-l-2 border-gold bg-gold/15 px-4 py-3 font-sans text-xs leading-relaxed text-foreground">
        Demo only: any details work, and nothing you type is sent or stored. Press {staff ? "Continue" : "Sign in"} to see the sample {staff ? "staff portal" : "patient account"}.
      </p>
    </form>
  );
}
