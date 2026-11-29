import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contribute", description: `How to contribute to ${site.name}.` };

export default function Contribute() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="article">
        <h1>Contribute</h1>
        <p>
          {site.name} is written by engineers preparing for, or running, interviews. Every page is a plain MDX file in the{" "}
          <code>content/</code> folder, so you can fix a typo or add a whole topic without touching React.
        </p>
        <h2>Quick start</h2>
        <ol>
          <li>Fork the repo and run <code>npm install && npm run dev</code>.</li>
          <li>Copy a template from <code>CONTRIBUTING.md</code> into <code>content/&lt;track&gt;/your-topic.mdx</code>.</li>
          <li>Run <code>npm run lint:content</code> to check the frontmatter.</li>
          <li>Open a pull request.</li>
        </ol>
        <h2>Ground rules</h2>
        <ul>
          <li>Write in your own words. Never paste text or diagrams from paid courses or other sites.</li>
          <li>Cite sources for facts, numbers and specs (official docs, papers, engineering blogs).</li>
          <li>Prefer trade-offs over absolutes: interviews reward reasoning, not slogans.</li>
        </ul>
        <p>
          <a href={`${site.repo}/blob/main/CONTRIBUTING.md`}>Read the full contributing guide on GitHub →</a>
        </p>
      </div>
    </div>
  );
}
