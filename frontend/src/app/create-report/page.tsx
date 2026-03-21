import type { Metadata } from "next";
import CreateReportForm from "./create-report-form";

export const metadata: Metadata = {
  title: "Create Report",
  description: "Submit a new car valuation report.",
};

const sampleMakes = ["Toyota", "Honda", "Ford", "Tesla", "BMW"];
const countries = [
  { label: "United States", lat: 37.0902, lng: -95.7129 },
  { label: "Canada", lat: 56.1304, lng: -106.3468 },
  { label: "United Kingdom", lat: 55.3781, lng: -3.436 },
  { label: "Germany", lat: 51.1657, lng: 10.4515 },
  { label: "United Arab Emirates", lat: 23.4241, lng: 53.8478 },
];

export default async function CreateReportPage() {
  const defaultValues = {
    make: sampleMakes[0],
    model: "",
    year: "2020",
    mileage: "30000",
    price: "15000",
    country: countries[0].label,
  };

  return (
    <div className="flex w-full items-start justify-center bg-zinc-50 px-6 py-16 text-zinc-900">
      <div className="w-full max-w-3xl rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-8 space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Report Builder
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Create Report</h1>
          <p className="text-base text-zinc-600">
            Provide details about the vehicle so we can estimate its market value.
          </p>
        </div>
        <CreateReportForm
          defaultValues={defaultValues}
          makes={sampleMakes}
          countries={countries}
        />
      </div>
    </div>
  );
}
