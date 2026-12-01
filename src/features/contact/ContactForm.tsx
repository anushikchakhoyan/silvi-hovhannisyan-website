
"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),

  subject: Yup.string()
    .required("Subject is required"),

  message: Yup.string()
    .min(10, "Message must contain at least 10 characters")
    .required("Message is required"),
});

export default function ContactForm() {
  const formik = useFormik<ContactFormValues>({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },

    validationSchema,

    onSubmit: async (values, { resetForm }) => {
      const serviceId =
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId =
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey =
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        toast.error("Email service is not configured.");
        return;
      }

      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: values.name,
            reply_to: values.email,
            subject: values.subject,
            message: values.message,
          },
          { publicKey }
        );

        toast.success("Message sent successfully!");
        resetForm();
      } catch (error) {
        console.error("EmailJS error:", error);
        toast.error("Something went wrong. Please try again.");
      }
    },
  });

  const fields = [
    {
      name: "name",
      label: "Your name",
      type: "text",
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
    },
    {
      name: "subject",
      label: "Subject",
      type: "text",
    },
  ] as const;

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="flex flex-col gap-5"
    >
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-2">
          <label htmlFor={field.name}>
            {field.label}
          </label>

          <input
            id={field.name}
            type={field.type}
            {...formik.getFieldProps(field.name)}
            aria-invalid={
              !!(
                formik.touched[field.name] &&
                formik.errors[field.name]
              )
            }
            className="rounded-lg border border-gray-300 p-3 outline-none focus:border-black"
          />

          {formik.touched[field.name] &&
            formik.errors[field.name] && (
              <p className="text-sm text-red-500">
                {formik.errors[field.name]}
              </p>
            )}
        </div>
      ))}

      <div className="flex flex-col gap-2">
        <label htmlFor="message">Your message</label>

        <textarea
          id="message"
          rows={5}
          {...formik.getFieldProps("message")}
          aria-invalid={
            !!(formik.touched.message && formik.errors.message)
          }
          className="resize-none rounded-lg border border-gray-300 p-3 outline-none focus:border-black"
        />

        {formik.touched.message && formik.errors.message && (
          <p className="text-sm text-red-500">
            {formik.errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={formik.isSubmitting}
        className="rounded-full bg-black px-6 py-4 text-white transition-opacity hover:opacity-80 disabled:opacity-50"
      >
        {formik.isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
