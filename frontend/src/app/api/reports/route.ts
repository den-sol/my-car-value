import { NextResponse } from "next/server";

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "";

export async function GET(request: Request) {
  if (!backendUrl) {
    return NextResponse.json(
      { message: "Missing NEXT_PUBLIC_API_URL." },
      { status: 500 },
    );
  }

  const response = await fetch(`${backendUrl}/reports`, {
    headers: {
      cookie: request.headers.get("cookie") || "",
    },
    cache: "no-store",
  });

  const body = await response.text();

  return new NextResponse(body, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("content-type") || "application/json",
    },
  });
}

export async function POST(request: Request) {
  if (!backendUrl) {
    return NextResponse.json(
      { message: "Missing NEXT_PUBLIC_API_URL." },
      { status: 500 },
    );
  }

  const body = await request.text();
  const response = await fetch(`${backendUrl}/reports`, {
    method: "POST",
    headers: {
      "Content-Type": request.headers.get("content-type") || "application/json",
      cookie: request.headers.get("cookie") || "",
    },
    body,
  });

  const responseBody = await response.text();

  return new NextResponse(responseBody, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("content-type") || "application/json",
    },
  });
}
