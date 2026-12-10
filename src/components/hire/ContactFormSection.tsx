"use client";

import { useState, type FormEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCircleExclamation,
  faEnvelope,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { SITE_LINKS } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <Reveal distance={20}>
      <section
        aria-labelledby="contact-heading"
        className="flex flex-col gap-8 lg:flex-row lg:gap-12"
      >
        <div className="flex-1 lg:max-w-[380px]">
          <h2
            id="contact-heading"
            className="m-0 mb-3 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
          >
            Send a message
          </h2>
          <p className="m-0 text-[16px] leading-[1.7] text-ink-muted">
            Prefer direct email?
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <a
              href={SITE_LINKS.emailHref}
              className="inline-flex items-center gap-2 text-[16px] font-semibold text-ink underline underline-offset-4 transition-colors hover:text-cobalt"
            >
              <FontAwesomeIcon
                icon={faEnvelope}
                aria-hidden="true"
                className="h-4 w-4 text-cobalt"
              />
              <span>{SITE_LINKS.email}</span>
            </a>
            <CopyEmailButton variant="light" />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-[1.4] flex-col gap-4"
        >
          <label className="flex flex-col gap-1.5 text-[15px] font-medium text-ink">
            <span>Name</span>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="rounded-[12px] border border-input-border bg-white p-3 text-[15px] text-ink transition-colors duration-200 hover:border-cobalt/60 focus:border-cobalt"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-[15px] font-medium text-ink">
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="rounded-[12px] border border-input-border bg-white p-3 text-[15px] text-ink transition-colors duration-200 hover:border-cobalt/60 focus:border-cobalt"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-[15px] font-medium text-ink">
            <span>Message</span>
            <textarea
              name="message"
              rows={4}
              placeholder="Tell me about the role or project..."
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="resize-y rounded-[12px] border border-input-border bg-white p-3 text-[15px] text-ink transition-colors duration-200 hover:border-cobalt/60 focus:border-cobalt"
            />
          </label>

          {status === "error" && (
            <p
              role="alert"
              className="animate-answer-swap m-0 inline-flex items-center gap-2 text-[14px] font-medium text-cobalt"
            >
              <FontAwesomeIcon
                icon={faCircleExclamation}
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              />
              <span>
                Please fill in your name, email, and message before sending.
              </span>
            </p>
          )}

          {status === "sent" && (
            <p
              role="status"
              className="animate-answer-swap m-0 flex items-start gap-2.5 rounded-[14px] border border-cobalt bg-mist px-4 py-3 text-[14px] text-ink"
            >
              <FontAwesomeIcon
                icon={faCircleCheck}
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-cobalt"
              />
              <span>
                Message noted in preview mode. For a live reply, reach out at{" "}
                <a
                  href={SITE_LINKS.emailHref}
                  className="font-semibold text-cobalt underline underline-offset-4"
                >
                  {SITE_LINKS.email}
                </a>{" "}
                or book a call above.
              </span>
            </p>
          )}

          <button
            type="submit"
            className="mt-1 inline-flex cursor-pointer items-center gap-2 self-start rounded-full border-0 bg-cobalt px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(27,44,193,0.3)] active:translate-y-0 active:scale-[0.98]"
          >
            <FontAwesomeIcon
              icon={faPaperPlane}
              aria-hidden="true"
              className="h-3.5 w-3.5"
            />
            <span>Send message</span>
          </button>
        </form>
      </section>
    </Reveal>
  );
}
