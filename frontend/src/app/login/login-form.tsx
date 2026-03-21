"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { apiClient, isApiConfigured } from "@/lib/api-client";

type Mode = "signin" | "signup";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const [mode, setMode] = useState<Mode>("signin");
  const [formValues, setFormValues] = useState<FormValues>({
    email: "",
    password: "",
  });
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isApiConfigured) {
      setStatus("Missing NEXT_PUBLIC_API_URL environment variable.");
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      await apiClient.post(`/auth/${mode}`, formValues);

      router.replace("/");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const message =
          typeof error.response.data === "string"
            ? error.response.data
            : "Unable to authenticate.";
        setStatus(message);
        return;
      }

      const message = error instanceof Error ? error.message : "Unknown error";
      setStatus(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-2 rounded-full bg-zinc-100 p-1">
        {([
          { key: "signin", label: "Sign in" },
          { key: "signup", label: "Sign up" },
        ] as const).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setMode(tab.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              mode === tab.key
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form className="flex flex-col gap-y-5" onSubmit={handleSubmit}>
        <label className="space-y-2 text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            placeholder="you@email.com"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Password
          <input
            type="password"
            name="password"
            value={formValues.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          {isSubmitting
            ? mode === "signin"
              ? "Signing in..."
              : "Creating account..."
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>
        {status && (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}
