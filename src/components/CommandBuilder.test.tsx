import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { CommandBuilder } from "./CommandBuilder";

describe("CommandBuilder", () => {
  it("renders null for unknown tools", () => {
    const { container } = render(<CommandBuilder toolId="unknown" />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nmap command builder", () => {
    render(<CommandBuilder toolId="nmap" />);
    expect(screen.getByText("Interactive Command Builder")).toBeInTheDocument();
    expect(screen.getByText("Target IP / Domain")).toBeInTheDocument();
  });

  it("renders gobuster command builder", () => {
    render(<CommandBuilder toolId="gobuster" />);
    expect(screen.getByText("Interactive Command Builder")).toBeInTheDocument();
    expect(screen.getByText("Target URL")).toBeInTheDocument();
  });

  it("renders sqlmap command builder", () => {
    render(<CommandBuilder toolId="sqlmap" />);
    expect(screen.getByText("Interactive Command Builder")).toBeInTheDocument();
    expect(
      screen.getByText("Target URL with vulnerable param")
    ).toBeInTheDocument();
  });

  it("updates generated command for nmap when inputs change", () => {
    render(<CommandBuilder toolId="nmap" />);
    const targetInput = screen.getByPlaceholderText(
      "e.g. 192.168.1.1 or scanme.nmap.org"
    );
    fireEvent.change(targetInput, { target: { value: "10.0.0.1" } });

    // Check if the command updates in the pre tag
    const preElement = screen.getByText(/\$ nmap -T4 -sV -sC 10\.0\.0\.1/);
    expect(preElement).toBeInTheDocument();
  });

  it("copies command to clipboard", async () => {
    // Mock clipboard API
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockImplementation(() => Promise.resolve()),
      },
    });

    render(<CommandBuilder toolId="nmap" />);
    const copyButton = screen.getByTitle("Copy to clipboard");
    fireEvent.click(copyButton);

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "nmap -T4 -sV -sC <target>"
    );
  });
});
