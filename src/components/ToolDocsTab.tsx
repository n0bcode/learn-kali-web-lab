import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { CodeBlock } from "./CodeBlock";
import type { Tool } from "./ToolCard";

interface Props {
  tool: Tool;
}

export function ToolDocsTab({ tool }: Props) {
  return (
    <div className="prose prose-invert prose-cyan max-w-none markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || "");
            return !inline ? (
              <CodeBlock
                code={String(children).replace(/\n$/, "")}
                language={match ? match[1] : "bash"}
              />
            ) : (
              <code
                className="bg-gray-800 text-cyan-300 px-1.5 py-0.5 rounded text-sm"
                {...props}
              >
                {children}
              </code>
            );
          },
        }}
      >
        {tool.details_markdown || "*No detailed documentation available.*"}
      </ReactMarkdown>
    </div>
  );
}
