"use client";

import { useState } from "react";
import { quiz } from "@/lib/learn";

export default function QuizList() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const done = Object.keys(answers).length;
  const right = quiz.filter((q, i) => answers[i] === q.a).length;

  return (
    <div>
      <ol className="border-t border-[var(--rule)]">
        {quiz.map((q, i) => {
          const answered = i in answers;
          const correct = answers[i] === q.a;
          return (
            <li key={q.q} className="border-b border-[var(--rule)] py-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <p className="font-han text-lead leading-[1.8]">
                  <span className="mr-3 text-meta text-[var(--gold)]">{q.level}</span>
                  {q.q}
                </p>
                <div className="flex shrink-0 gap-2">
                  {[true, false].map((v) => (
                    <button
                      key={String(v)}
                      type="button"
                      disabled={answered}
                      aria-label={`${v ? "對" : "錯"}：${q.q}`}
                      onClick={() => setAnswers((a) => ({ ...a, [i]: v }))}
                      className={`h-11 w-16 border font-han text-copy transition-colors ${
                        answered && answers[i] === v
                          ? "border-cinnabar bg-cinnabar text-paper"
                          : "border-[var(--rule-strong)] enabled:hover:border-[var(--gold)] disabled:opacity-40"
                      }`}
                    >
                      {v ? "對" : "錯"}
                    </button>
                  ))}
                </div>
              </div>
              <div aria-live="polite">
                {answered && (
                  <p className="learn-p mt-4">
                    <strong className="font-semibold text-[var(--fg)]">{correct ? "答對了。" : `答案是「${q.a ? "對" : "錯"}」。`}</strong>
                    {q.why}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" className="mt-6 min-h-[44px]">
        {done === quiz.length && (
          <p className="flex flex-wrap items-center gap-5 font-han text-lead">
            {quiz.length} 題答對 {right} 題。
            <button type="button" onClick={() => setAnswers({})} className="min-h-[44px] text-[var(--gold)] underline underline-offset-4">
              再試一次
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
