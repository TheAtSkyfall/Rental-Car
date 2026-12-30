"use client";

import { getCarsFilter } from "@/lib/api/carsApi";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Button from "@/components/Button/Button";
import { IData } from "@/types/cars";
import css from "./CarsFilter.module.css";
import FilterDropdown from "./FilterDropdown/FilterDropdown";

interface CarsFilterProps {
  handlerAdress: (data: IData) => void;
  clearForm: () => void;
  initialData: IData;
}

export default function CarsFilter({
  handlerAdress,
  clearForm,
  initialData,
}: CarsFilterProps) {
  const [selectedBrand, setSelectedBrand] = useState(initialData.brand);
  const [selectedPrice, setSelectedPrice] = useState(
    initialData.price.toString(),
  );
  const [selectedMin, setSelectedMin] = useState(
    initialData.minMileage.toString(),
  );
  const [selectedMax, setSelectedMax] = useState(
    initialData.maxMileage.toString(),
  );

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
    handlerAdress(data);
  }

  function handleClear() {
    setSelectedBrand("");
    setSelectedPrice("");
    setSelectedMin("");
    setSelectedMax("");
    clearForm();
  }

  return (
    <form action={getFormData} className={css.formFilter}>
      <fieldset className={css.fieldset}>
        <label className={css.labelForm} id="brand-label">
          Car brand
        </label>
        <FilterDropdown
          id="brand"
          name="brand"
          value={selectedBrand}
          placeholder="Choose a brand"
          options={brands}
          onChange={setSelectedBrand}
        />
      </fieldset>
      <fieldset className={css.fieldset}>
        <label className={css.labelForm} id="price-label">
          Price/ 1 hour
        </label>
        <FilterDropdown
          id="price"
          name="price"
          value={selectedPrice}
          placeholder="Choose a price"
          options={priceOptions.map(String)}
          formatValue={(price) => `To ${price}`}
          onChange={setSelectedPrice}
        />
      </fieldset>
      <fieldset className={`${css.fieldset} ${css.mileageField}`}>
        <legend className={`${css.labelForm} ${css.legend}`}>
          Car mileage / km
        </legend>
        <div className={css.mileageInputs}>
          <label className="visually-hidden" htmlFor="minMileage">
            Minimum mileage
          </label>
          <input
            className={css.mileageInput}
            type="number"
            value={selectedMin === "0" ? "" : selectedMin}
            placeholder="From"
            name="minMileage"
            id="minMileage"
            min={0}
            step={1}
            max={1000000}
            onChange={(event) => setSelectedMin(event.currentTarget.value)}
          />

          <label className="visually-hidden" htmlFor="maxMileage">
            Maximum mileage
          </label>
          <input
            className={`${css.mileageInput} ${css.maxMileageInput}`}
            type="number"
            placeholder="To"
            value={selectedMax === "0" ? "" : selectedMax}
            name="maxMileage"
            id="maxMileage"
            min={0}
            step={1}
            max={1000000}
            onChange={(event) => setSelectedMax(event.currentTarget.value)}
          />
        </div>
      </fieldset>
      <div className={css.btnWrapper}>
        <Button
          className={css.searchButton}
          textContent="Search"
          type="submit"
        />
        <Button
          className={css.clearButton}
          textContent="Clear filters"
          type="reset"
          handlerBtn={handleClear}
        />
      </div>
    </form>
  );
}
