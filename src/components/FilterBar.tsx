"use client";

interface FilterBarProps {
  makes: string[];
  selectedMake: string;
  yearFrom: string;
  yearTo: string;
  priceFrom: string;
  priceTo: string;
  onMakeChange: (make: string) => void;
  onYearFromChange: (year: string) => void;
  onYearToChange: (year: string) => void;
  onPriceFromChange: (price: string) => void;
  onPriceToChange: (price: string) => void;
  onReset: () => void;
  total: number;
}

export default function FilterBar({
  makes,
  selectedMake,
  yearFrom,
  yearTo,
  priceFrom,
  priceTo,
  onMakeChange,
  onYearFromChange,
  onYearToChange,
  onPriceFromChange,
  onPriceToChange,
  onReset,
  total,
}: FilterBarProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 15 }, (_, i) => currentYear - i);

  const hasFilters = selectedMake || yearFrom || yearTo || priceFrom || priceTo;

  return (
    <div id="catalog" className="bg-white border-b border-gray-200 sticky top-16 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedMake}
            onChange={(e) => onMakeChange(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Brands</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <select
              value={yearFrom}
              onChange={(e) => onYearFromChange(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Year from</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <span className="text-gray-400 text-sm">-</span>
            <select
              value={yearTo}
              onChange={(e) => onYearToChange(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Year to</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={priceFrom}
              onChange={(e) => onPriceFromChange(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Price from</option>
              <option value="1000">1,000</option>
              <option value="2000">2,000</option>
              <option value="3000">3,000</option>
              <option value="4000">4,000</option>
              <option value="5000">5,000</option>
            </select>
            <span className="text-gray-400 text-sm">-</span>
            <select
              value={priceTo}
              onChange={(e) => onPriceToChange(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Price to</option>
              <option value="2000">2,000</option>
              <option value="3000">3,000</option>
              <option value="4000">4,000</option>
              <option value="5000">5,000</option>
              <option value="7000">7,000</option>
              <option value="10000">10,000</option>
            </select>
          </div>

          {hasFilters && (
            <button
              onClick={onReset}
              className="px-3 py-2 text-sm text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              Reset
            </button>
          )}

          <div className="ml-auto text-sm text-gray-500">
            <span className="font-semibold text-gray-700">{total}</span> cars found
          </div>
        </div>
      </div>
    </div>
  );
}
