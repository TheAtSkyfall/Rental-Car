import Image from "next/image";
import css from "./not-found.module.css";
import BackButton from "@/components/BackButton/BackButton";
export default function NotFoundPage() {
  return (
    <>
      <main className={css.notFoundGlobalWrapper}>
        <picture>
          <source srcSet="/image/not-found-webp.webp" type="image/webp" />
          <Image src="/image/not-found.png" alt="" width={400} height={400} />
        </picture>
        <h1 className={css.notFoundMessage}>404 - Not Found</h1>
        <BackButton />
      </main>
    </>
  );
}
