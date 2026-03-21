"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { apiClient, isApiConfigured } from "@/lib/api-client";

type FormValues = {
  make: string;
  model: string;
  year: string;
  mileage: string;
  price: string;
  country: string;
};

type CountryOption = {
  label: string;
  lat: number;
  lng: number;
};

type CreateReportFormProps = {
  defaultValues: FormValues;
  makes: string[];
  countries: CountryOption[];
};

export default function CreateReportForm({
  defaultValues,
  makes,
  countries,
}: CreateReportFormProps) {
  const [formValues, setFormValues] = useState<FormValues>(defaultValues);
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("Saving report...");

    try {
      if (!isApiConfigured) {
        throw new Error("Missing NEXT_PUBLIC_API_URL environment variable.");
      }
      const selectedCountry =
        countries.find((country) => country.label === formValues.country) ||
        countries[0];

      await apiClient.post("/reports", {
        make: formValues.make,
        model: formValues.model,
        year: Number(formValues.year),
        mileage: Number(formValues.mileage),
        price: Number(formValues.price),
        lat: selectedCountry.lat,
        lng: selectedCountry.lng,
      });

      setStatus("Report created. Redirecting...");
      router.push("/");
      router.refresh();
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const message =
          typeof error.response.data === "string"
            ? error.response.data
            : "Unable to save report.";
        setStatus(`Failed to save: ${message}`);
        return;
      }

      const message = error instanceof Error ? error.message : "Unknown error";
      setStatus(`Failed to save: ${message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Make
          <select
            name="make"
            value={formValues.make}
            onChange={handleChange}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          >
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Country
          <select
            name="country"
            value={formValues.country}
            onChange={handleChange}
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          >
            {countries.map((country) => (
              <option key={country.label} value={country.label}>
                {country.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Model
          <input
            name="model"
            value={formValues.model}
            onChange={handleChange}
            placeholder="Corolla"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Year
          <input
            name="year"
            value={formValues.year}
            onChange={handleChange}
            inputMode="numeric"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Mileage
          <input
            name="mileage"
            value={formValues.mileage}
            onChange={handleChange}
            inputMode="numeric"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Price
          <input
            name="price"
            value={formValues.price}
            onChange={handleChange}
            inputMode="numeric"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          {isSubmitting ? "Saving..." : "Save report"}
        </button>
        {status && <p className="text-sm text-zinc-600">{status}</p>}
      </div>
    </form>
  );
}
