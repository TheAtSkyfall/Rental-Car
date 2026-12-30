import FavoriteList from "@/components/FavoriteList/FavoriteList";
import css from "./page.module.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Rental Favorite",
  description:
    "View your saved rental cars, compare their details, and find the right car for your next trip.",
};

export default function favorite() {
  return (
    <main>
      <section className="section">
        <div className="container">
          {" "}
          <h1 className={css.favoriteTitle}>Favorite</h1>
          <p className={css.subTitle}>You saved cars for quick acces</p>
          <FavoriteList />
        </div>
      </section>
    </main>
  );
}
