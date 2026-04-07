import type { KaliTool } from "../vulnerabilities";

export const theHarvesterTool: KaliTool = {
  name: "theHarvester",
  category: "Information Gathering",
  description:
    "Thu thập emails, subdomains, hosts, employee names, open ports, banners từ các nguồn public.",
  usage: "theHarvester -d [domain] -b [source]",
  flags: [
    { flag: "-d", desc: "Domain to search" },
    { flag: "-b", desc: "Data source (google, bing, linkedin, etc.)" },
    { flag: "-l", desc: "Limit results" },
    { flag: "-f", desc: "Output file (HTML, XML)" },
  ],
  example: `# Search all sources
theHarvester -d target.com -b all

# Search specific source
theHarvester -d target.com -b google -l 500`,
};
