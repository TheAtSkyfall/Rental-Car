export interface ICars {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: number;
  engine: string;
  rentalPrice: string;
  rentalCompany: string;
  rentalConditions: string[];
  mileage: number;
  stockNumber: number;
  features: string[];
  location: {
    country: string;
    city: string;
    address: string;
  };
  createdAt: string;
  updatedAt: string;
}
export interface ICarsData {
  cars: ICars[];
  totalCars: number;
  totalPages: number;
  page: number;
  perPage: number;
}
export interface ICarsFilter {
  brands: string[];
  price: {
    min: number;
    max: number;
  };
}

export interface IData {
  brand: string;
  price: number;
  minMileage: number;
  maxMileage: number;
}

export interface IPostRentalBody {
  name: string;
  email: string;
  comment?: string;
}
