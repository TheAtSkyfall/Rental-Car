"use client";

import { useState } from "react";
import CarsFilter from "./CarsFilter/CarsFilter";
import css from "./CarsSection.module.css";
import CarsList from "./CarsList/CarsList";
import { useRouter, useSearchParams } from "next/navigation";
import { IData } from "@/types/cars";

export default function CarsSection() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialData: IData = {
    brand: searchParams.get("brand") || "",
    price: Number(searchParams.get("price")) || 0,
    minMileage: Number(searchParams.get("minMileage")) || 0,
    maxMileage: Number(searchParams.get("maxMileage")) || 0,
  };

  const [formData, setFormDataFiltr] = useState<IData>(initialData);

  function handlerAdress(dataFilter: IData) {
    const params = new URLSearchParams(searchParams.toString());
    setFormDataFiltr(dataFilter);
    params.set("brand", dataFilter.brand);
    params.set("price", String(dataFilter.price));
    params.set("minMileage", String(dataFilter.minMileage));
    params.set("maxMileage", String(dataFilter.maxMileage));
    router.push(`/catalog?${params.toString()}`);
  }

  function clearForm() {
    setFormDataFiltr({
      brand: "",
      price: 0,
      minMileage: 0,
      maxMileage: 0,
    });
    router.push(`/catalog`);
  }
  return (
    <section className={`section ${css.sectionCar}`}>
      <div className="container">
        <h1 className="visually-hidden">Car rental catalog</h1>
        <CarsFilter
          handlerAdress={handlerAdress}
          clearForm={clearForm}
          initialData={initialData}
        />
        <CarsList formData={formData} clearForm={clearForm} />
      </div>
    </section>
  );
}
