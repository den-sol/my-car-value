"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createReport, type CreateReportActionState } from "./actions";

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
  const [actionState, formAction] = useActionState<
    CreateReportActionState,
    FormData
  >(
    createReport,
    { status: "idle" },
  );

  return (
    <form className="space-y-6" action={formAction}>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Make
          <select
            name="make"
            defaultValue={defaultValues.make}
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
            defaultValue={defaultValues.country}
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
            defaultValue={defaultValues.model}
            placeholder="Corolla"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Year
          <input
            name="year"
            defaultValue={defaultValues.year}
            inputMode="numeric"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Mileage
          <input
            name="mileage"
            defaultValue={defaultValues.mileage}
            inputMode="numeric"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Price
          <input
            name="price"
            defaultValue={defaultValues.price}
            inputMode="numeric"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm focus:border-zinc-400 focus:outline-none"
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton />
        {actionState.status === "error" ? (
          <p className="text-sm text-rose-600">{actionState.message}</p>
        ) : null}
      </div>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
    >
      {pending ? "Saving..." : "Save report"}
    </button>
  );
}
