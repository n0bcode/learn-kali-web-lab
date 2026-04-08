import { Tool } from "../../components/ToolCard";

export const dmitryTool: Tool = {
  "id": "dmitry",
  "name": "dmitry",
  "category": "Information Gathering",
  "difficulty": "Intermediate",
  "tags": [
    "recon",
    "scanning",
    "osint"
  ],
  "description": "Deepmagic Information Gathering Tool DMitry is a UNIX/(GNU)Linux command line application written in C.\nDMitry can find possible subdomains, email addresses, uptime information,\nperform tcp port scan, whois lookups, and more.",
  "kali_url": "https://www.kali.org/tools/dmitry/",
  "commands": [
    "w",
    "i",
    "n",
    "s",
    "e"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## Video\n\n## dmitry Usage Example\n\nRun a domain whois lookup (`w`), an IP whois lookup (`i`), retrieve Netcraft info (`n`), search for subdomains (`s`), search for email addresses (`e`), do a TCP port scan (`p`), and save the output to example.txt (`o`) for the domain `example.com`:\n\n```\nroot@kali:~# dmitry -winsepo example.txt example.com\nDeepmagic Information Gathering Tool\n\"There be some deep magic going on\"\n\nWriting output to 'example.txt'\n\nHostIP:93.184.216.119\nHostName:example.com\n\nGathered Inet-whois information for 93.184.216.119\n---------------------------------\n```\n\n---\n\n# Packages and Binaries:\n\n### dmitry\n\n**Deepmagic Information Gathering Tool**  \nDMitry is a UNIX/(GNU)Linux command line application written in C.\nDMitry can find possible subdomains, email addresses, uptime information,\nperform tcp port scan, whois lookups, and more.\n\n**Installed size:** `50 KB`  \n**How to install:** `sudo apt install dmitry`\n\nDependencies:\n\n* libc6\n\n##### dmitry\n\nDeepmagic Information Gathering Tool\n\n```\nroot@kali:~# dmitry -h\nDeepmagic Information Gathering Tool\n\"There be some deep magic going on\"\n\nUsage: dmitry [-winsepfb] [-t 0-9] [-o %host.txt] host\n  -o\t Save output to %host.txt or to file specified by -o file\n  -i\t Perform a whois lookup on the IP address of a host\n  -w\t Perform a whois lookup on the domain name of a host\n  -n\t Retrieve Netcraft.com information on a host\n  -s\t Perform a search for possible subdomains\n  -e\t Perform a search for possible email addresses\n  -p\t Perform a TCP port scan on a host\n* -f\t Perform a TCP port scan on a host showing output reporting filtered ports\n* -b\t Read in the banner received from the scanned port\n* -t 0-9 Set the TTL in seconds when scanning a TCP port ( Default 2 )\n*Requires the -p flagged to be passed\n```\n\n---"
};
