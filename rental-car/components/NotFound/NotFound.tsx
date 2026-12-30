import Image from "next/image";
import Button from "../Button/Button";
import css from "./NotFound.module.css";
import Link from "next/link";
interface NotFoundProps {
  clearForm?: () => void;
  isFavoriteList?: boolean;
}
export default function NotFound({ clearForm, isFavoriteList }: NotFoundProps) {
  return (
    <div className={css.notFoundWrapper}>
      <picture>
        <source srcSet="/image/not-found-webp.webp" type="image/webp" />
        <Image src="/image/not-found.png" alt="" width={400} height={400} />
      </picture>
      <div className={css.notFoundDescriptionWrapper}>
        <h2 className={css.notFountTitle}>
          {isFavoriteList ? "No favorite cars yet" : "No cars found"}
        </h2>
        <p>
          {isFavoriteList
            ? "Tap the heart icon on any car to save it here. Your favorite cars will be waiting for you on this page."
            : "We couldn`t find any cars that match your current filters. Try changing your search criteria or reset the filters."}
        </p>
      </div>
      {isFavoriteList ? (
        <Link className={css.btnResetFilter} href={"/catalog"}>
          Browse cars in the catalog
        </Link>
      ) : (
        <Button
          className={css.btnResetFilter}
          textContent="Reset Filter"
          type="button"
          handlerBtn={clearForm}
        />
      )}
    </div>
  );
}
