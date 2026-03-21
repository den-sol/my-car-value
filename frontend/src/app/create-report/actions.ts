"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { countries } from "./constants";

export type CreateReportActionState = {
	status: "idle" | "error";
	message?: string;
};

function getCookieHeader(requestHeaders: Awaited<ReturnType<typeof headers>>) {
	return requestHeaders.get?.("cookie") || "";
}

export async function createReport(
	_: CreateReportActionState,
	formData: FormData,
): Promise<CreateReportActionState> {
	const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "";

	if (!apiBaseUrl) {
		return {
			status: "error",
			message: "Missing NEXT_PUBLIC_API_URL environment variable.",
		};
	}

	const make = String(formData.get("make") || "");
	const model = String(formData.get("model") || "");
	const year = Number(formData.get("year") || "");
	const mileage = Number(formData.get("mileage") || "");
	const price = Number(formData.get("price") || "");
	const country = String(formData.get("country") || "");

	const selectedCountry =
		countries.find((item) => item.label === country) || countries[0];

	const headerStore = headers();
	const requestHeaders =
		typeof (headerStore as { then?: unknown }).then === "function"
			? await headerStore
			: headerStore;

	const response = await fetch(`${apiBaseUrl}/reports`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			cookie: getCookieHeader(requestHeaders),
		},
		body: JSON.stringify({
			make,
			model,
			year,
			mileage,
			price,
			lat: selectedCountry.lat,
			lng: selectedCountry.lng,
		}),
	});

	if (!response.ok) {
		const message = await response.text();
		return {
			status: "error",
			message: message || "Unable to create report.",
		};
	}

	revalidateTag("reports", "default");
	redirect("/");
}
