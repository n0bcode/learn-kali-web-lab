import type { KaliTool } from "../vulnerabilities";

export const nucleiTool: KaliTool = {
  name: "Nuclei",
  category: "Vulnerability Analysis",
  description:
    "Vulnerability scanner dựa trên template. Cực kỳ nhanh, có khả năng mở rộng với cộng đồng đóng góp templates liên tục.",
  usage: "nuclei -u [target]",
  flags: [
    { flag: "-u", desc: "Target URL" },
    { flag: "-l", desc: "List of target URLs" },
    { flag: "-t", desc: "Templates to run (file or folder)" },
    { flag: "-tags", desc: "Execute templates by tags (e.g. cve,xss,sqli)" },
    { flag: "-severity", desc: "Filter by severity (critical,high,medium)" },
    { flag: "-as", desc: "Automatic web tech scan and specific templates" },
    { flag: "-o", desc: "Output file" },
  ],
  example: `# Basic single target scan
nuclei -u https://target.com

# Scan multiple targets
nuclei -l urls.txt

# Scan specific CVE templates
nuclei -u https://target.com -tags cve

# Scan for high and critical issues only
nuclei -u https://target.com -severity critical,high

# Automatic scan based on wappalyzer results
nuclei -u https://target.com -as`,
};
