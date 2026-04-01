interface HeroSectionProps {
  totalCars: number;
}

export default function HeroSection({ totalCars }: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMCAydjJoMnYtMmgtMnptMiAwaDJ2MmgtMnYtMnptMCAydjJoLTJ2LTJoMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
          Find Your Dream Car
        </h1>
        <p className="text-lg sm:text-xl text-blue-200/80 mb-10 max-w-2xl mx-auto">
          Browse premium Korean used cars from Encar.com. Updated daily with the best deals.
        </p>

        <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white">{totalCars.toLocaleString()}</div>
            <div className="text-sm text-blue-200/60 mt-1">Cars Listed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white">6+</div>
            <div className="text-sm text-blue-200/60 mt-1">Top Brands</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white">24h</div>
            <div className="text-sm text-blue-200/60 mt-1">Auto Updates</div>
          </div>
        </div>
      </div>
    </section>
  );
}
