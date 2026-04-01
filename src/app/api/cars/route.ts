import { NextRequest, NextResponse } from "next/server";
import { loadCars } from "@/lib/storage";
import { getSeedCars } from "@/lib/seed";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const make = searchParams.get("make");
  const yearFrom = searchParams.get("yearFrom");
  const yearTo = searchParams.get("yearTo");
  const priceFrom = searchParams.get("priceFrom");
  const priceTo = searchParams.get("priceTo");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  let cars = await loadCars();

  if (cars.length === 0) {
    cars = getSeedCars();
  }

  if (make) {
    cars = cars.filter((c) => c.make === make);
  }
  if (yearFrom) {
    cars = cars.filter((c) => c.year >= parseInt(yearFrom));
  }
  if (yearTo) {
    cars = cars.filter((c) => c.year <= parseInt(yearTo));
  }
  if (priceFrom) {
    cars = cars.filter((c) => c.price >= parseInt(priceFrom));
  }
  if (priceTo) {
    cars = cars.filter((c) => c.price <= parseInt(priceTo));
  }

  const total = cars.length;
  const start = (page - 1) * limit;
  const paginated = cars.slice(start, start + limit);

  return NextResponse.json({
    cars: paginated,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}
