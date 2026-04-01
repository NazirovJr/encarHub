"use client";

import { useState, useEffect, useCallback } from "react";
import { Car } from "@/lib/types";
import FilterBar from "./FilterBar";
import CarGrid from "./CarGrid";

interface CatalogSectionProps {
  initialCars: Car[];
  initialTotal: number;
  makes: string[];
}

export default function CatalogSection({
  initialCars,
  initialTotal,
  makes,
}: CatalogSectionProps) {
  const [cars, setCars] = useState<Car[]>(initialCars);
  const [total, setTotal] = useState(initialTotal);
  const [loading, setLoading] = useState(false);
  const [selectedMake, setSelectedMake] = useState("");
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const fetchCars = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (selectedMake) params.set("make", selectedMake);
    if (yearFrom) params.set("yearFrom", yearFrom);
    if (yearTo) params.set("yearTo", yearTo);
    if (priceFrom) params.set("priceFrom", priceFrom);
    if (priceTo) params.set("priceTo", priceTo);
    params.set("limit", "100");

    try {
      const res = await fetch(`/api/cars?${params.toString()}`);
      const data = await res.json();
      setCars(data.cars);
      setTotal(data.total);
    } catch (error) {
      console.error("Failed to fetch cars:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedMake, yearFrom, yearTo, priceFrom, priceTo]);

  useEffect(() => {
    const hasFilters = selectedMake || yearFrom || yearTo || priceFrom || priceTo;
    if (hasFilters) {
      fetchCars();
    } else {
      setCars(initialCars);
      setTotal(initialTotal);
    }
  }, [selectedMake, yearFrom, yearTo, priceFrom, priceTo, fetchCars, initialCars, initialTotal]);

  const handleReset = () => {
    setSelectedMake("");
    setYearFrom("");
    setYearTo("");
    setPriceFrom("");
    setPriceTo("");
  };

  return (
    <>
      <FilterBar
        makes={makes}
        selectedMake={selectedMake}
        yearFrom={yearFrom}
        yearTo={yearTo}
        priceFrom={priceFrom}
        priceTo={priceTo}
        onMakeChange={setSelectedMake}
        onYearFromChange={setYearFrom}
        onYearToChange={setYearTo}
        onPriceFromChange={setPriceFrom}
        onPriceToChange={setPriceTo}
        onReset={handleReset}
        total={total}
      />
      <CarGrid cars={cars} loading={loading} />
    </>
  );
}
