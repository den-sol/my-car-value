"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="px-6 py-16 text-zinc-900">
      <div className="mx-auto w-full max-w-3xl rounded-3xl border border-rose-200 bg-rose-50 p-8">
        <h2 className="text-2xl font-semibold text-rose-700">
          Something went wrong
        </h2>
        <p className="mt-3 text-sm text-rose-600">
          {error.message || "We could not load this page."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-full bg-rose-700 px-5 py-2 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
