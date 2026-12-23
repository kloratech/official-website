import React from "react";
import { cn } from "@/lib/utils";

const box =
  "w-full rounded-px border-2 border-line bg-white px-4 py-3 text-base text-midnight outline-none transition-colors placeholder:text-[#767b9c] hover:border-glow focus:border-volt aria-[invalid=true]:border-alert";

const Field: React.FC<{ id?: string; label?: string; error?: string; children: React.ReactNode }> = ({ id, label, error, children }) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="mb-2 block font-semibold leading-snug">{label}</label>}
    {children}
    {error && <p id={`${id}-error`} className="mt-2 text-base font-medium text-alert">{error}</p>}
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }> = ({ className, label, error, id, ...props }) => (
  <Field id={id} label={label} error={error}>
    <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn(box, className)} {...props} />
  </Field>
);

export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }> = ({ className, label, error, id, ...props }) => (
  <Field id={id} label={label} error={error}>
    <textarea id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn(box, "min-h-32 resize-y", className)} {...props} />
  </Field>
);
