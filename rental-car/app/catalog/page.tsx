import CarsSection from "@/components/CarsSection/CarsSection";
import TanStackQueryProvider from "@/components/TanStackQueryProvider/TanStackQueryProvider";

export default function Catalog() {
  return (
    <main>
      <TanStackQueryProvider>
        <CarsSection />
      </TanStackQueryProvider>
    </main>
  );
}
