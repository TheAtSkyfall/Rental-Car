"use client";

import { ICars } from "@/types/cars";
import Image from "next/image";
import css from "./CarItem.module.css";
import Link from "next/link";
import { useFavoritesStore } from "@/lib/store/useFavoritesStore";
interface CarItemProps {
  car: ICars;
}

export default function CarItem({ car }: CarItemProps) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorite = isFavorite(car.id);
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
        <button
          className={`${css.carBtnFavorite} ${
            isFavorite(car.id) ? css.carBtnFavoriteActive : ""
          }`}
          onClick={() => {
            toggleFavorite(car);
          }}
          type="button"
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `Remove from favorites ${car.brand} ${car.model}`
              : `Add to Favorite  ${car.brand} ${car.model}`
          }
        >
          <svg
            className={css.carBtnFavoriteIcon}
            width={16}
            height={16}
            aria-hidden
          >
            <use href="/icons.svg#heart" />
          </svg>
        </button>
      </div>
      <div className={css.carItemDescriptionWrap}>
        <h2 className={css.carItemTitle}>
          {car.brand}
          <span className={css.carItemModelName}> {car.model} </span>,{" "}
          {car.year}
        </h2>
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
        aria-label={`Read more about ${car.brand} ${car.model} ${car.year} opens in a new tab`}
      >
        Read more
      </Link>
    </li>
  );
}
