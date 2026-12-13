"use client";

import { useRouter } from "next/navigation";
import css from "./BackButton.module.css";
export default function BackButton() {
  const route = useRouter();

  function handleClickBackLink() {
    if (window.history.length > 1) {
      route.back();
    } else {
      route.push("/");
    }
  }

  return (
    <button className={css.btnBack} type="button" onClick={handleClickBackLink}>
      Go back
    </button>
  );
}
