"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { FORM_SCHEMA_CONTACT } from "@/constants/regex";
import { TFormValues } from "@/features/contact/interfaces/contact.interface";
import WarningIcon from "@/components/icons/WarningIcon";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import { sendEmailAction } from "@/features/contact/hooks/useContactUs";
import { SOCIAL_DATA } from "@/constants/social";

const SendIcon = dynamic(() => import("@/icons/SendIcon"));
const LoadingIcon = dynamic(() => import("@/icons/LoadingIcon"));

const TOAST_STYLE = {
  background: "var(--color-paper-3)",
  color: "var(--color-ink)",
};

const CONTACT_LINKS = SOCIAL_DATA.filter((_s) => _s.title !== "Age");

const FieldError = ({ id, message }: { id: string; message?: string }) => (
  <p className="field__error" id={id} aria-live="polite">
    {message && (
      <>
        <WarningIcon width={18} height={18} stroke="currentColor" />
        {message}
      </>
    )}
  </p>
);

const ContactDetail = () => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState<boolean>(false);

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

    const result = await sendEmailAction(data);

    if (result?.success) {
      toast.success("Send Email Successfully ", { style: TOAST_STYLE });
      reset();
    } else {
      toast.error("Send Email Failed", { style: TOAST_STYLE });
    }

    setLoading(false);
  };

  return (
    <section className="hero-counter">
      <div className="container hero-counter__grid">
        <div className="hero-counter__text">
          <h1>Contact</h1>
          <p className="lead">
            The form sends an email to pkt.thanawat@gmail.com.
          </p>
          <dl className="facts">
            {CONTACT_LINKS.map((_s) => (
              <div key={_s.title} className="facts__row">
                <dt>{_s.title}</dt>
                <dd>
                  <a
                    href={_s.value}
                    target={_s.value.startsWith("http") ? "_blank" : undefined}
                    rel={
                      _s.value.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {_s.subTitle}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          ref={form}
          onSubmit={handleSubmit(onSubmit)}
          className="contact-form"
          noValidate
        >
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              className="input"
              type="text"
              aria-invalid={errors?.subject ? true : undefined}
              aria-describedby="subject-error"
              {...register("subject")}
            />
            <FieldError id="subject-error" message={errors.subject?.message} />
          </div>
          <div className="field-pair">
            <div className="field">
              <label htmlFor="full_name">Full name</label>
              <input
                id="full_name"
                className="input"
                type="text"
                autoComplete="name"
                aria-invalid={errors?.full_name ? true : undefined}
                aria-describedby="full_name-error"
                {...register("full_name")}
              />
              <FieldError
                id="full_name-error"
                message={errors.full_name?.message}
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                className="input"
                type="email"
                inputMode="email"
                autoComplete="email"
                aria-invalid={errors?.email ? true : undefined}
                aria-describedby="email-error"
                {...register("email")}
              />
              <FieldError id="email-error" message={errors.email?.message} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              className="input input--area"
              rows={8}
              aria-invalid={errors?.message ? true : undefined}
              aria-describedby="message-error"
              {...register("message")}
            />
            <FieldError id="message-error" message={errors.message?.message} />
          </div>
          <button
            type="submit"
            className="btn contact-form__send"
            disabled={loading}
            aria-busy={loading || undefined}
          >
            {loading ? (
              <LoadingIcon width={20} height={20} className="keep-motion" />
            ) : (
              <SendIcon width={20} height={20} />
            )}
            Send
          </button>
        </form>
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </section>
  );
};

export default ContactDetail;
