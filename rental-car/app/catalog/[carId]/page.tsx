import CarDetailsBLock from "@/components/CarsDetailsBlock/CarsDetailsBlock";
import { getCarsById } from "@/lib/api/carsApi";
import Image from "next/image";
import css from "./page.module.css";
import CarRentalForm from "@/components/CarRentalForm/CarRentalForm";
import axios from "axios";
import { notFound } from "next/navigation";
import { Metadata } from "next";

type Props = {
  params: Promise<{ carId: string }>;
};

export const metadata: Metadata = {
  title: "Car Rental Details",
  description:
    "Explore rental car details, including features, specifications, rental conditions, and pricing.",
};

export default async function CarDetails({ params }: Props) {
  let car;
  let carId;
  try {
    carId = (await params).carId;
    car = await getCarsById(carId);
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      [400, 404].includes(error.response?.status ?? 0)
    ) {
      notFound();
    }
    throw error;
  }

  return (
    <main>
      <section className="section">
        <div className={`container ${css.contentWrap}`}>
          <h1 className="visually-hidden">
            Details {car.brand} {car.model}, {car.year}
          </h1>
          <div className={css.carOverview}>
            <div className={css.leftColumn}>
              <Image
                className={css.mainImage}
                src={car.img}
                width={640}
                height={520}
                alt={`${car.brand} ${car.model} ${car.year}`}
              />
              <div className={css.rentalFormWrapper}>
                <CarRentalForm carId={carId} />
              </div>
            </div>
            <div className={css.detailsWrapper}>
              <CarDetailsBLock car={car} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
