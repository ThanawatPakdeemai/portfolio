"use client";

import { useState } from "react";
import { useForm, FieldError } from "react-hook-form";
import { FORM_SCHEMA_CONTACT } from "@/constants/regex";
import { TFormValues } from "@/features/contact/interfaces/contact.interface";
import WarningIcon from "@/components/icons/WarningIcon";
import SendIcon from "@/icons/SendIcon";
import LoadingIcon from "@/icons/LoadingIcon";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import { sendEmailAction } from "@/features/contact/hooks/useContactUs";

const TOAST_STYLE = {
  background: "#22211d",
  color: "#f4f1e6",
  border: "1px solid #5c584b",
  borderRadius: "2px",
};

const ErrorText = ({ id, error }: { id: string; error?: FieldError }) =>
  error ? (
    <p id={id} className="field-error" role="alert">
      <WarningIcon
        width={16}
        height={16}
        stroke="currentColor"
        fill="currentColor"
      />
      {error.message}
    </p>
  ) : null;

const ContactDetail = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TFormValues>({
    resolver: zodResolver(FORM_SCHEMA_CONTACT),
  });

  const onSubmit = async (data: TFormValues) => {
    setLoading(true);
    try {
      const result = await sendEmailAction(data);
      if (!result?.success) throw new Error("send failed");
      toast.success("Message sent. I'll reply by email soon.", {
        style: TOAST_STYLE,
      });
      reset();
    } catch {
      toast.error("Couldn't send. Please try again, or email me directly.", {
        style: TOAST_STYLE,
      });
    } finally {
      setLoading(false);
    }
  };

  const fieldProps = (name: keyof TFormValues) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <div className="p-5 sm:p-8">
      <p className="text-paint-dim max-w-[60ch]">
        Hiring, or need a website built? Send the details and I&rsquo;ll answer
        by email.
      </p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6"
      >
        <span className="tape" aria-hidden="true" />
        <div className="flex flex-col gap-5 pt-5">
          <h3 className="stencil text-paint text-[2rem]">Work request</h3>
          <div className="field">
            <label htmlFor="subject" className="field-label">
              Subject
            </label>
            <input className="input" type="text" {...fieldProps("subject")} />
            <ErrorText id="subject-error" error={errors.subject} />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="field">
              <label htmlFor="full_name" className="field-label">
                Full name
              </label>
              <input
                className="input"
                type="text"
                autoComplete="name"
                {...fieldProps("full_name")}
              />
              <ErrorText id="full_name-error" error={errors.full_name} />
            </div>
            <div className="field">
              <label htmlFor="email" className="field-label">
                Email address
              </label>
              <input
                className="input"
                type="email"
                autoComplete="email"
                {...fieldProps("email")}
              />
              <ErrorText id="email-error" error={errors.email} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea className="input area" {...fieldProps("message")} />
            <ErrorText id="message-error" error={errors.message} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="plate self-end sm:min-w-48"
          >
            {loading ? (
              <LoadingIcon width={20} height={20} aria-hidden="true" />
            ) : (
              <SendIcon width={20} height={20} aria-hidden="true" />
            )}
            {loading ? "Sending" : "Send request"}
          </button>
        </div>
      </form>
      <Toaster position="top-right" />
    </div>
  );
};

export default ContactDetail;
