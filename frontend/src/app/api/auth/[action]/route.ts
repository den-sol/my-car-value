import { NextResponse } from "next/server";

type Params = {
  action: string;
};

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "";

export async function POST(
  request: Request,
  context: { params: Promise<Params> },
) {
  if (!backendUrl) {
    return NextResponse.json(
      { message: "Missing NEXT_PUBLIC_API_URL." },
      { status: 500 },
    );
  }

  const { action } = await context.params;


  if (action !== "signin" && action !== "signup") {
    return NextResponse.json({ message: "Invalid auth action." }, { status: 404 });
  }

  const body = await request.text();
  const response = await fetch(`${backendUrl}/auth/${action}`, {
    method: "POST",
    headers: {
      "Content-Type": request.headers.get("content-type") || "application/json",
      cookie: request.headers.get("cookie") || "",
    },
    body,
  });

  const responseBody = await response.text();
  const setCookie = response.headers.get("set-cookie");

  const headers: Record<string, string> = {
    "Content-Type": response.headers.get("content-type") || "application/json",
  };

  if (setCookie) {
    headers["Set-Cookie"] = setCookie;
  }

  return new NextResponse(responseBody, {
    status: response.status,
    headers,
  });
}
