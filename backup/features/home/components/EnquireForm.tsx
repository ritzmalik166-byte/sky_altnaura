"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { PiArrowRight, PiCaretDown } from "react-icons/pi";
import { cn } from "@/lib/cn";
import { CALL_TIMES, CONFIGURATIONS, CONTACT } from "../data/home-content";

const FIELD =
  "h-[46px] w-full border-b border-white/20 bg-transparent text-[17px] text-cream placeholder:text-slate transition-colors focus:border-gold focus:outline-none md:text-[18px]";

const OUTLINE_BUTTON =
  "inline-flex h-[52px] items-center justify-center rounded-full border border-white/25 px-8 text-[13px] font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-navy md:h-[60px] md:px-[42px] md:text-[14px]";

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="block text-[11px] font-medium uppercase tracking-[0.22em] text-gold md:text-[12px]"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

/**
 * Enquiry form. It validates in the browser; connect `handleSubmit`
 * to the CRM endpoint once it is available.
 */
export function EnquireForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: send `new FormData(event.currentTarget)` to the enquiry API.
    setIsSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <div className="grid gap-x-7 gap-y-[34px] sm:grid-cols-2">
        <Field id="full-name" label="Full name">
          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            className={FIELD}
          />
        </Field>

        <Field id="mobile" label="Mobile number">
          <div className="flex items-center gap-3 border-b border-white/20 focus-within:border-gold">
            <span className="text-[17px] text-mist md:text-[18px]">+91</span>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile"
              pattern="[0-9]{10}"
              maxLength={10}
              required
              className={cn(FIELD, "border-b-0")}
            />
          </div>
        </Field>

        <Field
          id="configuration"
          label="Preferred configuration"
          className="sm:col-span-2"
        >
          <div className="relative">
            <select
              id="configuration"
              name="configuration"
              required
              defaultValue=""
              className={cn(FIELD, "appearance-none pr-8 invalid:text-slate")}
            >
              <option value="" disabled>
                Select a configuration
              </option>
              {CONFIGURATIONS.map((config) => (
                <option key={config.id} value={config.id} className="text-navy">
                  {config.name}
                </option>
              ))}
            </select>
            <PiCaretDown
              aria-hidden="true"
              className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-cream"
            />
          </div>
        </Field>

        <Field id="email" label="Email (optional)">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            className={FIELD}
          />
        </Field>

        <Field id="call-time" label="Best time to call (optional)">
          <div className="relative">
            <select
              id="call-time"
              name="callTime"
              defaultValue={CALL_TIMES[0]}
              className={cn(FIELD, "appearance-none pr-8")}
            >
              {CALL_TIMES.map((time) => (
                <option key={time} value={time} className="text-navy">
                  {time}
                </option>
              ))}
            </select>
            <PiCaretDown
              aria-hidden="true"
              className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-cream"
            />
          </div>
        </Field>
      </div>

      <label className="mt-7 flex cursor-pointer items-start gap-3 text-[13px] leading-[1.55] text-mist md:text-[14px]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-[18px] shrink-0 cursor-pointer appearance-none rounded-[3px] border border-white/40 checked:border-gold checked:bg-gold"
        />
        I agree to be contacted by SKYA about SKYA ALTURA by call, SMS or
        WhatsApp. [Consent wording to be reviewed under the DPDP Act.]
      </label>

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex h-[52px] items-center gap-3 rounded-full bg-gold px-8 text-[13px] font-medium uppercase tracking-[0.16em] text-navy transition-colors hover:bg-champagne md:h-[60px] md:text-[14px]"
        >
          Book a conversation
          <PiArrowRight aria-hidden="true" className="size-4" />
        </button>
        <a href={CONTACT.phone} title="Call the SKYA team" className={OUTLINE_BUTTON}>
          Call
        </a>
        <a
          href={CONTACT.whatsapp}
          title="Message the SKYA team on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className={OUTLINE_BUTTON}
        >
          WhatsApp
        </a>
      </div>

      <p aria-live="polite" className="mt-6 text-[15px] text-champagne">
        {isSubmitted &&
          "Thank you. Someone from the SKYA team will call you shortly."}
      </p>
    </form>
  );
}
