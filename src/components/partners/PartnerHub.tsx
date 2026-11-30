"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const SECTIONS = [
  "overview",
  "benefits",
  "academy",
  "tools",
  "support",
  "apply",
] as const;

type SectionId = (typeof SECTIONS)[number];

type Labels = {
  kicker: string;
  title: string;
  lead: string;
  cta: string;
  existing: string;
  nav: Record<SectionId, string>;
  overviewTitle: string;
  overviewBody: string;
  benefitItems: { title: string; body: string }[];
  academyTitle: string;
  academyBody: string;
  toolsTitle: string;
  toolItems: { title: string; body: string }[];
  supportTitle: string;
  supportBody: string;
  applyTitle: string;
  applyLead: string;
  applyName: string;
  applyCompany: string;
  applyEmail: string;
  applyPhone: string;
  applyRole: string;
  applySubmit: string;
  applySent: string;
};

export function PartnerHub({ labels }: { labels: Labels }) {
  const [active, setActive] = useState<SectionId>("overview");
  const [sent, setSent] = useState(false);

  function jump(id: SectionId) {
    setActive(id);
    document.getElementById(`partner-${id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
          {labels.kicker}
        </p>
        <nav className="mt-5 space-y-1 border-s border-border">
          {SECTIONS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => jump(id)}
              className={cn(
                "block w-full border-s-2 px-4 py-2.5 text-start text-sm transition",
                active === id
                  ? "border-accent text-foreground"
                  : "border-transparent text-text-secondary hover:text-accent",
              )}
            >
              {labels.nav[id]}
            </button>
          ))}
        </nav>
        <div className="mt-8 space-y-3">
          <button
            type="button"
            onClick={() => jump("apply")}
            className={cn(buttonClass("primary"), "w-full justify-center")}
          >
            {labels.cta}
          </button>
          <Link
            href="/contact"
            className={cn(buttonClass("secondary"), "w-full justify-center")}
          >
            {labels.existing}
          </Link>
        </div>
      </aside>

      <div className="min-w-0 space-y-20">
        <section id="partner-overview" className="scroll-mt-28">
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-foreground">
            {labels.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">
            {labels.lead}
          </p>
          <div className="mt-10 border border-border bg-panel/50 p-7 md:p-9">
            <h2 className="font-display text-2xl tracking-tight text-foreground">
              {labels.overviewTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
              {labels.overviewBody}
            </p>
          </div>
        </section>

        <section id="partner-benefits" className="scroll-mt-28">
          <h2 className="font-display text-3xl tracking-tight text-foreground">
            {labels.nav.benefits}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {labels.benefitItems.map((item) => (
              <li
                key={item.title}
                className="border border-border bg-panel/40 p-6"
              >
                <h3 className="font-display text-xl tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="partner-academy" className="scroll-mt-28">
          <h2 className="font-display text-3xl tracking-tight text-foreground">
            {labels.academyTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
            {labels.academyBody}
          </p>
        </section>

        <section id="partner-tools" className="scroll-mt-28">
          <h2 className="font-display text-3xl tracking-tight text-foreground">
            {labels.toolsTitle}
          </h2>
          <ul className="mt-8 space-y-0 divide-y divide-border border-y border-border">
            {labels.toolItems.map((item) => (
              <li key={item.title} className="grid gap-3 py-6 md:grid-cols-[14rem_minmax(0,1fr)]">
                <h3 className="font-display text-lg tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="partner-support" className="scroll-mt-28">
          <h2 className="font-display text-3xl tracking-tight text-foreground">
            {labels.supportTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
            {labels.supportBody}
          </p>
        </section>

        <section id="partner-apply" className="scroll-mt-28">
          <div className="border border-border bg-panel p-7 md:p-10">
            <h2 className="font-display text-3xl tracking-tight text-foreground">
              {labels.applyTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
              {labels.applyLead}
            </p>
            {sent ? (
              <p className="mt-8 border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground">
                {labels.applySent}
              </p>
            ) : (
              <form
                className="mt-8 grid gap-4 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                    {labels.applyName}
                  </span>
                  <input
                    required
                    name="name"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                    {labels.applyCompany}
                  </span>
                  <input
                    required
                    name="company"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                    {labels.applyEmail}
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                    {labels.applyPhone}
                  </span>
                  <input
                    required
                    type="tel"
                    name="phone"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                    {labels.applyRole}
                  </span>
                  <select
                    name="role"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
                    defaultValue="installer"
                  >
                    <option value="distributor">Distributor</option>
                    <option value="reseller">Reseller</option>
                    <option value="installer">Installer / Integrator</option>
                    <option value="monitoring">Monitoring company</option>
                  </select>
                </label>
                <div className="sm:col-span-2">
                  <button type="submit" className={buttonClass("primary")}>
                    {labels.applySubmit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
