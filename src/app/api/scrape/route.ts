import { NextRequest, NextResponse } from "next/server";
import { scrapeEncar } from "@/lib/scraper";

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const cars = await scrapeEncar(5, 20);
    return NextResponse.json({
      success: true,
      count: cars.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Scrape failed:", error);
    return NextResponse.json(
      { error: "Scrape failed", details: String(error) },
      { status: 500 }
    );
  }
}
