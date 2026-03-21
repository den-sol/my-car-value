"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ReportsList, { type Report } from "./reports-list";
import { apiClient, isApiConfigured } from "@/lib/api-client";

const STATUS = {
  idle: "idle",
  loading: "loading",
  error: "error",
  success: "success",
} as const;

type Status = (typeof STATUS)[keyof typeof STATUS];

export default function ReportsPanel() {
  const [status, setStatus] = useState<Status>(STATUS.idle);
  const [reports, setReports] = useState<Report[]>([]);
  const [message, setMessage] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const loadReports = async () => {
      if (!isApiConfigured) {
        setStatus(STATUS.error);
        setMessage("Missing NEXT_PUBLIC_API_URL for reports.");
        return;
      }

      setStatus(STATUS.loading);

      try {
        const response = await apiClient.get<Report[]>("/reports");

        if (!cancelled) {
          setReports(response.data);
          setStatus(STATUS.success);
          setMessage(response.data.length ? "" : "No reports yet.");
        }
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
          if (error.response.status === 401 || error.response.status === 403) {
            router.replace("/login");
            return;
          }
        }

        if (!cancelled) {
          const msg = error instanceof Error ? error.message : "Unknown error";
          setStatus(STATUS.error);
          setMessage(msg);
        }
      }
    };

    loadReports();

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (status === STATUS.loading) {
    return (
      <div className="grid gap-4">
        {[...Array(3)].map((_, index) => (
          <div
            key={`skeleton-${index}`}
            className="h-20 rounded-2xl border border-zinc-200 bg-gradient-to-r from-zinc-100 via-white to-zinc-100"
          />
        ))}
      </div>
    );
  }

  if (status === STATUS.error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {message}
      </div>
    );
  }

  return <ReportsList reports={reports} emptyMessage={message} />;
}
