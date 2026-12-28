"use client";

import * as m from "framer-motion/m";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

import { EMAIL } from "@/lib/path";

const offerings = [
  { zh: "藏品諮詢", en: "Collection consultation", note: "私人藏家・拍場顧問" },
  { zh: "鑒定討論", en: "Authentication discussion", note: "石性・銘識・流傳" },
  { zh: "文化交流", en: "Cultural exchange", note: "雅集・專題講演" },
  { zh: "展覽合作", en: "Exhibition collaboration", note: "借展・聯合策展" },
];

export default function Consultation() {
  const [opened, setOpened] = useState(false);
  return (
    <section
      id="consultation"
      className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg) 0%, var(--bg-elev) 100%)",
      }}
    >
      <span className="hidden min-[1840px]:block absolute left-10 top-32 vertical-rl font-han text-meta tracking-[0.6em] text-[var(--fg-faint)]">
        柒・藏硯交流
      </span>

      <div className="mx-auto max-w-[1640px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left */}
        <div className={EMAIL ? "lg:col-span-5" : "lg:col-span-8"}>
          <SectionHeader
            zh={EMAIL ? "敬候雅函" : "以硯會友"}
            en="A correspondence between connoisseurs."
          />
          <p className="mt-10 max-w-[40ch] font-han text-copy leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
            {EMAIL
              ? "凡有志於文房四寶、欲索閱完整圖錄、研究合作、藏品鑒定、或機構借展者，敬請賜函。回覆通常在七日之內，書齋無事，必當細覆。"
              : "歡迎藏品諮詢、鑒定討論、文化交流與展覽合作。線上表單整理中，暫時不收信。"}
          </p>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
            {offerings.map((o, i) => (
              <m.li
                key={o.zh}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="bg-[var(--bg)] p-5 flex flex-col gap-1"
              >
                <span className="font-han text-copy tracking-[0.1em] text-[var(--fg)]">{o.zh}</span>
                <span className="font-display italic text-label tracking-[0.04em] text-[var(--fg-muted)]" lang="en">
                  {o.en}
                </span>
                <span className="font-han text-meta tracking-[0.1em] text-[var(--fg-faint)] mt-1">
                  {o.note}
                </span>
              </m.li>
            ))}
          </ul>

          <div className="mt-10 space-y-3 text-[var(--fg-muted)]">
            <p className="font-han text-label text-[var(--fg-faint)]">
              直接聯絡
            </p>
            {EMAIL && <p className="font-han text-copy tracking-[0.1em]">
              <span className="text-[var(--gold)] mr-3" aria-hidden>✉</span>
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[44px] items-center break-all underline underline-offset-4 hover:text-[var(--accent-text)] transition-colors">{EMAIL}</a>
            </p>}
            <p className="font-han text-copy tracking-[0.1em]">
              <span className="text-[var(--gold)] mr-3" aria-hidden>微</span>
              微信　YanYun-Studio-2026
            </p>
          </div>
        </div>

        {/* Right: form */}
        {EMAIL && <div className="lg:col-span-7">
          <m.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const v = (k: string) => String(f.get(k) ?? "").trim();
              const body = [["姓名", "name"], ["郵箱", "email"], ["電話", "phone"], ["身份", "identity"]]
                .filter(([, k]) => v(k))
                .map(([label, k]) => `${label}：${v(k)}`)
                .concat("", v("message"))
                .join("\r\n");
              window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`【預約交流】${v("topic")}`)}&body=${encodeURIComponent(body)}`;
              setOpened(true);
            }}
            className="relative border border-[var(--rule)] p-6 pt-10 md:p-12 bg-[var(--bg)]"
          >
            <div className="absolute -top-3 left-8 px-3 bg-[var(--bg)] font-han text-copy tracking-[0.1em] text-[var(--gold)]">
              書函
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-2">
              <Field label="姓名" labelEn="Name" id="name" autoComplete="name" required />
              <Field label="郵箱" labelEn="Email" id="email" type="email" autoComplete="email" required />
              <Field label="電話" labelEn="Phone" id="phone" type="tel" autoComplete="tel" />
              <Field label="身份" labelEn="Identity" id="identity" placeholder="藏家・學者・機構代表" />
            </div>

            <div className="mt-8">
              <label htmlFor="topic" className="flex items-baseline justify-between mb-2">
                <span className="font-han text-meta tracking-[0.1em] text-[var(--fg)]">主題<span className="text-[var(--accent-text)] ml-1" aria-hidden>*</span></span>
                <span className="font-display italic text-label tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
                  Subject
                </span>
              </label>
              <select
                id="topic"
                name="topic"
                required
                className="input-line"
                defaultValue=""
              >
                <option value="" disabled>請擇一</option>
                <option>藏品諮詢</option>
                <option>鑒定討論</option>
                <option>文化交流</option>
                <option>展覽合作</option>
                <option>媒體採訪</option>
              </select>
            </div>

            <div className="mt-8">
              <label htmlFor="message" className="flex items-baseline justify-between mb-2">
                <span className="font-han text-meta tracking-[0.1em] text-[var(--fg)]">來函<span className="text-[var(--accent-text)] ml-1" aria-hidden>*</span></span>
                <span className="font-display italic text-label tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
                  Message
                </span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="敬請略述來意"
                className="input-line resize-y leading-[1.9]"
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 justify-between">
              <p className="font-display italic text-label tracking-[0.04em] text-[var(--fg-faint)] max-w-[40ch]" lang="en">
                Replies within seven days. Letters in English, Japanese and Korean are welcome.
              </p>
              <button type="submit" className="btn-primary">
                <span>用郵件寄出</span>
                <ArrowGlyph />
              </button>
            </div>
            <p role="status" className="mt-6 font-han text-copy leading-[1.9] text-[var(--fg-muted)]">
              {opened
                ? <>已為你開啟郵件程式，請在那裡按下傳送，信才會寄出。沒有跳出視窗的話，請直接寫信到 {EMAIL}。</>
                : "按下後會開啟你的郵件程式，內容已經填好。本站不會儲存你填寫的資料。"}
            </p>
          </m.form>
        </div>}
      </div>
    </section>
  );
}

function Field({
  label,
  labelEn,
  id,
  type = "text",
  required = false,
  placeholder,
  autoComplete,
}: {
  label: string;
  labelEn: string;
  id: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between mb-2">
        <span className="font-han text-meta tracking-[0.1em] text-[var(--fg)]">
          {label}{required && <span className="text-[var(--accent-text)] ml-1" aria-hidden>*</span>}
        </span>
        <span className="font-display italic text-label tracking-[0.04em] text-[var(--fg-faint)]" lang="en">
          {labelEn}
        </span>
      </label>
      <input
        id={id}
        name={id}
        autoComplete={autoComplete}
        type={type}
        required={required}
        placeholder={placeholder}
        className="input-line"
      />
    </div>
  );
}

function ArrowGlyph() {
  return (
    <svg width="18" height="10" viewBox="0 0 28 10" fill="none">
      <path d="M0 5h26M22 1l4 4-4 4" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
