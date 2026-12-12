import CarDetailsBLock from "@/components/CarsDetailsBlock/CarsDetailsBlock";
import { getCarsById } from "@/lib/api/carsApi";
import Image from "next/image";
import css from "./page.module.css";
type Props = {
  params: Promise<{ carId: string }>;
};
export default async function CarDetails({ params }: Props) {
  const { carId } = await params;
  const car = await getCarsById(carId);
  return (
    <main>
      <section className="section">
        <div className="container">
          <div>
            <Image src={car.img} width={640} height={520} alt={car.brand} />
            <form action="">
              <input type="text" />
            </form>
          </div>
          <div>
            <CarDetailsBLock car={car} />
          </div>
        </div>
      </section>
    </main>
  );
}
