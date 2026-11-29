# Contributing to DevInterviewsPrep

Thanks for helping! Every page on the site is an MDX file in `content/<track>/`.
You can fix a typo in the GitHub web editor, or add a whole topic without touching React.

## Local setup

```bash
git clone https://github.com/harish-r22/DevInterviewsPrep.com.git
cd DevInterviewsPrep.com
npm install
npm run dev
```

The site runs at http://localhost:3000. Before opening a PR, check your content with:

```bash
npm run lint:content
```

Search only works on the production build (`npm run build`, then `npx serve out`).

## Ground rules

1. **Original writing only.** Don't paste or lightly reword text, diagrams or problem
   write-ups from paid courses (Hello Interview, ByteByteGo, Educative, etc.), books or blogs.
   Read widely, then explain it your way.
2. **Cite sources** for specs, numbers and claims: official docs, papers, engineering blogs.
3. **Teach trade-offs, not slogans.** "Use Kafka" is weak; "use Kafka because we need replay
   and ordered per-key processing, at the cost of operating a cluster" is strong.
4. **Keep it current.** Update `lastReviewed` whenever you check a page against its sources.
   This matters most for fast-moving topics like MCP, agent frameworks and models.

## Tracks (folder names)

`hld` · `genai` · `rag` · `agents` · `mcp` · `ml` · `genai-design`

## Frontmatter (required)

```yaml
---
title: Consistent Hashing
description: One sentence shown under the title and in search results.
track: hld                 # must match the folder
type: concept              # concept | problem
difficulty: medium         # easy | medium | hard
tags: [sharding, hashing]
order: 40                  # position within the track (concepts ~1–99, problems 100+)
lastReviewed: 2026-11-29
---
```

## Components you can use in MDX

| Component | Use |
|---|---|
| `<TLDR>…</TLDR>` | 3–5 bullet summary at the top of every page (required) |
| `<Callout type="info \| tip \| warning \| interview" title="…">…</Callout>` | Side notes; `interview` is for "what to say in the room" |
| ` ```mermaid ` code block | Diagrams (flowcharts, sequence diagrams, ER diagrams) |
| `<Quiz questions={[{ q, options, answer, explanation }]} />` | Self-check quiz; `answer` is the 0-based index of the correct option |

Avoid bare `<` and `{` characters in prose: MDX treats them as JSX. Write "under 50 ms"
rather than "&lt; 50 ms", or put them in `inline code`.

## Template: concept page

```mdx
<TLDR>
- …
</TLDR>

## Why it matters in interviews
## Core explanation          (include a mermaid diagram)
## Trade-offs                (a table works well)
## Common interview follow-ups
<Callout type="interview" title="When to bring it up">…</Callout>
<Quiz questions={[…]} />
## Related
## Further reading
```

## Template: design problem (the 6-step framework)

```mdx
<TLDR>…</TLDR>

## 1. Functional requirements       (core vs. out of scope)
## 2. Non-functional requirements   (scale, latency, availability, consistency; AI: cost, groundedness, safety)
## 3. Back-of-the-envelope estimation
## 4. Core entities and API
## 5. High-level design             (build it one requirement at a time, with mermaid diagrams)
## 6. Deep dives                    (3–5 ### subsections)
## What interviewers look for       (mid-level / senior / staff table)
## Common mistakes
<Quiz questions={[…]} />
## Related
```

The content linter checks that problem pages include sections 1, 2, 5 and 6.

## Adding interview questions

Questions live in `content/questions/<track>.yml`, one file per track. Add an entry:

```yaml
- id: cache-stampede            # kebab-case, unique within the file
  q: How do you prevent a cache stampede?
  difficulty: medium            # easy | medium | hard
  tags: [caching]
  answer: |
    Markdown is fine here: **bold**, lists, `code`.
  followups:                    # optional
    - What if the lock holder crashes?
```

Keep answers short (one to three paragraphs or a short list) and practical: what you'd actually say in the interview.

## Pull request checklist

- [ ] Original writing; sources linked
- [ ] `npm run lint:content` passes
- [ ] Viewed locally in light and dark mode
- [ ] `lastReviewed` updated
