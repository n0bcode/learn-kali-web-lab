import { KaliTool } from "../vulnerabilities";

export const gobusterTool: KaliTool = {
  name: "Gobuster",
  category: "Information Gathering",
  description:
    "Tool brute-force để tìm URIs (directories, files), DNS subdomains, Virtual Host names, và Amazon S3 buckets.",
  usage: "gobuster [mode] -u [url] -w [wordlist]",
  flags: [
    { flag: "dir", desc: "Directory/file brute-force mode" },
    { flag: "dns", desc: "DNS subdomain brute-force mode" },
    { flag: "vhost", desc: "Virtual host brute-force mode" },
    { flag: "-u", desc: "Target URL" },
    { flag: "-w", desc: "Path to wordlist" },
    { flag: "-x", desc: "File extension(s) to search for" },
    { flag: "-t", desc: "Number of concurrent threads" },
    { flag: "-s", desc: "Positive status codes" },
    { flag: "-k", desc: "Skip TLS certificate verification" },
  ],
  example: `# Directory brute-force\ngobuster dir -u http://target.com -w /usr/share/wordlists/dirb/common.txt\n\n# Với file extensions\ngobuster dir -u http://target.com -w /usr/share/wordlists/dirb/common.txt -x php,html,txt\n\n# DNS subdomain enumeration\ngobuster dns -d target.com -w /usr/share/wordlists/subdomains.txt`,
};
