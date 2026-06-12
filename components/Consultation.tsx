"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

const offerings = [
  { zh: "藏品諮詢", en: "Collection consultation", note: "私人藏家・拍場顧問" },
  { zh: "鑒定討論", en: "Authentication discussion", note: "石性・銘識・流傳" },
  { zh: "文化交流", en: "Cultural exchange", note: "雅集・專題講演" },
  { zh: "展覽合作", en: "Exhibition collaboration", note: "借展・聯合策展" },
];

export default function Consultation() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section
      id="consultation"
      className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg) 0%, var(--bg-elev) 100%)",
      }}
    >
      <span className="hidden md:block absolute left-10 top-32 vertical-rl font-han text-[11px] tracking-[0.6em] text-[var(--fg-faint)]">
        柒・藏硯交流
      </span>

      <div className="mx-auto max-w-[1480px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left */}
        <div className="lg:col-span-5">
          <SectionHeader
            chapter="VII · Consult"
            kicker="預約交流"
            zh="藏硯交流．敬候雅函"
            en="A correspondence between connoisseurs."
          />
          <p className="mt-10 max-w-[40ch] font-han text-[15px] leading-[2.0] tracking-[0.05em] text-[var(--fg-muted)]">
            凡有志於文房四寶、欲索閱完整圖錄、研究合作、藏品鑒定、或機構借展者，
            敬請賜函。回覆通常在七日之內，書齋無事，必當細覆。
          </p>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
            {offerings.map((o, i) => (
              <motion.li
                key={o.zh}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="bg-[var(--bg)] p-5 flex flex-col gap-1"
              >
                <span className="font-han text-[14px] tracking-[0.2em] text-[var(--fg)]">{o.zh}</span>
                <span className="font-display italic text-[11px] tracking-[0.2em] text-[var(--fg-muted)]">
                  {o.en}
                </span>
                <span className="font-han text-[11px] tracking-[0.15em] text-[var(--fg-faint)] mt-1">
                  {o.note}
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 space-y-3 text-[var(--fg-muted)]">
            <p className="font-display italic text-[12px] tracking-[0.25em] text-[var(--fg-faint)]">
              direct lines · 直通
            </p>
            <p className="font-han text-[14px] tracking-[0.15em]">
              <span className="text-[var(--gold)] mr-3">✉</span>
              studio@qiannian-yanyun.art
            </p>
            <p className="font-han text-[14px] tracking-[0.15em]">
              <span className="text-[var(--gold)] mr-3">微</span>
              WeChat · YanYun-Studio-2026
            </p>
            <p className="font-han text-[14px] tracking-[0.15em]">
              <span className="text-[var(--gold)] mr-3">℡</span>
              +852 2898 ★★★★ <span className="text-[10px] opacity-60">（書齋專線）</span>
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-7">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="relative border border-[var(--rule)] p-8 md:p-12 bg-[var(--bg)]"
          >
            <div className="absolute -top-3 left-8 px-3 bg-[var(--bg)] font-display italic text-[12px] tracking-[0.3em] text-[var(--gold)]">
              Letter of Introduction · 書 函
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-2">
              <Field label="姓名" labelEn="Name" id="name" required />
              <Field label="郵箱" labelEn="Email" id="email" type="email" required />
              <Field label="電話" labelEn="Phone" id="phone" />
              <Field label="身份" labelEn="Identity" id="identity" placeholder="藏家・學者・機構代表" />
            </div>

            <div className="mt-8">
              <label htmlFor="topic" className="flex items-baseline justify-between mb-2">
                <span className="font-han text-[12px] tracking-[0.3em] text-[var(--fg)]">主題</span>
                <span className="font-display italic text-[10px] tracking-[0.2em] text-[var(--fg-faint)]">
                  Subject
                </span>
              </label>
              <select
                id="topic"
                className="w-full bg-transparent border-b border-[var(--rule-strong)] py-3 font-han text-[14px] tracking-[0.1em] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition"
                defaultValue=""
              >
                <option value="" disabled>—— 請擇一 ——</option>
                <option>藏品諮詢 · Collection consultation</option>
                <option>鑒定討論 · Authentication discussion</option>
                <option>文化交流 · Cultural exchange</option>
                <option>展覽合作 · Exhibition collaboration</option>
                <option>媒體採訪 · Press</option>
              </select>
            </div>

            <div className="mt-8">
              <label htmlFor="message" className="flex items-baseline justify-between mb-2">
                <span className="font-han text-[12px] tracking-[0.3em] text-[var(--fg)]">來函</span>
                <span className="font-display italic text-[10px] tracking-[0.2em] text-[var(--fg-faint)]">
                  Message
                </span>
              </label>
              <textarea
                id="message"
                rows={6}
                placeholder="敬請略述來意 ……"
                className="w-full bg-transparent border-b border-[var(--rule-strong)] py-3 font-han text-[14px] leading-[1.9] tracking-[0.08em] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition resize-none placeholder:text-[var(--fg-faint)]"
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 justify-between">
              <p className="font-display italic text-[11px] tracking-[0.25em] text-[var(--fg-faint)] max-w-[40ch]">
                Replies are sent from the studio within seven days. Korean, Japanese, English correspondence welcome.
              </p>
              <button type="submit" className="btn-primary">
                <span>{submitted ? "已寄出 · sent" : "預約交流"}</span>
                <ArrowGlyph />
              </button>
            </div>
          </motion.form>
        </div>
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
}: {
  label: string;
  labelEn: string;
  id: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between mb-2">
        <span className="font-han text-[12px] tracking-[0.3em] text-[var(--fg)]">
          {label}{required && <span className="text-[var(--accent)] ml-1">*</span>}
        </span>
        <span className="font-display italic text-[10px] tracking-[0.2em] text-[var(--fg-faint)]">
          {labelEn}
        </span>
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-[var(--rule-strong)] py-3 font-han text-[14px] tracking-[0.08em] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition placeholder:text-[var(--fg-faint)]"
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
