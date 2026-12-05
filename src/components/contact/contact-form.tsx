"use client";

import Script from "next/script";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRightIcon } from "@/components/arrow-up-right-icon";
import type { LocalizedContent } from "@/i18n/content";

const liveDelivery = process.env.NEXT_PUBLIC_CONTACT_DELIVERY === "live";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: { sitekey: string; action: string }) => string;
      reset: (id: string) => void;
    };
  }
}

type ContactCopy = LocalizedContent["contact"];
type AttachmentError = "format" | "size" | null;
const requiredFieldNames = ["name", "email", "location", "service", "message"] as const;
type RequiredFieldName = typeof requiredFieldNames[number];
const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;
const attachmentTypes = new Map([["pdf", "application/pdf"], ["jpg", "image/jpeg"], ["jpeg", "image/jpeg"], ["png", "image/png"]]);

export function ContactForm({ copy }: { copy: ContactCopy }) {
  const formRef = useRef<HTMLFormElement>(null);
  const attachmentRef = useRef<HTMLInputElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "verification">("idle");
  const [attachmentName, setAttachmentName] = useState("");
  const [attachmentError, setAttachmentError] = useState<AttachmentError>(null);
  const [fieldErrors, setFieldErrors] = useState<ReadonlySet<RequiredFieldName>>(new Set());

  const clearFieldError = (name: RequiredFieldName) => setFieldErrors((current) => {
    if (!current.has(name)) return current;
    const next = new Set(current);
    next.delete(name);
    return next;
  });

  const clearAttachment = () => {
    if (attachmentRef.current) attachmentRef.current.value = "";
    setAttachmentName("");
    setAttachmentError(null);
  };

  const handleAttachmentChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (!file) {
      setAttachmentName("");
      setAttachmentError(null);
      return;
    }

    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (attachmentTypes.get(extension) !== file.type || file.size === 0) {
      clearAttachment();
      setAttachmentError("format");
      return;
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      clearAttachment();
      setAttachmentError("size");
      return;
    }

    setAttachmentName(file.name);
    setAttachmentError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("idle");

    const form = event.currentTarget;
    const data = new FormData(form);
    const missingFields = requiredFieldNames.filter((name) => !String(data.get(name) ?? "").trim());
    if (missingFields.length) {
      setFieldErrors(new Set(missingFields));
      return;
    }
    if (!form.reportValidity() || attachmentError || data.get("website")) return;

    if (liveDelivery) {
      const token = data.get("cf-turnstile-response");
      if (!token) {
        setStatus("verification");
        return;
      }
      data.set("turnstileToken", token);
      data.delete("cf-turnstile-response");
      setStatus("sending");
      try {
        const response = await fetch("/api/contact", { method: "POST", body: data });
        if (!response.ok) throw new Error("Delivery failed");
        const result = await response.json();
        if (result.ok !== true || result.simulated !== false) throw new Error("Delivery not confirmed");
      } catch {
        setStatus("error");
        return;
      } finally {
        if (widgetId.current !== null) window.turnstile?.reset(widgetId.current);
      }
    }
    form.reset();
    clearAttachment();
    setFieldErrors(new Set());
    setStatus("success");
  };

  return (
      <form className="contact-form" ref={formRef} onSubmit={handleSubmit} onChange={() => { if (status !== "sending") setStatus("idle"); }} encType="multipart/form-data" noValidate>
        <div className="contact-form__grid">
          <label className={fieldErrors.has("name") ? "is-error" : undefined}>
            <span>{copy.name} <b className="contact-form__required" aria-hidden="true">*</b></span>
            <input name="name" autoComplete="name" maxLength={120} required aria-invalid={fieldErrors.has("name")} onChange={() => clearFieldError("name")} />
            {fieldErrors.has("name") ? <small className="contact-form__field-error" data-contact-field-error="name" role="alert">{copy.requiredField}</small> : null}
          </label>
          <label className={fieldErrors.has("email") ? "is-error" : undefined}>
            <span>{copy.email} <b className="contact-form__required" aria-hidden="true">*</b></span>
            <input name="email" type="email" pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`} autoComplete="email" maxLength={254} required aria-invalid={fieldErrors.has("email")} onChange={() => clearFieldError("email")} />
            {fieldErrors.has("email") ? <small className="contact-form__field-error" data-contact-field-error="email" role="alert">{copy.requiredField}</small> : null}
          </label>
          <label>
            <span>{copy.phone}</span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={80} />
          </label>
          <label>
            <span>{copy.company}</span>
            <input name="company" autoComplete="organization" maxLength={120} />
          </label>
          <label className={fieldErrors.has("location") ? "is-error" : undefined}>
            <span>{copy.location} <b className="contact-form__required" aria-hidden="true">*</b></span>
            <input name="location" autoComplete="country-name" maxLength={160} required aria-invalid={fieldErrors.has("location")} onChange={() => clearFieldError("location")} />
            {fieldErrors.has("location") ? <small className="contact-form__field-error" data-contact-field-error="location" role="alert">{copy.requiredField}</small> : null}
          </label>
          <label className={fieldErrors.has("service") ? "is-error" : undefined}>
            <span>{copy.service} <b className="contact-form__required" aria-hidden="true">*</b></span>
            <select name="service" defaultValue="" required aria-invalid={fieldErrors.has("service")} onChange={() => clearFieldError("service")}>
              <option value="">{copy.servicePlaceholder}</option>
              {copy.services.map((service) => <option value={service.value} key={service.value}>{service.label}</option>)}
            </select>
            {fieldErrors.has("service") ? <small className="contact-form__field-error" data-contact-field-error="service" role="alert">{copy.requiredField}</small> : null}
          </label>
          <label className={`contact-form__message${fieldErrors.has("message") ? " is-error" : ""}`}>
            <span>{copy.message} <b className="contact-form__required" aria-hidden="true">*</b></span>
            <textarea name="message" rows={7} maxLength={5000} placeholder={copy.messagePlaceholder} required aria-invalid={fieldErrors.has("message")} onChange={() => clearFieldError("message")} />
            {fieldErrors.has("message") ? <small className="contact-form__field-error" data-contact-field-error="message" role="alert">{copy.requiredField}</small> : null}
          </label>
          <div className="contact-form__attachment">
            <label>
              <span>{copy.attachment}</span>
              <input
                ref={attachmentRef}
                name="attachment"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={handleAttachmentChange}
              />
            </label>
            {attachmentError ? <small className="contact-form__attachment-error" role="alert">{attachmentError === "format" ? copy.attachmentFormatError : copy.attachmentSizeError}</small> : null}
            {attachmentName ? (
              <button className="contact-form__attachment-clear" type="button" onClick={clearAttachment}>
                {copy.removeAttachment}
              </button>
            ) : null}
          </div>
        </div>
        <label className="contact-form__honeypot" aria-hidden="true">
          {copy.website}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        {liveDelivery && (
          <>
            <div ref={widget} />
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => {
              if (widget.current && widgetId.current === null && window.turnstile && siteKey) {
                widgetId.current = window.turnstile.render(widget.current, { sitekey: siteKey, action: "contact" });
              }
            }} />
          </>
        )}
        <div className="contact-form__footer">
          <button className="button button--dark" type="submit" disabled={status === "sending"}>
            <span className="button__fill" aria-hidden="true" />
            <span className="button__label">{status === "sending" ? copy.submitting : copy.submit}</span>
            <ArrowUpRightIcon className="button__icon" />
          </button>
          <p className="contact-form__status" aria-live="polite">{status === "success" ? copy.success : status === "error" ? copy.error : status === "verification" ? copy.turnstileRequired : ""}</p>
        </div>
      </form>
  );
}
