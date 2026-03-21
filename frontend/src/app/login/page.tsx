import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in or create an account to manage your reports.",
};

export default function LoginPage() {
  return (
    <div className="bg-[radial-gradient(circle_at_top,_#dbeafe,_#eff6ff_40%,_#f8fafc_70%)] px-6 py-16 text-zinc-900">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <header className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">
            Access
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">
            Sign in to your account
          </h1>
          <p className="text-base text-zinc-600">
            Create a new account or sign in to manage your reports.
          </p>
        </header>
        <div className="rounded-[28px] border border-zinc-200 bg-white/80 p-8 shadow-sm backdrop-blur">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
