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

  return (
    <section className={`section ${css.sectionCar}`}>
      <div className="container">
        <CarsFilter setFormDataFiltr={setFormDataFiltr} />
        <CarsList formData={formData} />
      </div>
    </section>
  );
}
