"use client";

import { useState } from "react";
import Button from "../Button/Button";
import css from "./CarRentalForm.module.css";

import * as yup from "yup";
import { postCarRental } from "@/lib/api/carsApi";
import { IPostRentalBody } from "@/types/cars";

const schema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Enter at least 2 characters for your name.")
    .matches(/^[A-Za-zА-Яа-яІіЇїЄєҐґ' \-]+$/, {
      message: "Use only letters, spaces, hyphens, and apostrophes.",
      excludeEmptyString: true,
    })
    .required("Please enter your name."),
  email: yup
    .string()
    .trim()
    .email("Invalid email exaple email: exaple@gmail.com")
    .matches(/\.com$/i, {
      message: "Email must end with .com",
      excludeEmptyString: true,
    })
    .required("Please enter your email."),

  comment: yup
    .string()
    .trim()
    .max(200, "Shorten your comment to 200 characters or fewer.")
    .required("Comment is required"),
});

interface CarRentalFormProps {
  carId: string;
}

export default function CarRentalForm({ carId }: CarRentalFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [messageSucces, setMessageSucces] = useState<string>("");

  function getFormData(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const values: IPostRentalBody = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      comment: formData.get("comment") as string,
    };

    async function Validate() {
      try {
        await schema.validate(values, { abortEarly: false });
        const { message } = await postCarRental({
          id: carId,
          body: values,
        });
        setMessageSucces(message);
        form.reset();
        setErrors({});
      } catch (error) {
        if (error instanceof yup.ValidationError) {
          const nextError: Record<string, string> = {};
          const validationErrors = error.inner.length ? error.inner : [error];

          validationErrors.forEach(({ path, message }) => {
            if (path && !nextError[path]) {
              nextError[path] = message;
            }
          });
          setMessageSucces("");
          setErrors(nextError);
        }
      }
    }
    Validate();
  }

  return (
    <div className={css.contentFormWrapper}>
      <div>
        <p className={css.titleForm}>Book your car now</p>
        <p className={css.subTitleForm}>
          Stay connected! We are always ready to help you.
        </p>
      </div>
      <form className={css.formRentalCar} onSubmit={getFormData}>
        <fieldset className={css.fieldset}>
          <div className={css.inputErrorWrap}>
            {errors.name && <span className={css.spanError}>Name*</span>}
            <input
              name="name"
              className={`${css.input} ${errors.name ? css.inputError : ""}`}
              type="text"
              placeholder="Name*"
            />
            {errors.name && (
              <svg width={24} height={24} className={css.inputErrorIcon} aria-hidden="true">
                <use href="/icons.svg#error" />
              </svg>
            )}
            {errors.name && <p className={css.error}>{errors.name}</p>}
          </div>
          <div className={css.inputErrorWrap}>
            {errors.email && <span className={css.spanError}>Email*</span>}
            <input
              name="email"
              className={`${css.input} ${errors.email ? css.inputError : ""}`}
              type="text"
              placeholder="Email*"
            />{" "}
            {errors.email && (
              <svg width={24} height={24} className={css.inputErrorIcon} aria-hidden="true">
                <use href="/icons.svg#error" />
              </svg>
            )}{" "}
            {errors.email && <p className={css.error}>{errors.email}</p>}
          </div>
          <div className={css.inputErrorWrap}>
            <textarea
              className={`${css.textarea} ${errors.comment ? css.inputError : ""}`}
              name="comment"
              id="comment"
              placeholder="Comment"
            />
            {errors.comment && (
              <svg width={24} height={24} className={css.inputErrorIcon} aria-hidden="true">
                <use href="/icons.svg#error" />
              </svg>
            )}
            {errors.comment && <p className={css.error}>{errors.comment}</p>}
          </div>
        </fieldset>
        <Button className={css.btn} textContent="Send" type="submit" />
      </form>
      {messageSucces && (
        <>
          <p className={css.messageSucces} role="status">
            {messageSucces}
          </p>
          <svg width={20} height={20} className={css.iconSucces} aria-hidden="true">
            <use href="/icons.svg#checked" />
          </svg>
        </>
      )}
    </div>
  );
}
