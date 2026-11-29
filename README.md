# DevInterviewsPrep

**Free, open-source interview prep for high-level system design and modern AI engineering.**

Concept guides and worked design problems for:

| Track | Covers |
|---|---|
| System Design | Scalability, caching, sharding, queues, consistency, classic problems |
| GenAI | Transformers, tokenization, sampling, fine-tuning, evaluation |
| RAG | Chunking, embeddings, vector DBs, hybrid search, reranking, evaluation |
| Agents | Tool use, planning, memory, multi-agent patterns, guardrails |
| MCP | Hosts/clients/servers, primitives, transports, auth, security |
| ML | ML fundamentals and ML system design |
| AI System Design | RAG chatbots, AI agents, LLM gateways, inference serving |

No sign-up, no paywall. Progress and bookmarks are saved in your browser.

## Tech

Next.js 15 (static export) · Tailwind CSS 4 · MDX · Mermaid · Shiki · Pagefind search.
No backend and no database: the whole site is static HTML.

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # static site in ./out, plus the search index
npx serve out          # preview the production build
```

> Search is built by Pagefind after `next build`, so it only works on the production build.

## Deploy

**GitHub Pages (included):** push to `main`, then in the repo go to *Settings → Pages → Source: GitHub Actions*.
- With the custom domain **DevInterviewsPrep.com**, add it under *Settings → Pages → Custom domain*
  and leave `BASE_PATH` unset.
- Without a custom domain (served at `username.github.io/<repo>`), add a repository variable
  `BASE_PATH` = `/<repo>` under *Settings → Secrets and variables → Actions → Variables*.

**Vercel / Cloudflare Pages:** import the repo, build command `npm run build`, output directory `out`.

Before launch, replace `YOUR_GITHUB_USER` in `lib/site.ts` and `CONTRIBUTING.md`.

## Project structure

```
app/                 Next.js routes (landing, tracks, pages, problems, contribute)
components/          UI and MDX components (Callout, TLDR, Quiz, Mermaid, search, TOC)
content/<track>/     All learning content as MDX ← most contributions go here
lib/                 Content loading, MDX rendering, site config
scripts/             Content linter
```

## Contributing

Content contributions are very welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for templates and rules.
All content must be original writing.

## License

Code: [MIT](LICENSE) · Content: [CC BY-SA 4.0](LICENSE-CONTENT.md)
