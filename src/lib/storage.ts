import { promises as fs } from "fs";
import path from "path";
import { Car } from "./types";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const DATA_FILE = path.join(DATA_DIR, "cars.json");

export async function saveCars(cars: Car[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(cars, null, 2), "utf-8");
}

export async function loadCars(): Promise<Car[]> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data) as Car[];
  } catch {
    return [];
  }
}

export async function getUniqueMakes(cars: Car[]): Promise<string[]> {
  const makes = [...new Set(cars.map((c) => c.make))];
  return makes.sort();
}
