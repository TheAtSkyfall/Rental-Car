"use client";

import { getCarsFilter } from "@/lib/api/carsApi";
import { useQuery } from "@tanstack/react-query";
import css from "./CarsFilter.module.css";
import Button from "@/components/Button/Button";
import { IData } from "@/types/cars";

interface CarsFilterProps {
  setFormDataFiltr: (data: IData) => void;
}

export default function CarsFilter({ setFormDataFiltr }: CarsFilterProps) {
  const catalogQuery = useQuery({
    queryKey: ["cars", "filters"],
    queryFn: getCarsFilter,
  });

  const brands = catalogQuery.data?.brands ?? [];
  const minPrice = catalogQuery.data?.price.min ?? 0;
  const maxPrice = catalogQuery.data?.price.max ?? 0;

  const priceOptions: number[] = [];

  for (let price = minPrice; price <= maxPrice; price += 10) {
    priceOptions.push(price);
  }

  function getFormData(formData: FormData) {
    const selectedBrand = formData.get("brand") ?? "";
    const selectedPrice = Number(formData.get("price") || 0);
    const minMileage = Math.round(Number(formData.get("minMileage"))) ?? 0;
    const maxMileage = Math.round(Number(formData.get("maxMileage"))) ?? 0;

    const data: IData = {
      brand: selectedBrand as string,
      price: selectedPrice,
      minMileage: minMileage,
      maxMileage: maxMileage,
    };
    setFormDataFiltr(data);
  }

  function clearForm() {
    setFormDataFiltr({
      brand: "",
      price: 0,
      minMileage: 0,
      maxMileage: 0,
    });
  }

  return (
    <form action={getFormData} className={css.formFilter}>
      <fieldset className={css.fieldset}>
        <label htmlFor="brand">Car brand</label>
        <div className={css.selectWrap}>
          <select name="brand" id="brand">
            <option value="">Choose a brand</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          <svg
            className={css.selectArrow}
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <use href="/icons.svg#arrow-down" />
          </svg>
        </div>
      </fieldset>
      <fieldset className={css.fieldset}>
        <label htmlFor="price">Price/ 1 hour</label>
        <div className={css.selectWrap}>
          <select name="price" id="price">
            <option value="">Choose a price</option>
            {priceOptions.map((price) => (
              <option key={price} value={price}>
                {price}
              </option>
            ))}
          </select>
          <svg
            className={css.selectArrow}
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <use href="/icons.svg#arrow-down" />
          </svg>
        </div>
      </fieldset>
      <fieldset className={`${css.fieldset} ${css.fieldsetMileage}`}>
        <label htmlFor="minMileage">Сar mileage / km</label>
        <div>
          <input type="number" placeholder="From" name="minMileage" />
          <input type="number" placeholder="To" name="maxMileage" />
        </div>
      </fieldset>
      <Button textContent="Search" type="submit" />
      <Button textContent="Clear filters" type="reset" handlerBtn={clearForm} />
    </form>
  );
}
