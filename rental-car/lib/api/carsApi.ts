import {
  ICars,
  ICarsData,
  ICarsFilter,
  IData,
  IPostRentalBody,
} from "@/types/cars";
import axios from "axios";

const carsApi = axios.create({
  baseURL: "https://car-rental-api.goit.study",
});

interface GetCarsProps {
  formData: IData;
  page: number;
  perPage?: number;
}

export async function getCars({
  formData,
  page,
  perPage = 12,
}: GetCarsProps): Promise<ICarsData> {
  const params: Record<string, string | number> = {
    page,
  };

  if (formData.brand.trim()) params.brand = formData.brand;
  if (formData.price > 0) params.price = formData.price;
  if (formData.minMileage > 0) params.minMileage = formData.minMileage;
  if (formData.maxMileage > 0) params.maxMileage = formData.maxMileage;

  const { data } = await carsApi.get<ICarsData>("/cars", {
    params: {
      ...params,
      perPage,
    },
  });
  return data;
}
export async function getCarsFilter(): Promise<ICarsFilter> {
  const { data } = await carsApi.get<ICarsFilter>("/cars/filters");
  return data;
}

export async function getCarsById(id: string): Promise<ICars> {
  const { data } = await carsApi.get<ICars>(`/cars/${id}`);
  return data;
}

interface PostCarRentalProps {
  id: string;
  body: IPostRentalBody;
}

interface PostResponse {
  message: string;
}

export async function postCarRental({
  id,
  body,
}: PostCarRentalProps): Promise<PostResponse> {
  const { data } = await carsApi.post<PostResponse>(
    `/cars/${id}/booking-requests`,
    body,
  );
  return data;
}
