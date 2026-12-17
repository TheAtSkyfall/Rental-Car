import * as yup from "yup";

export const schemaRetalForm = yup.object({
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
    .max(200, "Shorten your comment to 200 characters or fewer."),
});
export const OneEmailInputScema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Invalid email exaple email: exaple@gmail.com")
    .matches(/\.com$/i, {
      message: "Email must end with .com",
      excludeEmptyString: true,
    })
    .required("Please enter your email."),
});
