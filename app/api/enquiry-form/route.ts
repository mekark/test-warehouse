import { NextRequest, NextResponse } from "next/server";

const UPSTREAM_ENDPOINT =
  process.env.ENQUIRY_API_URL || "https://api.mekark.com/api/enquiry-form";

function resolveUpstreamOrigin(request: NextRequest) {
  const directOrigin = request.headers.get("origin");

  if (directOrigin) {
    return directOrigin;
  }

  const forwardedHost =
    request.headers.get("x-forwarded-host") || request.headers.get("host");

  const forwardedProto = request.headers.get("x-forwarded-proto") || "https";

  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }

  return new URL(request.url).origin;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const origin = request.headers.get("origin");
    const referer = request.headers.get("referer");

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request. Please refresh the page and try again.",
        },
        { status: 400 },
      );
    }

    if (!body.name || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your name and phone number.",
        },
        { status: 400 },
      );
    }

    const upstreamOrigin = resolveUpstreamOrigin(request);

    const payload = {
      ...body,
      sourceDomain:
        body.sourceDomain ||
        (origin ? new URL(origin).hostname : undefined) ||
        (referer ? new URL(referer).hostname : undefined),
      sourceUrl:
        body.sourceUrl ||
        body.pageUrl ||
        referer ||
        origin ||
        undefined,
    };

    // FIRE & FORGET
    const response = await fetch(UPSTREAM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin || upstreamOrigin,
        ...(referer ? { Referer: referer } : {}),
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const responseText = await response.text();

    console.log("UPSTREAM STATUS:", response.status);
    console.log("UPSTREAM RESPONSE:", responseText);

    if (!response.ok) {
      const isClientError = response.status >= 400 && response.status < 500;

      return NextResponse.json(
        {
          success: false,
          message: isClientError
            ? "We couldn't accept your details. Please check the form and try again."
            : "Our server is having trouble right now. Please try again in a moment or call us directly.",
        },
        { status: isClientError ? 400 : 502 },
      );
    }

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error("API route error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your enquiry. Please try again or call us directly.",
      },
      { status: 500 },
    );
  }
}
