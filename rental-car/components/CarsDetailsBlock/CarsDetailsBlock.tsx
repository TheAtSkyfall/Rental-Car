import { ICars } from "@/types/cars";
import css from "./CarsDetailsBlock.module.css";
interface CarDetailsBLockProps {
  car: ICars;
}

export default function CarDetailsBLock({ car }: CarDetailsBLockProps) {
  return (
    <div className={css.detailsCarsWrapper}>
      <div className={css.mainDescription}>
        <div className={css.carTitleWrapper}>
          <h2 className={css.carTitle}>
            {car.brand} {car.model}, {car.year}
          </h2>
          <p className={css.carArticle}>Article: {car.stockNumber}</p>
        </div>
        <div className={css.carLocationWrapper}>
          <svg width={16} height={16} aria-hidden="true">
            <use href="/icons.svg#location" />
          </svg>
          <p>
            {car.location.city}, {car.location.country}
          </p>
        </div>
        <p className={css.carPrice}>${car.rentalPrice}</p>
        <p>{car.description}</p>
      </div>
      <div className={css.wrapperSubDescription}>
        <h3 className={css.carSubTitle}>Rental Conditions: </h3>
        <ul className={css.carList}>
          {car.rentalConditions.map((condition) => (
            <li className={css.carListItem} key={condition}>
              <svg width={16} height={16} aria-hidden="true">
                <use href="/icons.svg#checked" />
              </svg>
              {condition}
            </li>
          ))}
        </ul>
      </div>
      <div className={css.wrapperSubDescription}>
        <h3 className={css.carSubTitle}>Car Specifications: </h3>
        <ul className={css.carList}>
          <li className={css.carListItem}>
            {" "}
            <svg width={16} height={16} aria-hidden="true">
              <use href="/icons.svg#calendar" />
            </svg>
            Year: {car.year}
          </li>
          <li className={css.carListItem}>
            <svg width={16} height={16} aria-hidden="true">
              <use href="/icons.svg#car" />
            </svg>
            Type: {car.type}
          </li>
          <li className={css.carListItem}>
            <svg width={16} height={16} aria-hidden="true">
              <use href="/icons.svg#fuel-pump" />
            </svg>
            Fuel Consumption: {car.fuelConsumption}
          </li>
          <li className={css.carListItem}>
            <svg width={16} height={16} aria-hidden="true">
              <use href="/icons.svg#gear" />
            </svg>
            Engine: {car.engine}
          </li>

          <li className={css.carListItem}>
            <svg width={16} height={16} aria-hidden="true">
              <use href="/icons.svg#ph_road-horizon" />
            </svg>
            Mileage: {car.mileage} km
          </li>
        </ul>
      </div>
      <div>
        <h3 className={css.carSubTitle}>Features:</h3>
        <ul className={css.carList}>
          {car.features.map((featur) => (
            <li className={css.carListItem} key={featur}>
              {" "}
              <svg width={16} height={16} aria-hidden="true">
                <use href="/icons.svg#checked" />
              </svg>
              {featur}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
