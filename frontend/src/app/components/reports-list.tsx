type Report = {
  id: number;
  price: number;
  make: string;
  model: string;
  year: number;
  mileage: number;
  approved: boolean;
};

type ReportsListProps = {
  reports: Report[];
  emptyMessage?: string;
  errorMessage?: string;
};

export type { Report };

export default function ReportsList({
  reports,
  emptyMessage = "No reports yet.",
  errorMessage,
}: ReportsListProps) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  if (errorMessage) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {errorMessage}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!reports.length ? (
        <div className="rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 text-sm text-zinc-600">
          {emptyMessage}
        </div>
      ) : null}
      {reports.map((report) => (
        <div
          key={report.id}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm"
        >
          <div>
            <p className="text-lg font-semibold text-zinc-900">
              {report.make} {report.model} · {report.year}
            </p>
            <p className="text-sm text-zinc-500">
              {report.mileage.toLocaleString()} miles
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-semibold text-zinc-900">
              {formatter.format(report.price)}
            </p>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                report.approved
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {report.approved ? "Approved" : "Pending"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
