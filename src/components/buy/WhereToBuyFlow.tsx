"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui/Button";
import { dealersForRole, type Dealer, type DealerAudience } from "@/content/dealers";
import { cn } from "@/lib/utils";

type Step = "role" | "list" | "call";

type Labels = {
  banner: string;
  becomePartner: string;
  title: string;
  lead: string;
  whoTitle: string;
  endUserTitle: string;
  endUserBody: string;
  proTitle: string;
  proBody: string;
  viewOptions: string;
  back: string;
  authorized: string;
  showContact: string;
  hideContact: string;
  requestCall: string;
  requestSent: string;
  callLead: string;
  callName: string;
  callPhone: string;
  callSubmit: string;
  services: string;
  empty: string;
};

export function WhereToBuyFlow({ labels }: { labels: Labels }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState<Step>("role");
  const [role, setRole] = useState<DealerAudience | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [callDealer, setCallDealer] = useState<Dealer | null>(null);
  const [callSent, setCallSent] = useState(false);

  const list = useMemo(
    () => (role ? dealersForRole(role) : []),
    [role],
  );

  function selectRole(next: DealerAudience) {
    setRole(next);
  }

  function openList() {
    if (!role) return;
    setStep("list");
    setRevealed({});
  }

  function startCall(dealer: Dealer) {
    setCallDealer(dealer);
    setCallSent(false);
    setStep("call");
  }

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

      <AnimatePresence mode="wait">
        {step === "role" ? (
          <motion.div
            key="role"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="mt-12"
          >
            <h2 className="font-display text-2xl tracking-tight text-foreground">
              {labels.whoTitle}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {(
                [
                  {
                    id: "end-user" as const,
                    title: labels.endUserTitle,
                    body: labels.endUserBody,
                  },
                  {
                    id: "pro" as const,
                    title: labels.proTitle,
                    body: labels.proBody,
                  },
                ] as const
              ).map((option) => {
                const selected = role === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => selectRole(option.id)}
                    className={cn(
                      "group flex gap-5 border bg-panel-elevated/40 p-6 text-start transition md:p-8",
                      selected
                        ? "border-accent shadow-[var(--shadow)]"
                        : "border-border hover:border-accent/40",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border-2",
                        selected
                          ? "border-accent bg-accent/20"
                          : "border-border",
                      )}
                      aria-hidden
                    >
                      <span
                        className={cn(
                          "size-2.5 rounded-full bg-accent transition",
                          selected ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </span>
                    <span>
                      <span className="block font-display text-xl tracking-tight text-foreground">
                        {option.title}
                      </span>
                      <span className="mt-3 block text-sm leading-relaxed text-text-secondary">
                        {option.body}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="sticky bottom-4 z-20 mt-10 flex justify-center">
              <button
                type="button"
                disabled={!role}
                onClick={openList}
                className={cn(
                  buttonClass("primary"),
                  "rounded-full px-10 py-3.5 disabled:cursor-not-allowed disabled:opacity-40",
                )}
              >
                {labels.viewOptions}
              </button>
            </div>
          </motion.div>
        ) : null}

        {step === "list" ? (
          <motion.div
            key="list"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={() => setStep("role")}
              className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-accent"
            >
              <ArrowLeft className="size-4" />
              {labels.back}
            </button>

            <ul className="mt-8 space-y-4">
              {list.map((dealer) => {
                const open = revealed[dealer.id];
                return (
                  <li
                    key={dealer.id}
                    className="border border-border bg-panel/50 p-6 md:p-8"
                  >
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0">
                        {dealer.authorized ? (
                          <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                            {labels.authorized}
                          </p>
                        ) : null}
                        <h3 className="mt-2 font-display text-2xl tracking-tight text-foreground">
                          {dealer.name}
                        </h3>
                        <p className="mt-2 flex items-start gap-2 text-sm text-text-secondary">
                          <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                          {dealer.city} · {dealer.region}
                        </p>
                        <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                          {labels.services}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {dealer.services.map((s) => (
                            <li
                              key={s}
                              className="border border-border px-2.5 py-1 text-xs text-foreground"
                            >
                              {s}
                            </li>
                          ))}
                        </ul>

                        <AnimatePresence>
                          {open ? (
                            <motion.div
                              initial={reduced ? false : { height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={reduced ? undefined : { height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                                <p className="flex items-center gap-2 text-foreground">
                                  <Phone className="size-4 text-accent" />
                                  <a
                                    href={`tel:${dealer.phone.replace(/\s/g, "")}`}
                                    className="hover:text-accent"
                                  >
                                    {dealer.phone}
                                  </a>
                                </p>
                                <p className="flex items-center gap-2 text-foreground">
                                  <Mail className="size-4 text-accent" />
                                  <a
                                    href={`mailto:${dealer.email}`}
                                    className="hover:text-accent"
                                  >
                                    {dealer.email}
                                  </a>
                                </p>
                                <p className="max-w-lg text-text-secondary">
                                  {dealer.address}
                                </p>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>

                      <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealed((prev) => ({
                              ...prev,
                              [dealer.id]: !prev[dealer.id],
                            }))
                          }
                          className={buttonClass("secondary")}
                        >
                          {open ? labels.hideContact : labels.showContact}
                        </button>
                        <button
                          type="button"
                          onClick={() => startCall(dealer)}
                          className={buttonClass("primary")}
                        >
                          {labels.requestCall}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {list.length === 0 ? (
              <p className="mt-10 text-center text-text-secondary">{labels.empty}</p>
            ) : null}
          </motion.div>
        ) : null}

        {step === "call" && callDealer ? (
          <motion.div
            key="call"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={() => setStep("list")}
              className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-accent"
            >
              <ArrowLeft className="size-4" />
              {labels.back}
            </button>

            <div className="mx-auto mt-8 max-w-lg border border-border bg-panel p-7 md:p-9">
              <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                {labels.requestCall}
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-tight text-foreground">
                {callDealer.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {labels.callLead}
              </p>

              {callSent ? (
                <p className="mt-8 border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground">
                  {labels.requestSent}
                </p>
              ) : (
                <form
                  className="mt-8 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCallSent(true);
                  }}
                >
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                      {labels.callName}
                    </span>
                    <input
                      required
                      name="name"
                      className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                      {labels.callPhone}
                    </span>
                    <input
                      required
                      name="phone"
                      type="tel"
                      className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                    />
                  </label>
                  <button type="submit" className={buttonClass("primary")}>
                    {labels.callSubmit}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
