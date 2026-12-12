import CarDetailsBLock from "@/components/CarsDetailsBlock/CarsDetailsBlock";
import { getCarsById } from "@/lib/api/carsApi";
import Image from "next/image";
import css from "./page.module.css";
import CarRentalForm from "@/components/CarRentalForm/CarRentalForm";
type Props = {
  params: Promise<{ carId: string }>;
};
export default async function CarDetails({ params }: Props) {
  const { carId } = await params;
  const car = await getCarsById(carId);
  return (
    <main>
      <section className="section">
        <div className={`container ${css.contentWrap}`}>
          <div className={css.formImageWrapper}>
            <Image
              className={css.mainImage}
              src={car.img}
              width={640}
              height={520}
              alt={car.brand}
            />
            <CarRentalForm carId={carId} />
          </div>
          <CarDetailsBLock car={car} />
        </div>
      </section>
    </main>
  );
}
