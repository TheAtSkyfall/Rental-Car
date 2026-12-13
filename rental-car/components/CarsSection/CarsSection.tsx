"use client";

import { useState } from "react";
import CarsFilter from "./CarsFilter/CarsFilter";
import css from "./CarsSection.module.css";
import CarsList from "./CarsList/CarsList";

export default function CarsSection() {
  const [formData, setFormDataFiltr] = useState({
    brand: "",
    price: 0,
    minMileage: 0,
    maxMileage: 0,
  });

  function clearForm() {
    setFormDataFiltr({
      brand: "",
      price: 0,
      minMileage: 0,
      maxMileage: 0,
    });
  }
  return (
    <section className={`section ${css.sectionCar}`}>
      <div className="container">
        <h1 className="visually-hidden">Car rental catalog</h1>
        <CarsFilter setFormDataFiltr={setFormDataFiltr} clearForm={clearForm} />
        <CarsList formData={formData} clearForm={clearForm} />
      </div>
    </section>
  );
}
