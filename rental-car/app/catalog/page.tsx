import CarsSection from "@/components/CarsSection/CarsSection";
import TanStackQueryProvider from "@/components/TanStackQueryProvider/TanStackQueryProvider";

import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Car Rental Catalog",
  description:
    "Browse rental cars by brand, hourly price, and mileage. Compare available vehicles and find the right car for your next trip.",
};
export default function Catalog() {
  return (
    <main>
      <TanStackQueryProvider>
        <Suspense fallback={<p>Loading catalog...</p>}>
          <CarsSection />
        </Suspense>
      </TanStackQueryProvider>
    </main>
  );
}
