import { NextResponse } from "next/server";

type WakaTimeSummary = {
  range?: { date?: string };
  grand_total?: { total_seconds?: number };
};

export async function GET() {
  const shareUrl = process.env.WAKATIME_SHARE_URL?.trim();
  if (!shareUrl) return NextResponse.json({ data: null });

  try {
    const url = new URL(shareUrl);
    if (
      url.origin !== "https://wakatime.com" ||
      !url.pathname.startsWith("/share/") ||
      !url.pathname.endsWith(".json")
    ) {
      console.error("WAKATIME_SHARE_URL must be a WakaTime JSON share URL");
      return NextResponse.json({ data: null }, { status: 500 });
    }

    const response = await fetch(url, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("WakaTime Coding Activity returned HTTP", response.status);
      return NextResponse.json({ data: null }, { status: 502 });
    }

    const payload: { data?: (WakaTimeSummary | null)[] } | null =
      await response.json();
    if (!Array.isArray(payload?.data)) {
      console.error("Expected daily totals from the WakaTime Coding Activity feed");
      return NextResponse.json({ data: null }, { status: 502 });
    }

    const totals = new Map<string, number>();
    for (const summary of payload.data) {
      const date = summary?.range?.date;
      const seconds = summary?.grand_total?.total_seconds;
      if (
        typeof date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        typeof seconds === "number" &&
        Number.isFinite(seconds) &&
        seconds >= 0
      ) {
        totals.set(date, seconds);
      }
    }

    const data = Array.from(totals.entries())
      .sort(([first], [second]) => first.localeCompare(second))
      .slice(-7)
      .map(([date, seconds]) => ({ date, seconds }));
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Could not load WakaTime Coding Activity", {
      errorType: error instanceof Error ? error.name : "UnknownError",
    });
    return NextResponse.json({ data: null }, { status: 502 });
  }
}
