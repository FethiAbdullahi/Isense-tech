"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui/Button";
import { siteConfig } from "../../../config/site";
import { cn } from "@/lib/utils";

type CustomerStatus = "first-time" | "existing";

type InquiryType =
  | "quotation"
  | "survey"
  | "installation"
  | "support"
  | "training"
  | "coverage"
  | "wholesale"
  | "other";

type Labels = {
  banner: string;
  becomePartner: string;
  title: string;
  lead: string;
  customerTitle: string;
  firstTimeTitle: string;
  firstTimeBody: string;
  existingTitle: string;
  existingBody: string;
  typeTitle: string;
  types: Record<InquiryType, { title: string; body: string }>;
  formTitle: string;
  formLead: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  sending: string;
  sent: string;
  error: string;
  officeTitle: string;
  officeLead: string;
  hours: string;
  call: string;
  whatsapp: string;
  openMap: string;
  servicesTitle: string;
  serviceSales: string;
  serviceDesign: string;
  serviceInstall: string;
  serviceSupport: string;
};

const INQUIRY_ORDER: InquiryType[] = [
  "quotation",
  "survey",
  "installation",
  "support",
  "training",
  "coverage",
  "wholesale",
  "other",
];

function ChoiceCard({
  selected,
  title,
  body,
  onClick,
}: {
  selected: boolean;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex gap-4 border bg-panel-elevated/40 p-5 text-start transition md:p-6",
        selected
          ? "border-accent shadow-[var(--shadow)]"
          : "border-border hover:border-accent/40",
      )}
    >
      <span
        className={cn(
          "mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border-2",
          selected ? "border-accent bg-accent/20" : "border-border",
        )}
        aria-hidden
      >
        <span
          className={cn(
            "size-2 rounded-full bg-accent transition",
            selected ? "opacity-100" : "opacity-0",
          )}
        />
      </span>
      <span>
        <span className="block font-display text-lg tracking-tight text-foreground md:text-xl">
          {title}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-text-secondary">
          {body}
        </span>
      </span>
    </button>
  );
}

export function WhereToBuyFlow({ labels }: { labels: Labels }) {
  const [customer, setCustomer] = useState<CustomerStatus>("first-time");
  const [inquiryType, setInquiryType] = useState<InquiryType>("quotation");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const customerLabel =
    customer === "existing" ? labels.existingTitle : labels.firstTimeTitle;
  const typeLabel = labels.types[inquiryType].title;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border border-border bg-panel/60 px-5 py-3.5">
        <p className="text-sm text-text-secondary">{labels.banner}</p>
        <Link
          href="/partners"
          className={cn(
            buttonClass("primary"),
            "rounded-full px-5 py-2 text-xs tracking-wide",
          )}
        >
          {labels.becomePartner}
        </Link>
      </div>

      <div className="mt-12">
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] tracking-tight text-foreground">
          {labels.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          {labels.lead}
        </p>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-2xl tracking-tight text-foreground">
          {labels.customerTitle}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <ChoiceCard
            selected={customer === "first-time"}
            title={labels.firstTimeTitle}
            body={labels.firstTimeBody}
            onClick={() => setCustomer("first-time")}
          />
          <ChoiceCard
            selected={customer === "existing"}
            title={labels.existingTitle}
            body={labels.existingBody}
            onClick={() => setCustomer("existing")}
          />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-2xl tracking-tight text-foreground">
          {labels.typeTitle}
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {INQUIRY_ORDER.map((id) => (
            <ChoiceCard
              key={id}
              selected={inquiryType === id}
              title={labels.types[id].title}
              body={labels.types[id].body}
              onClick={() => setInquiryType(id)}
            />
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(17rem,0.75fr)] lg:items-start">
        <form
          className="relative space-y-5 border border-border bg-panel p-7 md:p-9"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const data = Object.fromEntries(new FormData(form).entries());
            const message = [
              `Customer: ${customerLabel}`,
              `Inquiry type: ${typeLabel}`,
              "",
              String(data.message ?? ""),
            ].join("\n");
            setStatus("sending");
            const res = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: data.name,
                email: data.email,
                phone: data.phone,
                message,
                company_website: data.company_website,
              }),
            });
            if (!res.ok) {
              setStatus("error");
              return;
            }
            setStatus("sent");
            form.reset();
          }}
        >
          <div>
            <h2 className="font-display text-2xl tracking-tight text-foreground">
              {labels.formTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {labels.formLead}
            </p>
            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
              {customerLabel} · {typeLabel}
            </p>
          </div>

          <div
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
            aria-hidden
          >
            <label>
              Company website
              <input tabIndex={-1} autoComplete="off" name="company_website" />
            </label>
          </div>

          <label className="block text-sm text-text-secondary">
            {labels.name}
            <input
              required
              name="name"
              autoComplete="name"
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
            />
          </label>
          <label className="block text-sm text-text-secondary">
            {labels.phone}
            <input
              required
              name="phone"
              type="tel"
              autoComplete="tel"
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
            />
          </label>
          <label className="block text-sm text-text-secondary">
            {labels.email}
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
            />
          </label>
          <label className="block text-sm text-text-secondary">
            {labels.message}
            <textarea
              required
              name="message"
              rows={5}
              placeholder={labels.messagePlaceholder}
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
            />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className={cn(
              buttonClass("primary"),
              "w-full justify-center sm:w-auto disabled:opacity-50",
            )}
          >
            {status === "sending" ? labels.sending : labels.submit}
          </button>

          {status === "sent" ? (
            <p className="border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground">
              {labels.sent}
            </p>
          ) : null}
          {status === "error" ? (
            <p className="text-sm text-danger">{labels.error}</p>
          ) : null}
        </form>

        <aside className="space-y-4">
          <div className="border border-border bg-panel-elevated/40 p-6 md:p-7">
            <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
              Addis Ababa
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-tight text-foreground">
              {labels.officeTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {labels.officeLead}
            </p>

            <ul className="mt-6 space-y-3 text-sm text-foreground">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="hover:text-accent"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  <span className="block font-mono text-[10px] tracking-[0.14em] text-text-secondary uppercase">
                    {labels.hours}
                  </span>
                  {siteConfig.hours.weekdays}
                  <br />
                  {siteConfig.hours.saturday}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className={buttonClass("primary", "justify-center")}
              >
                {labels.call}
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "justify-center")}
              >
                {labels.whatsapp}
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.map.lat},${siteConfig.map.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm text-text-secondary transition hover:text-accent"
              >
                {labels.openMap}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="border border-border bg-panel/50 p-6">
            <p className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
              {labels.servicesTitle}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-foreground">
              <li className="border border-border px-3 py-2">
                {labels.serviceSales}
              </li>
              <li className="border border-border px-3 py-2">
                {labels.serviceDesign}
              </li>
              <li className="border border-border px-3 py-2">
                {labels.serviceInstall}
              </li>
              <li className="border border-border px-3 py-2">
                {labels.serviceSupport}
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
