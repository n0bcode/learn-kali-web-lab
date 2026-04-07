import type { KaliTool } from "../vulnerabilities";

export const ffufTool: KaliTool = {
  name: "ffuf",
  category: "Information Gathering",
  description:
    "Fast web fuzzer viết bằng Go. Dùng để brute-force directories, files, parameters và vhosts cực nhanh.",
  usage: "ffuf -w [wordlist] -u [url/FUZZ]",
  flags: [
    { flag: "-w", desc: "Wordlist path" },
    { flag: "-u", desc: "Target URL with FUZZ keyword" },
    { flag: "-X", desc: "HTTP method to use" },
    { flag: "-d", desc: "POST data" },
    { flag: "-H", desc: 'Header "Name: Value"' },
    { flag: "-mc", desc: "Match status codes (e.g. 200,204,301)" },
    { flag: "-fc", desc: "Filter status codes (e.g. 404,403)" },
    { flag: "-fs", desc: "Filter HTTP response size" },
    { flag: "-c", desc: "Colorize output" },
  ],
  example: `# Directory discovery
ffuf -w /usr/share/wordlists/dirb/common.txt -u http://target.com/FUZZ

# Subdomain discovery
ffuf -w subdomains.txt -u http://FUZZ.target.com -c

# Virtual host brute-forcing
ffuf -w vhosts.txt -u http://target.com -H "Host: FUZZ.target.com"

# Fuzzing POST JSON data
ffuf -w parameters.txt -u http://target.com/api -X POST -d '{"FUZZ": "test"}' -H "Content-Type: application/json"`,
};
