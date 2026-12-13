"use client";

import { getCarsFilter } from "@/lib/api/carsApi";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Button from "@/components/Button/Button";
import { IData } from "@/types/cars";
import css from "./CarsFilter.module.css";
import FilterDropdown from "./FilterDropdown/FilterDropdown";

interface CarsFilterProps {
  setFormDataFiltr: (data: IData) => void;
  clearForm: () => void;
}

export default function CarsFilter({
  setFormDataFiltr,
  clearForm,
}: CarsFilterProps) {
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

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

  function handleClear() {
    setSelectedBrand("");
    setSelectedPrice("");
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
        <label className={css.labelForm} htmlFor="minMileage">
          Сar mileage / km
        </label>
        <div className={css.mileageInputs}>
          <input
            className={css.mileageInput}
            type="number"
            placeholder="From"
            name="minMileage"
            id="minMileage"
            min={0}
            step={1}
            max={1000000}
          />
          <input
            className={`${css.mileageInput} ${css.maxMileageInput}`}
            type="number"
            placeholder="To"
            name="maxMileage"
            min={0}
            step={1}
            max={1000000}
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
