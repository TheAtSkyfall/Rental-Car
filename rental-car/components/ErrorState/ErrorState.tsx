import Link from "next/link";
import css from "../../app/error.module.css";

interface ErrorState {
  reset: () => void;
}

export default function ErrorState({ reset }: ErrorState) {
  return (
    <div className={css.mainContainer}>
      <svg width={400} height={400} aria-hidden="true">
        <use href="/icons.svg#error" />
      </svg>
      <div className={css.errorDescriptionWrapper}>
        <h2 className={css.errorTitle}>Something went wrong</h2>
        <p className={css.errorSubTitle}>
          Sorry, something unexpected happened. Try again or go back home.
        </p>
      </div>
      <button className={css.resetBtn} type="button" onClick={reset}>
        Try again
      </button>
      <Link className={css.backLink} href="/">
        Go home
      </Link>
    </div>
  );
}
