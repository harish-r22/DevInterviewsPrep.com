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
npm run dev
```

Open http://localhost:3000. To build and preview the production site (static files in `./out`, plus the search index):

```bash
npm run build
npx serve out
```

> Search is built by Pagefind after `next build`, so it only works on the production build.

## Deploy

**GitHub Pages (included):** push to `main`, then in the repo go to *Settings → Pages → Source: GitHub Actions*.

The site currently lives at **https://harish-r22.github.io/DevInterviewsPrep.com/**, which needs the repository
variable `BASE_PATH` = `/DevInterviewsPrep.com` (*Settings → Secrets and variables → Actions → Variables*).

To move to a custom domain later:
1. Point the domain's DNS at GitHub Pages (A records for `@` → `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`; CNAME `www` → `harish-r22.github.io`).
2. Add the domain under *Settings → Pages → Custom domain*.
3. Delete the `BASE_PATH` variable, and change `url` in `lib/site.ts` to the new domain.

**Vercel / Cloudflare Pages:** import the repo, build command `npm run build`, output directory `out`.

## Project structure

```
app/                 Next.js routes (landing, tracks, pages, problems, Q&A, practice, bookmarks)
components/          UI and MDX components (Callout, TLDR, Quiz, Mermaid, search, TOC)
content/<track>/     All learning content as MDX ← most contributions go here
content/questions/   Q&A bank, one YAML file per track
lib/                 Content loading, MDX rendering, site config
scripts/             Content linter
```

## Contributing

Content contributions are very welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for templates and rules.
All content must be original writing.

## License

Code: [MIT](LICENSE) · Content: [CC BY-SA 4.0](LICENSE-CONTENT.md)
