"use client";

import { useFavoritesStore } from "@/lib/store/useFavoritesStore";
import CarItem from "../CarsSection/CarsList/CarItem/CarItem";
import css from "./FavoriteList.module.css";
import NotFound from "../NotFound/NotFound";
export default function FavoriteList() {
  const { favoriteCars } = useFavoritesStore();
  return (
    <div>
      <p className={css.countCar} aria-live="polite">
        {favoriteCars.length} cars in favorite
      </p>
      {favoriteCars.length === 0 ? (
        <NotFound isFavoriteList={true} />
      ) : (
        <ul className={css.carList}>
          {favoriteCars.map((car) => (
            <CarItem car={car} key={car.id} />
          ))}
        </ul>
      )}
    </div>
  );
}
