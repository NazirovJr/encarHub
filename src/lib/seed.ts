import { Car } from "./types";

const KOREAN_CARS: Omit<Car, "id">[] = [
  { make: "Hyundai", model: "Sonata DN8", year: 2023, mileage: 15200, price: 2480, photo: "https://images.unsplash.com/photo-1629897048514-3dd7414fe72a?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Kia", model: "K5 DL3", year: 2022, mileage: 32400, price: 2150, photo: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Genesis", model: "G80 RG3", year: 2023, mileage: 18700, price: 5200, photo: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Tucson NX4", year: 2022, mileage: 41200, price: 2350, photo: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Kia", model: "Sportage NQ5", year: 2023, mileage: 12800, price: 2780, photo: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=600&h=450&fit=crop", fuel: "Hybrid", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Genesis", model: "GV70 JK1", year: 2022, mileage: 28300, price: 4800, photo: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Grandeur IG", year: 2021, mileage: 52100, price: 2650, photo: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Kia", model: "Carnival KA4", year: 2023, mileage: 21500, price: 3450, photo: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Avante CN7", year: 2022, mileage: 35600, price: 1780, photo: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Kia", model: "EV6", year: 2023, mileage: 8900, price: 4200, photo: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=450&fit=crop", fuel: "Electric", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Ioniq 5", year: 2023, mileage: 11200, price: 3950, photo: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=600&h=450&fit=crop", fuel: "Electric", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Genesis", model: "G70 IK", year: 2021, mileage: 43200, price: 3100, photo: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Santa Fe TM", year: 2021, mileage: 58700, price: 2450, photo: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Kia", model: "Sorento MQ4", year: 2022, mileage: 29800, price: 3200, photo: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=450&fit=crop", fuel: "Hybrid", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Palisade LX2", year: 2023, mileage: 15800, price: 4100, photo: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Kia", model: "Stinger CK", year: 2021, mileage: 38500, price: 2900, photo: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Genesis", model: "GV80 JX1", year: 2023, mileage: 12400, price: 6500, photo: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Hyundai", model: "Kona SX2", year: 2024, mileage: 5200, price: 2280, photo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=450&fit=crop", fuel: "Hybrid", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "BMW", model: "520d G30", year: 2021, mileage: 62000, price: 3600, photo: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Mercedes-Benz", model: "E300 W213", year: 2022, mileage: 35200, price: 5100, photo: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "BMW", model: "X5 G05", year: 2022, mileage: 28900, price: 7200, photo: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=600&h=450&fit=crop", fuel: "Diesel", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Mercedes-Benz", model: "GLC300 X254", year: 2023, mileage: 14500, price: 6300, photo: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Audi", model: "A6 C8", year: 2022, mileage: 31000, price: 4500, photo: "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=600&h=450&fit=crop", fuel: "Gasoline", transmission: "Automatic", url: "https://www.encar.com" },
  { make: "Volvo", model: "XC60 SPA2", year: 2023, mileage: 18200, price: 4800, photo: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=450&fit=crop", fuel: "Hybrid", transmission: "Automatic", url: "https://www.encar.com" },
];

export function getSeedCars(): Car[] {
  return KOREAN_CARS.map((car, index) => ({
    ...car,
    id: 34000000 + index,
  }));
}
