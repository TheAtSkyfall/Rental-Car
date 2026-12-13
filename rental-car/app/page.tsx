import Link from "next/link";
import styles from "./page.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find your perfect rental car",
  description: "Browse cars for rent and find one for your next trip.",
};

export default function Home() {
  return (
    <main>
      <section id="hero" className={`section ${styles.wrapperHeroSection}`}>
        <div className={styles.containerHero}>
          <div className={styles.wrapperDescription}>
            <h1>Find your perfect rental car</h1>
            <p className={styles.subtitle}>
              Reliable and budget-friendly rentals for any journey
            </p>
          </div>
          <div>
            <Link className={styles.linkCatalog} href="/catalog">
              View Catalog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
