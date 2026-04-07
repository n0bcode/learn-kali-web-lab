import type { KaliTool } from "../vulnerabilities";

export const dirsearchTool: KaliTool = {
  name: "dirsearch",
  category: "Information Gathering",
  description:
    "Command-line tool viết bằng Python để brute-force directories và files trong web servers cực nhanh và hỗ trợ nhiều filter.",
  usage: "dirsearch -u [url] -e [extensions]",
  flags: [
    { flag: "-u", desc: "Target URL" },
    { flag: "-e", desc: "Extensions separated by commas (php,html,js)" },
    { flag: "-w", desc: "Custom wordlist path" },
    { flag: "-t", desc: "Number of threads (default: 50)" },
    { flag: "-x", desc: "Exclude status codes (e.g. 403,404,500)" },
    { flag: "--random-agent", desc: "Use random User-Agent" },
    { flag: "-r", desc: "Recursive brute force" },
    { flag: "--format", desc: "Report format (simple, json, xml, csv)" },
  ],
  example: `# Basic search with common extensions
dirsearch -u http://target.com -e php,html,txt

# Use custom wordlist and exclude status code 403
dirsearch -u http://target.com -w common.txt -x 403,500

# Recursive search with JSON output
dirsearch -u http://target.com -r --format=json -o result.json`,
};
