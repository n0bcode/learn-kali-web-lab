import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { CodeBlock } from "./CodeBlock";

describe("CodeBlock", () => {
  it("renders neutral code block by default", () => {
    render(<CodeBlock code="console.log('test');" />);
    expect(screen.getByText("console.log('test');")).toBeInTheDocument();
  });

  it("renders vulnerable code block with title", () => {
    render(
      <CodeBlock code="eval(input);" variant="vulnerable" title="XSS Example" />
    );
    expect(screen.getByText("VULNERABLE")).toBeInTheDocument();
    expect(screen.getByText("— XSS Example")).toBeInTheDocument();
  });

  it("copies code to clipboard", async () => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockImplementation(() => Promise.resolve()),
      },
    });

    render(
      <CodeBlock code="alert(1);" variant="exploit" title="Exploit Code" />
    );
    const copyButton = screen.getByTitle("Copy code");
    fireEvent.click(copyButton);

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("alert(1);");
  });
});
