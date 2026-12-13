import { ICars } from "@/types/cars";
import Image from "next/image";
import css from "./CarItem.module.css";
import Link from "next/link";
interface CarItemProps {
  car: ICars;
}

export default function CarItem({ car }: CarItemProps) {
  return (
    <li className={css.carListItem}>
      <div className={css.carItemImageWrap}>
        <Image
          className={css.carItemImage}
          src={car.img}
          alt={`${car.brand} ${car.model} ${car.year}`}
          width={401}
          height={268}
          loading="lazy"
        />
      </div>
      <div className={css.carItemDescriptionWrap}>
        <p>
          {car.brand}
          <span className={css.carItemModelName}> {car.model} </span>,{" "}
          {car.year}
        </p>
        <p>${car.rentalPrice}</p>
      </div>
      <ul className={css.carItemMoreInfoList}>
        <li className={css.carItemMoreInfoListItem}>{car.location.city}</li>
        <li className={css.carItemMoreInfoListItem}>{car.location.country}</li>
        <li className={css.carItemMoreInfoListItem}>{car.rentalCompany}</li>
        <li className={css.carItemMoreInfoListItem}>{car.type}</li>
        <li className={css.carItemMoreInfoListItem}>{car.mileage} km</li>
      </ul>
      <Link
        className={css.carLinkReadMore}
        target="_blank"
        href={`/catalog/${car.id}`}
        rel="noopener noreferrer"
      >
        Read More
      </Link>
    </li>
  );
}
