import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CatalogSection from "@/components/CatalogSection";
import { loadCars } from "@/lib/storage";
import { getSeedCars } from "@/lib/seed";

export default async function Home() {
  let cars = await loadCars();
  if (cars.length === 0) {
    cars = getSeedCars();
  }

  const makes = [...new Set(cars.map((c) => c.make))].sort();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <HeroSection totalCars={cars.length} />
        <CatalogSection initialCars={cars} initialTotal={cars.length} makes={makes} />

        <footer id="about" className="bg-gray-900 text-gray-400 py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">E</span>
                  </div>
                  <span className="text-lg font-bold text-white">
                    EnCar<span className="text-blue-400">Hub</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed">
                  Premium Korean used cars from Encar.com. Data is automatically updated daily to ensure you see the latest listings.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#catalog" className="hover:text-white transition-colors">Browse Cars</a>
                  </li>
                  <li>
                    <a href="https://www.encar.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                      Encar.com
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">Data Source</h4>
                <p className="text-sm leading-relaxed">
                  All car listings are sourced from{" "}
                  <a
                    href="https://www.encar.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    encar.com
                  </a>
                  , South Korea&apos;s largest used car marketplace.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-500">
              EnCarHub &copy; {new Date().getFullYear()}. Data provided by Encar.com.
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
