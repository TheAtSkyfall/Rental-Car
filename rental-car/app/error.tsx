"use client";

import Link from "next/link";
import css from "./error.module.css";
type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorProps) {
  return (
    <main className={css.mainContainer}>
      <svg width={400} height={400} aria-hidden="true">
        <use href="/icons.svg#error" />
      </svg>
      <div className={css.errorDescriptionWrapper}>
        <h1 className={css.errorTitle}>Something went wrong</h1>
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
    </main>
  );
}
