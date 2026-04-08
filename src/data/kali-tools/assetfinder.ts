import { Tool } from "../../components/ToolCard";

export const assetfinderTool: Tool = {
  "id": "assetfinder",
  "name": "assetfinder",
  "category": "Information Gathering",
  "difficulty": "Intermediate",
  "tags": [
    "recon",
    "scanning",
    "osint"
  ],
  "description": "Find domains and subdomains related to a given domain assetfinder is a command-line tool designed to find domains and\nsubdomains associated with a specific domain.",
  "kali_url": "https://www.kali.org/tools/assetfinder/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### assetfinder\n\n**Find domains and subdomains related to a given domain**  \nassetfinder is a command-line tool designed to find domains and\nsubdomains associated with a specific domain.\n\nThe main objective of the tool is to help security researchers and IT\nprofessionals discover and understand how the domains and sub-domains\nof a given organization are distributed, trying to find possible\nsecurity flaws and vulnerabilities.\n\nassetfinder uses multiple data sources to perform its research, including:\n\n* crt.sh\n* certspotter\n* hackertarget\n* threatcrowd\n* Wayback Machine\n* dns.bufferover.run\n* Facebook Graph API\n* Virustotal\n* findsubdomains\n  This expands coverage and increases the accuracy of results.\n\n**Installed size:** `5.70 MB`  \n**How to install:** `sudo apt install assetfinder`\n\nDependencies:\n\n* libc6\n\n##### assetfinder\n\n```\nroot@kali:~# assetfinder -h\nUsage of assetfinder:\n  -subs-only\n    \tOnly include subdomains of search domain\n```\n\n---"
};
