"use client";

import { useEffect, useState } from "react";
import Button from "../Button/Button";
import css from "./CarRentalForm.module.css";

import { postCarRental } from "@/lib/api/carsApi";
import { IPostRentalBody } from "@/types/cars";
import * as yup from "yup";
import { schemaRetalForm } from "@/lib/schema/schema";
import iziToast from "izitoast";
interface CarRentalFormProps {
  carId: string;
}

export default function CarRentalForm({ carId }: CarRentalFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [messageSucces, setMessageSucces] = useState<string>("");
  const [countLetter, setCountLetter] = useState<number>(0);

  const isErrrorName = errors.name !== undefined;
  const isErrrorEmail = errors.email !== undefined;
  const isErrrorComment = errors.comment !== undefined;

  function getFormData(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const values: IPostRentalBody = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    };

    if (formData.get("comment")) {
      values.comment = formData.get("comment") as string;
    }

    async function Validate() {
      try {
        await schemaRetalForm.validate(values, { abortEarly: false });
        const { message } = await postCarRental({
          id: carId,
          body: values,
        });
        setMessageSucces(message);
        form.reset();
        setCountLetter(0);
        setErrors({});
        iziToast.success({
          title: "Succes",
          position: "topRight",
        });
      } catch (error) {
        if (error instanceof yup.ValidationError) {
          const nextError: Record<string, string> = {};
          const validationErrors = error.inner.length ? error.inner : [error];

          iziToast.error({
            title: "Uncorrect form",
            position: "topRight",
          });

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
      <form className={css.formRentalCar} onSubmit={getFormData} noValidate>
        <fieldset className={css.fieldset}>
          <div className={css.inputErrorWrap}>
            {errors.name && <span className={css.spanError}>Name*</span>}
            <label className="visually-hidden" htmlFor="name">
              Name
            </label>
            <input
              name="name"
              className={`${css.input} ${errors.name ? css.inputError : ""}`}
              type="text"
              id="name"
              placeholder="Name*"
              aria-describedby={errors.name ? "errorName" : undefined}
              aria-invalid={isErrrorName}
            />
            {errors.name && (
              <svg
                width={24}
                height={24}
                className={css.inputErrorIcon}
                aria-hidden="true"
              >
                <use href="/icons.svg#error" />
              </svg>
            )}
            {errors.name && (
              <p className={css.error} id="errorName">
                {errors.name}
              </p>
            )}
          </div>
          <div className={css.inputErrorWrap}>
            {errors.email && <span className={css.spanError}>Email*</span>}
            <label className="visually-hidden" htmlFor="email">
              Email
            </label>
            <input
              name="email"
              className={`${css.input} ${errors.email ? css.inputError : ""}`}
              type="email"
              placeholder="Email*"
              id="email"
              aria-describedby={errors.email ? "errorEmail" : undefined}
              aria-invalid={isErrrorEmail}
            />
            {errors.email && (
              <svg
                width={24}
                height={24}
                className={css.inputErrorIcon}
                aria-hidden="true"
              >
                <use href="/icons.svg#error" />
              </svg>
            )}{" "}
            {errors.email && (
              <p className={css.error} id="errorEmail">
                {errors.email}
              </p>
            )}
          </div>
          <div className={css.inputErrorWrap}>
            <label className="visually-hidden" htmlFor="comment">
              Comment
            </label>
            <textarea
              className={`${css.textarea} ${errors.comment ? css.inputError : ""}`}
              name="comment"
              id="comment"
              placeholder="Comment"
              aria-describedby={errors.comment ? "errorComment" : undefined}
              aria-invalid={isErrrorComment}
              maxLength={200}
              onChange={(e) => {
                setCountLetter(e.currentTarget.value.length);
              }}
            />
            {countLetter > 0 && (
              <p
                className={
                  countLetter === 200 ? css.textCountLimit : css.textCount
                }
              >
                {countLetter}/200
              </p>
            )}
            {errors.comment && (
              <svg
                width={24}
                height={24}
                className={css.inputErrorIcon}
                aria-hidden="true"
              >
                <use href="/icons.svg#error" />
              </svg>
            )}
            {errors.comment && (
              <p className={css.error} id="errorComment">
                {errors.comment}
              </p>
            )}
          </div>
        </fieldset>
        <Button className={css.btn} textContent="Send" type="submit" />
      </form>
      {messageSucces && (
        <>
          <p className={css.messageSucces} role="status">
            {messageSucces}
          </p>
          <svg
            width={20}
            height={20}
            className={css.iconSucces}
            aria-hidden="true"
          >
            <use href="/icons.svg#checked" />
          </svg>
        </>
      )}
    </div>
  );
}
