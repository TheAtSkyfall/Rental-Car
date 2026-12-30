import FavoriteList from "@/components/FavoriteList/FavoriteList";
import css from "./page.module.css";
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
