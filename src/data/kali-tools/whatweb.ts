import type { KaliTool } from "../vulnerabilities";

export const whatWebTool: KaliTool = {
  name: "WhatWeb",
  category: "Information Gathering",
  description:
    "Nhận diện website: CMS, framework, JavaScript libraries, web servers, embedded devices, version numbers, email, IDs, etc.",
  usage: "whatweb [options] [URLs]",
  flags: [
    { flag: "-v", desc: "Verbose output" },
    { flag: "-a", desc: "Aggression level (1-4)" },
    { flag: "--color=never", desc: "Disable color output" },
    { flag: "--log-json", desc: "Log output in JSON" },
  ],
  example: `# Basic fingerprint
whatweb target.com

# Aggressive scan
whatweb -a 4 -v target.com`,
};
