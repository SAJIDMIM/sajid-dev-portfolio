// ============================================================
// SAJID.DEV - OPTIMIZED CV DOWNLOAD API
//
// Features:
// - Retrieve CV URL from environment variables.
// - Support Google Drive sharing URLs.
// - Cache the fetched PDF for faster downloads.
// - Revalidate cached PDF every hour.
// - Validate PDF content before returning it.
// - Force browser download.
// - Handle errors and request timeouts.
// ============================================================

import { NextResponse } from "next/server";

// Keep the route dynamic while caching the external PDF request.
export const dynamic = "force-dynamic";

// ============================================================
// GET - DOWNLOAD CV
// ============================================================

export async function GET() {
  try {
    // --------------------------------------------------------
    // 1. Read CV URL from environment variables
    // --------------------------------------------------------

    const cvUrl = process.env.NEXT_PUBLIC_PROFILE_CV_URL?.trim();

    if (!cvUrl) {
      return NextResponse.json(
        { error: "CV URL is not configured." },
        { status: 500 }
      );
    }

    // --------------------------------------------------------
    // 2. Detect Google Drive file ID
    // --------------------------------------------------------

    const driveMatch = cvUrl.match(
      /\/file\/d\/([^/]+)|[?&]id=([^&]+)/
    );

    // --------------------------------------------------------
    // 3. Generate direct download URL
    // --------------------------------------------------------

    const downloadUrl = driveMatch
      ? `https://drive.google.com/uc?export=download&id=${driveMatch[1] || driveMatch[2]}`
      : cvUrl;

    // --------------------------------------------------------
    // 4. Fetch PDF with server-side caching
    // --------------------------------------------------------

    const response = await fetch(downloadUrl, {
      method: "GET",
      cache: "force-cache",
      next: {
        revalidate: 3600,
      },
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      throw new Error(
        `CV download failed with status ${response.status}`
      );
    }

    // --------------------------------------------------------
    // 5. Read PDF content
    // --------------------------------------------------------

    const pdfBuffer = await response.arrayBuffer();

    if (pdfBuffer.byteLength === 0) {
      throw new Error("The downloaded CV file is empty.");
    }

    // --------------------------------------------------------
    // 6. Validate PDF signature
    // --------------------------------------------------------

    const pdfBytes = new Uint8Array(pdfBuffer);

    const pdfSignature = new TextDecoder().decode(
      pdfBytes.subarray(0, 5)
    );

    if (pdfSignature !== "%PDF-") {
      throw new Error(
        "The configured URL did not return a valid PDF file."
      );
    }

    // --------------------------------------------------------
    // 7. Return downloadable PDF
    // --------------------------------------------------------

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",

        "Content-Disposition":
          'attachment; filename="Mohomed-Sajid-CV.pdf"',

        "Content-Length": pdfBuffer.byteLength.toString(),

        "Cache-Control":
          "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",

        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    // --------------------------------------------------------
    // 8. Handle errors
    // --------------------------------------------------------

    console.error("CV Download Error:", error);

    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred.";

    return NextResponse.json(
      {
        error: "Unable to download the CV. Please try again.",
        details:
          process.env.NODE_ENV === "development"
            ? errorMessage
            : undefined,
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}