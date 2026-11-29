import type { Metadata } from "next";
import { getAllQuestions } from "@/lib/questions";
import { renderMdx } from "@/lib/mdx";
import { QuestionBank, type QuestionItem } from "@/components/question-bank";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interview questions",
  description: "Conceptual interview questions on system design, GenAI, RAG, agents, MCP and ML, with model answers and follow-ups.",
};

export default async function Questions() {
  const questions = getAllQuestions();
  const items: QuestionItem[] = await Promise.all(
    questions.map(async (q) => ({
      id: q.id,
      track: q.track,
      q: q.q,
      difficulty: q.difficulty,
      tags: q.tags,
      followups: q.followups,
      answer: await renderMdx(q.answer, "md"),
    }))
  );
  return (
    <div className="mx-auto max-w-4xl px-4 py-12" data-pagefind-body>
      <h1 className="text-3xl font-bold tracking-tight" data-pagefind-meta="title">Interview questions</h1>
      <p className="mb-8 mt-2 text-zinc-600 dark:text-zinc-400">
        Short conceptual questions you're likely to get. Try answering out loud before you open the model answer.{" "}
        <a className="text-sky-700 underline dark:text-sky-400" href={`${site.repo}/tree/main/content/questions`}>
          Add a question
        </a>
        .
      </p>
      <QuestionBank items={items} />
    </div>
  );
}
