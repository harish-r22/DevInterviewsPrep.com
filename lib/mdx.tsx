import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeShiki from "@shikijs/rehype";
import { visit } from "unist-util-visit";
import { mdxComponents } from "@/components/mdx-components";

/**
 * Turn ```mermaid fenced blocks into <Mermaid chart="..." /> before Shiki sees them,
 * so diagrams render client-side instead of being highlighted as code.
 */
function remarkMermaid() {
  return (tree: any) => {
    visit(tree, "code", (node: any, index: number | undefined, parent: any) => {
      if (node.lang !== "mermaid" || !parent || index === undefined) return;
      parent.children[index] = {
        type: "mdxJsxFlowElement",
        name: "Mermaid",
        attributes: [{ type: "mdxJsxAttribute", name: "chart", value: node.value }],
        children: [],
      };
    });
  };
}

/** Render MDX (default) or plain Markdown (format: "md", no JSX, safe for any text). */
export async function renderMdx(source: string, format: "mdx" | "md" = "mdx") {
  const { default: Content } = await evaluate(source, {
    ...(runtime as any),
    format,
    remarkPlugins: [remarkGfm, remarkMermaid],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
      [rehypeShiki, { themes: { light: "github-light", dark: "github-dark" }, defaultColor: false }],
    ],
  });
  return <Content components={mdxComponents} />;
}
