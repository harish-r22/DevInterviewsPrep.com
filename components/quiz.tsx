"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import clsx from "clsx";

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // index into options
  explanation: string;
}

export function Quiz({ questions, title = "Test yourself" }: { questions: QuizQuestion[]; title?: string }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
  const answered = picked.filter((p) => p !== null).length;
  const correct = picked.filter((p, i) => p === questions[i].answer).length;

  return (
    <section className="not-prose my-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="text-sm text-zinc-500">
          {answered === questions.length ? `Score: ${correct}/${questions.length}` : `${answered}/${questions.length} answered`}
        </span>
      </div>
      <ol className="space-y-6">
        {questions.map((item, qi) => {
          const choice = picked[qi];
          return (
            <li key={qi}>
              <p className="mb-2 font-medium">
                {qi + 1}. {item.q}
              </p>
              <div className="grid gap-2">
                {item.options.map((opt, oi) => {
                  const isPicked = choice === oi;
                  const isAnswer = item.answer === oi;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={choice !== null}
                      onClick={() => setPicked((p) => p.map((v, i) => (i === qi ? oi : v)))}
                      className={clsx(
                        "flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition",
                        choice === null && "border-zinc-300 hover:border-sky-500 hover:bg-white dark:border-zinc-700 dark:hover:bg-zinc-800",
                        choice !== null && isAnswer && "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40",
                        choice !== null && isPicked && !isAnswer && "border-red-500 bg-red-50 dark:bg-red-950/40",
                        choice !== null && !isPicked && !isAnswer && "border-zinc-200 opacity-60 dark:border-zinc-800"
                      )}
                    >
                      {choice !== null && isAnswer && <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />}
                      {choice !== null && isPicked && !isAnswer && <XCircle size={16} className="shrink-0 text-red-600" />}
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {choice !== null && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.explanation}</p>}
            </li>
          );
        })}
      </ol>
      {answered > 0 && (
        <button
          type="button"
          onClick={() => setPicked(questions.map(() => null))}
          className="mt-5 text-sm font-medium text-sky-600 hover:underline dark:text-sky-400"
        >
          Reset quiz
        </button>
      )}
    </section>
  );
}
