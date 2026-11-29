"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Eye, Lock, Pause, Play, RotateCcw, Timer } from "lucide-react";
import clsx from "clsx";
import { readJSON, writeJSON } from "./storage";

export interface PracticeStep {
  title: string;
  content: ReactNode;
}

const DURATIONS = [30, 45, 60];

function useTimer(storageKey: string) {
  const [minutes, setMinutes] = useState(45);
  const [elapsed, setElapsed] = useState(0); // seconds
  const [running, setRunning] = useState(false);
  const started = useRef<number | null>(null);
  const base = useRef(0);

  useEffect(() => {
    const saved = readJSON<{ minutes: number; elapsed: number }>(storageKey, { minutes: 45, elapsed: 0 });
    setMinutes(saved.minutes);
    setElapsed(saved.elapsed);
    base.current = saved.elapsed;
  }, [storageKey]);

  useEffect(() => {
    if (!running) return;
    started.current = Date.now();
    const id = setInterval(() => {
      const e = base.current + Math.floor((Date.now() - (started.current ?? Date.now())) / 1000);
      setElapsed(e);
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    writeJSON(storageKey, { minutes, elapsed });
  }, [storageKey, minutes, elapsed]);

  const pause = () => {
    base.current = elapsed;
    setRunning(false);
  };
  const reset = () => {
    base.current = 0;
    setElapsed(0);
    setRunning(false);
  };
  return { minutes, setMinutes, elapsed, running, start: () => setRunning(true), pause, reset };
}

const fmt = (s: number) => {
  const sign = s < 0 ? "−" : "";
  s = Math.abs(s);
  return `${sign}${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export function PracticeSession({
  id,
  title,
  prompt,
  steps,
  solutionHref,
}: {
  id: string;
  title: string;
  prompt: ReactNode;
  steps: PracticeStep[];
  solutionHref: string;
}) {
  const t = useTimer(`dip:practice-timer:${id}`);
  const [notes, setNotes] = useState("");
  const [revealed, setRevealed] = useState(0);
  const loaded = useRef(false);

  useEffect(() => {
    const saved = readJSON<{ notes: string; revealed: number }>(`dip:practice:${id}`, { notes: "", revealed: 0 });
    setNotes(saved.notes);
    setRevealed(saved.revealed);
    loaded.current = true;
  }, [id]);

  useEffect(() => {
    if (loaded.current) writeJSON(`dip:practice:${id}`, { notes, revealed });
  }, [id, notes, revealed]);

  const remaining = t.minutes * 60 - t.elapsed;
  const over = remaining < 0;
  const pct = Math.min(100, (t.elapsed / (t.minutes * 60)) * 100);

  return (
    <div>
      <div className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-sky-50 to-violet-50 p-6 dark:border-zinc-800 dark:from-sky-950/30 dark:to-violet-950/30">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">Practice mode</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <div className="mt-3 text-zinc-700 dark:text-zinc-300">{prompt}</div>
        <p className="mt-3 text-sm text-zinc-500">
          Talk through it as if the interviewer were in the room: requirements first, then estimates, API, design and deep dives. Reveal the reference answer one step at a time when you&apos;re done with each part.
        </p>
      </div>

      <div className="sticky top-14 z-30 -mx-4 mt-6 border-b border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="flex flex-wrap items-center gap-3">
          <Timer size={18} className={over ? "text-red-500" : "text-zinc-500"} />
          <span className={clsx("w-20 font-mono text-2xl font-semibold tabular-nums", over && "text-red-600 dark:text-red-400")} aria-live="off">
            {fmt(remaining)}
          </span>
          {t.running ? (
            <button type="button" onClick={t.pause} className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium dark:border-zinc-700">
              <Pause size={14} /> Pause
            </button>
          ) : (
            <button type="button" onClick={t.start} className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-700">
              <Play size={14} /> {t.elapsed ? "Resume" : "Start"}
            </button>
          )}
          <button type="button" onClick={t.reset} aria-label="Reset timer" className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <RotateCcw size={16} />
          </button>
          <div className="ml-auto flex items-center gap-1 text-sm" role="group" aria-label="Interview length">
            {DURATIONS.map((m) => (
              <button
                key={m}
                type="button"
                disabled={t.running}
                onClick={() => t.setMinutes(m)}
                className={clsx(
                  "rounded-md px-2 py-1 disabled:opacity-50",
                  t.minutes === m ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                )}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className={clsx("h-full transition-all", over ? "bg-red-500" : "bg-sky-500")} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section aria-label="Your notes" className="lg:sticky lg:top-36 lg:self-start">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-semibold">Your answer</h2>
            <span className="text-xs text-zinc-500">Saved in this browser</span>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            spellCheck={false}
            placeholder={"Functional requirements:\n- \n\nNon-functional requirements:\n- \n\nEstimates:\n\nAPI:\n\nHigh-level design:\n\nDeep dives:\n"}
            className="h-[50vh] w-full resize-y lg:h-[calc(100vh-13rem)] rounded-2xl border border-zinc-300 bg-white p-4 font-mono text-sm leading-relaxed outline-none focus:border-sky-500 dark:border-zinc-700 dark:bg-zinc-900"
          />
        </section>

        <section aria-label="Reference answer">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-semibold">
              Reference answer{" "}
              <span className="text-sm font-normal text-zinc-500">
                {revealed}/{steps.length}
              </span>
            </h2>
            <div className="flex gap-3 text-sm">
              {revealed < steps.length && (
                <button type="button" onClick={() => setRevealed(steps.length)} className="font-medium text-sky-700 hover:underline dark:text-sky-400">
                  Reveal all
                </button>
              )}
              {revealed > 0 && (
                <button type="button" onClick={() => setRevealed(0)} className="font-medium text-zinc-500 hover:underline">
                  Hide all
                </button>
              )}
            </div>
          </div>
          <ol className="space-y-3">
            {steps.map((s, i) => {
              const shown = i < revealed;
              const isNext = i === revealed;
              return (
                <li key={s.title} className="rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-3 px-4 py-3">
                    <span className={clsx("grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold", shown ? "bg-sky-600 text-white" : "bg-zinc-200 text-zinc-500 dark:bg-zinc-800")}>
                      {i + 1}
                    </span>
                    <span className={clsx("flex-1 font-medium", !shown && "text-zinc-500")}>{s.title.replace(/^\d+\.\s*/, "")}</span>
                    {!shown &&
                      (isNext ? (
                        <button type="button" onClick={() => setRevealed(i + 1)} className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-2.5 py-1 text-xs font-medium hover:border-sky-500 dark:border-zinc-700">
                          <Eye size={13} /> Reveal
                        </button>
                      ) : (
                        <Lock size={14} className="text-zinc-400" aria-label="Locked" />
                      ))}
                  </div>
                  {shown && <div className="article border-t border-zinc-200 px-4 pb-4 text-[0.92rem] dark:border-zinc-800">{s.content}</div>}
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-sm text-zinc-500">
            Prefer to read it straight through?{" "}
            <Link href={solutionHref} className="text-sky-700 underline dark:text-sky-400">
              Open the full walkthrough
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
