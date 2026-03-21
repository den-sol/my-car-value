import type { Metadata } from "next";
import Link from "next/link";
import ReportsPanel from "./components/reports-panel";

export const metadata: Metadata = {
  title: "Reports",
  description: "Review the latest car valuation reports.",
};

export default async function Home() {
  return (
    <div className="bg-[radial-gradient(circle_at_top,_#fde68a,_#fef3c7_35%,_#f8fafc_70%)] px-6 py-16 text-zinc-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">
                Market Pulse
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
                Recent valuation reports
              </h1>
            </div>
            <Link
              className="inline-flex items-center justify-center rounded-full border border-zinc-900 px-5 py-2 text-sm font-semibold text-zinc-900 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white"
              href="/create-report"
            >
              New report
            </Link>
          </div>
          <p className="max-w-2xl text-lg text-zinc-600">
            Track submitted reports and keep an eye on the market. Approved
            valuations appear once moderators review the pricing details.
          </p>
        </header>

        <section className="rounded-[32px] border border-zinc-200 bg-white/70 p-8 shadow-sm backdrop-blur">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-zinc-900">All reports</h2>
            <span className="rounded-full bg-zinc-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Live
            </span>
          </div>
          <ReportsPanel />
        </section>
      </div>
    </div>
  );
}
