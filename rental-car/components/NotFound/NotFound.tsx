import Image from "next/image";
import Button from "../Button/Button";
import css from "./NotFound.module.css";
interface NotFoundProps {
  clearForm: () => void;
}
export default function NotFound({ clearForm }: NotFoundProps) {
  return (
    <div className={css.notFoundWrapper}>
      <picture>
        <source srcSet="/image/not-found-webp.webp" type="image/webp" />
        <Image
          src="/image/not-found.png"
          alt="No cars found"
          width={400}
          height={400}
        />
      </picture>
      <div className={css.notFoundDescriptionWrapper}>
        <h2 className={css.notFountTitle}>No cars found</h2>
        <p>
          We couldn`t find any cars that match your current filters. Try
          changing your search criteria or reset the filters.
        </p>
      </div>
      <Button
        className={css.btnResetFilter}
        textContent="Reset Filter"
        type="reset"
        handlerBtn={clearForm}
      />
    </div>
  );
}
