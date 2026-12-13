"use client";

import { useForm } from "react-hook-form";
import { FORM_SCHEMA_CONTACT } from "@/constants/regex";
import { TFormValues } from "@/features/contact/interfaces/contact.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import { sendEmailAction } from "@/features/contact/hooks/useContactUs";
import SendIcon from "@/icons/SendIcon";
import LoadingIcon from "@/icons/LoadingIcon";

const ContactDetail = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TFormValues>({
    resolver: zodResolver(FORM_SCHEMA_CONTACT),
  });

  const onSubmit = async (data: TFormValues) => {
    try {
      const result = await sendEmailAction(data);
      if (result?.success) {
        toast.success("Message sent");
        reset();
        return;
      }
    } catch {
      // A failed server action leaves the draft intact for a retry.
    }
    toast.error("Couldn’t send your message. Try again or email me directly.");
  };

  const fields = [
    { name: "subject", label: "Subject", type: "text" },
    { name: "full_name", label: "Full name", type: "text" },
    { name: "email", label: "Email address", type: "email" },
    { name: "message", label: "Message", type: "textarea" },
  ] as const;

  return (
    <section className="panel">
      <h2 className="section-title mb-5">Contact</h2>
      <form
        className="grid gap-5 py-2 sm:grid-cols-2"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {fields.map(({ name, label, type }) => {
          const error = errors[name];
          const props = {
            ...register(name),
            className: "input",
            "aria-invalid": !!error,
            "aria-describedby": error ? `${name}-error` : undefined,
          };
          return (
            <label
              key={name}
              className={
                name === "message" || name === "subject" ? "sm:col-span-2" : ""
              }
            >
              {label}
              {type === "textarea" ? (
                <textarea rows={5} {...props} />
              ) : (
                <input
                  type={type}
                  autoComplete={
                    name === "full_name"
                      ? "name"
                      : name === "email"
                        ? "email"
                        : undefined
                  }
                  {...props}
                />
              )}
              {error && (
                <span
                  id={`${name}-error`}
                  className="text-yellow-primary mt-1 block text-sm"
                >
                  {error.message}
                </span>
              )}
            </label>
          );
        })}
        <button
          className="gold-button justify-self-end sm:col-span-2"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <LoadingIcon width={18} height={18} />
          ) : (
            <SendIcon width={18} height={18} />
          )}
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </form>
      <Toaster
        position="top-right"
        toastOptions={{ style: { background: "#222", color: "#fff" } }}
      />
    </section>
  );
};

export default ContactDetail;
