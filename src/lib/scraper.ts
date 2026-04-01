import { Car } from "./types";
import { saveCars } from "./storage";

const ENCAR_API_URL = "http://api.encar.com/search/car/list/premium";
const ENCAR_IMAGE_BASE = "https://ci.encar.com/carpicture";

interface EncarApiResponse {
  Count: number;
  SearchResults: EncarCar[];
}

interface EncarCar {
  Id: number;
  Manufacturer: string;
  Model: string;
  Badge: string;
  BadgeDetail: string;
  FormYear: number;
  Year: number;
  Mileage: number;
  Price: number;
  FuelType: string;
  Transmission: string;
  Photo: string;
  Photos: { location: string }[];
  ServiceCop498: number;
}

function buildSearchUrl(page: number, count: number): string {
  const params = new URLSearchParams({
    count: count.toString(),
    page: page.toString(),
    q: "(And.Hidden.N._.CarType.Y.)",
    sr: `|ModifiedDate|${(page - 1) * count}|${count}`,
    inav:
      "|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0|0",
  });
  return `${ENCAR_API_URL}?${params.toString()}`;
}

function getPhotoUrl(car: EncarCar): string {
  if (car.Photos && car.Photos.length > 0) {
    return car.Photos[0].location;
  }
  if (car.Photo) {
    return `${ENCAR_IMAGE_BASE}/${car.Photo}`;
  }
  return `${ENCAR_IMAGE_BASE}/${car.Id}_001.jpg`;
}

function normalizeCarData(raw: EncarCar): Car {
  return {
    id: raw.Id,
    make: raw.Manufacturer || "Unknown",
    model: raw.Model
      ? `${raw.Model}${raw.Badge ? " " + raw.Badge : ""}${raw.BadgeDetail ? " " + raw.BadgeDetail : ""}`
      : "Unknown",
    year: raw.FormYear || raw.Year,
    mileage: raw.Mileage || 0,
    price: raw.Price || 0,
    photo: getPhotoUrl(raw),
    fuel: raw.FuelType || "Gasoline",
    transmission: raw.Transmission || "Automatic",
    url: `https://www.encar.com/dc/dc_cardetailview.do?carid=${raw.Id}`,
  };
}

export async function scrapeEncar(
  pages: number = 5,
  perPage: number = 20
): Promise<Car[]> {
  const allCars: Car[] = [];

  for (let page = 1; page <= pages; page++) {
    try {
      const url = buildSearchUrl(page, perPage);
      const response = await fetch(url, {
        headers: {
          Accept: "application/json, text/javascript, */*; q=0.01",
          "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
          Referer: "https://www.encar.com/",
          Origin: "https://www.encar.com",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
      });

      if (!response.ok) {
        console.error(
          `Encar API page ${page} returned ${response.status}`
        );
        continue;
      }

      const data: EncarApiResponse = await response.json();
      if (data.SearchResults && data.SearchResults.length > 0) {
        const cars = data.SearchResults.map(normalizeCarData);
        allCars.push(...cars);
        console.log(
          `Page ${page}: fetched ${data.SearchResults.length} cars`
        );
      }
    } catch (error) {
      console.error(`Error fetching page ${page}:`, error);
    }
  }

  if (allCars.length > 0) {
    await saveCars(allCars);
    console.log(`Saved ${allCars.length} cars total`);
  } else {
    console.log("No cars fetched from API, keeping existing data");
  }

  return allCars;
}
