"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/contactLinks";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent" }
  | { status: "mailto"; mailtoUrl: string }
  | { status: "error"; message: string };

export function ContactSection({ embedded = false }: { embedded?: boolean }) {
  const { lang } = useLanguage();
  const zh = lang === "zh";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const buildMailtoUrl = () => {
    const senderName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    const mailSubject =
      subject.trim() ||
      (senderName ? `Inquiry from ${senderName}` : "Portfolio Inquiry");
    const mailBody = [
      senderName ? `Name: ${senderName}` : null,
      `Reply-To: ${email.trim()}`,
      "",
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    return `mailto:${CONTACT_LINKS.emailDisplay}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      setSubmitState({
        status: "error",
        message: zh
          ? "请先填写你的邮箱和留言内容。"
          : "Please enter both your email address and a message.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          subject,
          message,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        fallback?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setSubmitState({ status: "sent" });
        setFirstName("");
        setLastName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (data.fallback === "mailto") {
        const mailtoUrl = buildMailtoUrl();
        setSubmitState({ status: "mailto", mailtoUrl });
        window.location.href = mailtoUrl;
        return;
      }

      setSubmitState({
        status: "error",
        message:
          data.error ||
          (zh
            ? "暂时无法提交，请直接发邮件到 wkx786873449@gmail.com。"
            : "Could not send right now—please email wkx786873449@gmail.com directly."),
      });
    } catch {
      const mailtoUrl = buildMailtoUrl();
      setSubmitState({ status: "mailto", mailtoUrl });
      window.location.href = mailtoUrl;
    }
  };

  const inputClass =
    "mt-2 w-full border border-white/25 bg-white/[0.02] px-3.5 py-2.5 text-sm text-[#f5f3ef] placeholder:text-stone-600 transition focus:border-[#f23838] focus:bg-white/[0.04] focus:outline-none";
  const labelClass = "block text-xs tracking-wide text-stone-300";

  return (
    <section
      id={embedded ? "contact" : undefined}
      aria-labelledby="contact-heading"
      lang={zh ? "zh-CN" : "en"}
      className={
        embedded
          ? "bg-transparent text-[#f5f3ef]"
          : "min-h-0 flex-1 overflow-y-auto bg-[#050505] text-[#f5f3ef]"
      }
    >
      <div
        className={`mx-auto max-w-5xl px-6 ${
          embedded ? "py-14 sm:py-24" : "py-16 sm:py-24"
        }`}
      >
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          {/* Left column: direct info matching clean minimalist Contact layout */}
          <ScrollReveal className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f23838]">
                {zh ? "直接联系" : "Contact"}
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-4xl font-normal tracking-tight text-[#f5f3ef] sm:text-5xl"
              >
                {zh ? "联系我" : "Contact"}
              </h2>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#bcb9b2]">
                {zh
                  ? "期待你的来信，有项目合作、岗位机会或任何想法都可以直接在这里留言。"
                  : "Looking forward to hearing from you."}
              </p>

              <dl className="mt-10 space-y-6 border-t border-white/10 pt-8">
                <div>
                  <dt className="text-xs font-medium tracking-wide text-stone-400">
                    {zh ? "电话" : "Phone"}
                  </dt>
                  <dd className="mt-1.5 font-display text-xl text-[#f5f3ef]">
                    <a
                      href={`tel:${CONTACT_LINKS.phone.replace(/\s+/g, "")}`}
                      className="transition hover:text-[#f23838]"
                    >
                      {CONTACT_LINKS.phone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium tracking-wide text-stone-400">
                    {zh ? "邮箱" : "Email"}
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={CONTACT_LINKS.email}
                      className="font-display text-xl text-[#f5f3ef] underline decoration-white/25 underline-offset-[6px] transition hover:text-[#f23838] hover:decoration-[#f23838]"
                    >
                      {CONTACT_LINKS.emailDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </ScrollReveal>

          {/* Right column: fast direct contact form */}
          <ScrollReveal delayMs={100}>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-first-name" className={labelClass}>
                  {zh ? "名 (First Name)" : "First Name"}
                </label>
                <input
                  id="contact-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-last-name" className={labelClass}>
                  {zh ? "姓 (Last Name)" : "Last Name"}
                </label>
                <input
                  id="contact-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  {zh ? "你的邮箱 *" : "Email *"}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  {zh ? "主题" : "Subject"}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid items-end gap-6 sm:grid-cols-[1fr_auto]">
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  {zh ? "留言内容 *" : "Message *"}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    zh
                      ? "简单说明想沟通的项目、岗位或事项..."
                      : "Share a brief note about your role, project, or inquiry..."
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={submitState.status === "submitting"}
                className="flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center justify-self-end rounded-full border border-white/25 bg-[#f5f3ef] text-sm font-medium tracking-wide text-stone-950 transition hover:border-[#f23838] hover:bg-[#f23838] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:h-32 sm:w-32"
              >
                {submitState.status === "submitting"
                  ? zh
                    ? "发送中..."
                    : "Sending..."
                  : zh
                    ? "发送"
                    : "Submit"}
              </button>
            </div>

            {submitState.status === "sent" ? (
              <p
                role="status"
                className="border-l-2 border-emerald-500 pl-3 text-sm text-emerald-300"
              >
                {zh
                  ? "留言已成功发送至 Cassy 的邮箱，感谢你的来信！"
                  : "Message sent straight to Cassy's inbox. Thank you for reaching out!"}
              </p>
            ) : null}

            {submitState.status === "mailto" ? (
              <div
                role="status"
                className="border-l-2 border-[#f23838] bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-stone-300"
              >
                <p>
                  {zh
                    ? `已为你准备好发送给 ${CONTACT_LINKS.emailDisplay} 的邮件内容（若系统未自动弹出邮件客户端，可点击下方按钮直接发送）。`
                    : `Prepared an email draft addressed to ${CONTACT_LINKS.emailDisplay}. If your mail client didn't open automatically, click below:`}
                </p>
                <a
                  href={submitState.mailtoUrl}
                  className="mt-2 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f3ef] underline decoration-[#f23838] underline-offset-4 hover:text-[#f23838]"
                >
                  {zh ? "打开邮件客户端发送 →" : "Open Email App to Send →"}
                </a>
              </div>
            ) : null}

            {submitState.status === "error" ? (
              <p
                role="alert"
                className="border-l-2 border-[#f23838] pl-3 text-xs text-[#ff8f8f]"
              >
                {submitState.message}
              </p>
            ) : null}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
