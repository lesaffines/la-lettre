"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { mailchimp } from "@/lib/site";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "done"; message: string }
  | { state: "error"; message: string };

type MailchimpReply = { result: "success" | "error"; msg: string };

const honeypot = `b_${mailchimp.u}_${mailchimp.id}`;

// Mailchimp's embedded forms answer JSONP on /post-json, which lets us show
// the real result without leaving the page.
function subscribe(email: string): Promise<MailchimpReply> {
  return new Promise((resolve, reject) => {
    const callback = `__lettre_${Date.now().toString(36)}`;
    const script = document.createElement("script");
    const w = window as unknown as Record<string, unknown>;
    const cleanup = () => {
      clearTimeout(timer);
      delete w[callback];
      script.remove();
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("timeout"));
    }, 12000);
    w[callback] = (reply: MailchimpReply) => {
      cleanup();
      resolve(reply);
    };
    script.onerror = () => {
      cleanup();
      reject(new Error("network"));
    };
    const params = new URLSearchParams({
      u: mailchimp.u,
      id: mailchimp.id,
      f_id: mailchimp.fid,
      EMAIL: email,
      [honeypot]: "",
      c: callback,
    });
    script.src = `${mailchimp.host}/subscribe/post-json?${params}`;
    document.body.appendChild(script);
  });
}

function describe(reply: MailchimpReply): Status {
  const text = reply.msg.replace(/<[^>]*>/g, "").replace(/^\d+\s*-\s*/, "").trim();
  if (reply.result === "success") {
    return {
      state: "done",
      message: /confirm/i.test(text)
        ? "Almost there — check your inbox to confirm your address."
        : "You’re on the list. Welcome to Les Affinés.",
    };
  }
  if (/already subscribed/i.test(text)) {
    return { state: "done", message: "You’re already on the list — welcome back." };
  }
  if (/too many/i.test(text)) {
    return { state: "error", message: "Too many attempts. Please try again in a few minutes." };
  }
  return { state: "error", message: text || "Something went wrong. Please try again." };
}

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const dark = tone === "dark";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem("EMAIL") as HTMLInputElement;
    const email = input.value.trim();
    const trap = form.elements.namedItem(honeypot) as HTMLInputElement | null;
    if (trap?.value) return; // a bot filled the hidden field
    if (!email || !input.checkValidity()) {
      setStatus({ state: "error", message: "Please enter a valid email address." });
      input.focus();
      return;
    }
    setStatus({ state: "sending" });
    try {
      setStatus(describe(await subscribe(email)));
    } catch {
      setStatus({
        state: "error",
        message: "We couldn’t reach the mailing list just now. Please try again in a moment.",
      });
    }
  }

  const done = status.state === "done";

  return (
    <div className="w-full">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.p
            key="done"
            role="status"
            className={`font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-snug italic ${dark ? "text-cream" : "text-wine"}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {status.message}
          </motion.p>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -8 }}
            className="w-full"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-0">
              <label className="group block flex-1">
                <span className={`caps block text-[0.64rem] ${dark ? "text-cream/60" : "text-ink-faint"}`}>
                  Your email
                </span>
                <input
                  type="email"
                  name="EMAIL"
                  required
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@example.com"
                  aria-invalid={status.state === "error" || undefined}
                  aria-describedby={`${id}-msg`}
                  className={`mt-2 w-full border-b bg-transparent pt-1 pb-3 font-display text-[1.6rem] italic outline-none transition-colors focus-visible:outline-none ${
                    dark
                      ? "border-cream/40 text-cream placeholder:text-cream/35 focus:border-cream"
                      : "border-ink/35 text-ink placeholder:text-ink/30 focus:border-wine"
                  }`}
                />
              </label>
              <div aria-hidden className="fixed -left-[5000px]">
                <input type="text" name={honeypot} tabIndex={-1} defaultValue="" />
              </div>
              <button
                type="submit"
                disabled={status.state === "sending"}
                className={`btn shrink-0 sm:ml-6 ${
                  dark
                    ? "bg-cream text-wine-deep hover:bg-paper hover:text-ink"
                    : "btn-ink"
                } disabled:opacity-60`}
              >
                {status.state === "sending" ? "Sending…" : "Join La Lettre"}
              </button>
            </div>
            <p
              id={`${id}-msg`}
              aria-live="polite"
              className={`mt-4 min-h-[1.5em] text-[0.9rem] ${
                status.state === "error"
                  ? dark ? "text-cream" : "text-wine"
                  : dark ? "text-cream/60" : "text-ink-faint"
              }`}
            >
              {status.state === "error" ? status.message : "Free to join. Unsubscribe anytime."}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
