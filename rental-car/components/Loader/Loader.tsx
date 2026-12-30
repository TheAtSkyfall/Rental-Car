"use client";

import { Oval } from "react-loader-spinner";
import css from "./Loader.module.css";
export default function Loading() {
  return (
    <div className={css.loaderContentWrapper} role="status">
      <Oval
        height={72}
        width={72}
        color="#00aad0"
        secondaryColor="#f2f2f2"
        strokeWidth={6}
        strokeWidthSecondary={6}
        ariaLabel="Loading cars"
        wrapperClass={css.spinner}
      />
      <div className={css.loaderDescriptionWrap}>
        <h2 className={css.loaderTitle}>Loading cars...</h2>
        <p>
          Please wait while we fetch the best <br /> cars for you
        </p>
      </div>
    </div>
  );
}
