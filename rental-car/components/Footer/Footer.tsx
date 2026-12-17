"use client";
import * as yup from "yup";
import Button from "../Button/Button";
import { OneEmailInputScema } from "@/lib/schema/schema";
import { useState } from "react";
import css from "./Footer.module.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
export default function Footer() {
  const [error, setError] = useState<Record<string, string>>({});
  function getDataInput(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email: string = formData.get("email") as string;
    try {
      OneEmailInputScema.validateSync({ email });
      event.currentTarget.reset();
      setError({});
      iziToast.success({ title: "Email send", position: "topRight" });
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const errorEmail: Record<string, string> = { email: error.message };
        iziToast.error({
          message: errorEmail.email,
          position: "topRight",
        });
        setError(errorEmail);
      }
    }
  }

  return (
    <footer className={css.footer}>
      <section className={`${css.sectionFooter}`}>
        <svg width={120} height={16}>
          <use href="/Logo.svg" />
        </svg>
        <form className={css.formFooter} onSubmit={getDataInput} noValidate>
          <label htmlFor="email" className={css.label}>
            Stay updated
          </label>
          <div className={css.inputWrapper}>
            <div className={css.inputErrorWrap}>
              <input
                className={`${css.input} ${error.email ? css.inputError : ""}`}
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email"
              />
              {error.email && (
                <svg width={16} height={16} className={css.inputErrorIcon}>
                  <use href="/icons.svg#error" />
                </svg>
              )}
            </div>
            <Button
              className={css.btnTextMe}
              textContent="Text me"
              type="submit"
            />
          </div>
          {error.email && <p className={css.error}>{error.email}</p>}
        </form>
      </section>
    </footer>
  );
}
