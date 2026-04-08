import React from "react";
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
    <div className="prose prose-cyan max-w-4xl markdown-body text-kali-text-primary">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug]}
        components={{
          // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
          pre({ children, ...props }: any) {
            // react-markdown passes the code element as a child of pre
            const childArray = React.Children.toArray(children);
            const firstChild = childArray[0];

            if (
              childArray.length === 1 &&
              React.isValidElement(firstChild) &&
              (firstChild.props as any).node?.tagName === "code"
            ) {
              const codeProps = firstChild.props as any;
              const codeString = codeProps.children || "";
              const match = /language-(\w+)/.exec(codeProps.className || "");
              return (
                <CodeBlock
                  code={String(codeString).replace(/\n$/, "")}
                  language={match ? match[1] : "bash"}
                />
              );
            }
            return <pre {...props}>{children}</pre>;
          },
          code({ node, className, children, ...props }: any) {
            return (
              <code
                className="bg-kali-surface text-cyan-300 px-1.5 py-0.5 rounded text-sm"
                {...props}
              >
                {children}
              </code>
            );
          },
          img({ node, ...props }: any) {
            return (
              <img
                className="max-w-[200px] h-auto object-contain mx-auto my-4"
                {...props}
              />
            );
          },
        }}
      >
        {tool.details_markdown || "*No detailed documentation available.*"}
      </ReactMarkdown>
    </div>
  );
}
