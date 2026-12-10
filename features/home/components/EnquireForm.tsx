"use client";

import Image from "next/image";
import { type FormEvent, type ReactNode, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { ENQUIRE, RESIDENCES } from "../data/home-content";

const inputBase =
  "h-12 w-full border-b border-cream/35 bg-transparent text-base text-cream outline-none transition-colors placeholder:text-cream/45 focus:border-gold sm:text-[17px]";

/** Label + control with the design's gold uppercase caption. */
function Field({ label, htmlFor, children, error }: { label: string; htmlFor: string; children: ReactNode; error?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[11px] leading-[1.35] font-medium tracking-[0.2em] text-gold uppercase">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-champagne">{error}</p>}
    </div>
  );
}

/** Native select styled as an underlined field with the design's chevron. */
function SelectField({
  id,
  name,
  placeholder,
  options,
}: {
  id: string;
  name: string;
  placeholder?: string;
  options: string[];
}) {
  const [value, setValue] = useState(placeholder ? "" : options[0]);

  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={cn(inputBase, "cursor-pointer appearance-none pr-8", value === "" && "text-cream/45")}
      >
        {placeholder && (
          <option value="" disabled className="bg-navy text-cream/60">
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option} value={option} className="bg-navy text-cream">
            {option}
          </option>
        ))}
      </select>
      <Image
        src="/images/home/icons/chevron-down.svg"
        alt=""
        aria-hidden
        width={12}
        height={8}
        className="pointer-events-none absolute top-1/2 right-0 h-2 w-3 -translate-y-1/2"
      />
    </div>
  );
}

type Errors = Partial<Record<"name" | "mobile" | "consent", string>>;

/** Enquiry form. Validates on the client; connect `onSubmit` to the CRM endpoint when it is ready. */
export function EnquireForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Errors = {};

    if (!String(data.get("name") ?? "").trim()) next.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(String(data.get("mobile") ?? "").replace(/\s/g, "")))
      next.mobile = "Please enter a valid 10-digit mobile number.";
    if (!data.get("consent")) next.consent = "Please agree to be contacted.";

    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="animate-fade-in border-t border-cream/20 pt-7">
        <p className="font-serif text-[32px] leading-[1.2] font-medium text-champagne italic">Thank you.</p>
        <p className="mt-3 max-w-[520px] text-base leading-[1.65] text-cream/78 sm:text-[17px]">
          Someone from the SKYA team will call you at the time you chose.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <Field label="Full name" htmlFor="enquire-name" error={errors.name}>
          <input id="enquire-name" name="name" type="text" autoComplete="name" placeholder="Your name" className={inputBase} />
        </Field>
        <Field label="Mobile number" htmlFor="enquire-mobile" error={errors.mobile}>
          <div className="flex items-center gap-3 border-b border-cream/35 transition-colors focus-within:border-gold">
            <span className="text-base text-cream/85 sm:text-[17px]">+91</span>
            <input
              id="enquire-mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder="10-digit mobile"
              className={cn(inputBase, "border-b-0")}
            />
          </div>
        </Field>
      </div>

      <Field label="Preferred configuration" htmlFor="enquire-config">
        <SelectField
          id="enquire-config"
          name="configuration"
          placeholder="Select a configuration"
          options={RESIDENCES.configurations.map((item) => item.name)}
        />
      </Field>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <Field label="Email (optional)" htmlFor="enquire-email">
          <input id="enquire-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" className={inputBase} />
        </Field>
        <Field label="Best time to call (optional)" htmlFor="enquire-time">
          <SelectField id="enquire-time" name="callTime" options={ENQUIRE.callTimes} />
        </Field>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="enquire-consent" className="flex cursor-pointer items-start gap-3">
          <span className="relative mt-px flex size-[18px] shrink-0">
            <input
              id="enquire-consent"
              name="consent"
              type="checkbox"
              className="peer size-[18px] cursor-pointer appearance-none rounded-[3px] border border-cream/60 transition-colors checked:border-gold checked:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            />
            <svg
              aria-hidden
              viewBox="0 0 12 10"
              className="pointer-events-none absolute inset-[4px] hidden text-navy peer-checked:block"
              fill="none"
            >
              <path d="M1 5l3.5 3.5L11 1.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          <span className="text-[13px] leading-[1.5] text-cream/70">{ENQUIRE.consent}</span>
        </label>
        {errors.consent && <p className="pl-[30px] text-xs text-champagne">{errors.consent}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="gold" size="xl" arrow>
          Book a conversation
        </Button>
        <Button href={ENQUIRE.callHref} variant="outline-cream" size="xl" title="Call SKYA">
          Call
        </Button>
        <Button href={ENQUIRE.whatsappHref} variant="outline-cream" size="xl" title="WhatsApp SKYA">
          WhatsApp
        </Button>
      </div>
    </form>
  );
}
