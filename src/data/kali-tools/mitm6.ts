import { Tool } from "../../components/ToolCard";

export const mitm6Tool: Tool = {
  "id": "mitm6",
  "name": "mitm6",
  "category": "Sniffing & Spoofing",
  "difficulty": "Intermediate",
  "tags": [
    "network",
    "sniffing",
    "pcap",
    "mitm"
  ],
  "description": "Pwning IPv4 via IPv6 mitm6 is a pentesting tool that exploits the default configuration of Windows\nto take over the default DNS server. It does this by replying to DHCPv6\nmessages, providing victims with a link-local IPv6 address and setting the\nattackers host as default DNS server.",
  "kali_url": "https://www.kali.org/tools/mitm6/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### mitm6\n\n**Pwning IPv4 via IPv6**  \nmitm6 is a pentesting tool that exploits the default configuration of Windows\nto take over the default DNS server. It does this by replying to DHCPv6\nmessages, providing victims with a link-local IPv6 address and setting the\nattackers host as default DNS server.\n\n**Installed size:** `40 KB`  \n**How to install:** `sudo apt install mitm6`\n\nDependencies:\n\n* python3\n* python3-netifaces\n* python3-scapy\n* python3-twisted\n\n##### mitm6\n\n```\nroot@kali:~# mitm6 -h\nusage: mitm6 [-h] [-i INTERFACE] [-l LOCALDOMAIN] [-4 ADDRESS] [-6 ADDRESS]\n             [-m ADDRESS] [-a] [-r TARGET] [-v] [--debug] [-d DOMAIN]\n             [-b DOMAIN] [-hw DOMAIN] [-hb DOMAIN] [--ignore-nofqdn]\n\nmitm6 - pwning IPv4 via IPv6\nFor help or reporting issues, visit https://github.com/dirkjanm/mitm6\n\noptions:\n  -h, --help            show this help message and exit\n  -i, --interface INTERFACE\n                        Interface to use (default: autodetect)\n  -l, --localdomain LOCALDOMAIN\n                        Domain name to use as DNS search domain (default: use\n                        first DNS domain)\n  -4, --ipv4 ADDRESS    IPv4 address to send packets from (default:\n                        autodetect)\n  -6, --ipv6 ADDRESS    IPv6 link-local address to send packets from (default:\n                        autodetect)\n  -m, --mac ADDRESS     Custom mac address - probably breaks stuff (default:\n                        mac of selected interface)\n  -a, --no-ra           Do not advertise ourselves (useful for networks which\n                        detect rogue Router Advertisements)\n  -r, --relay TARGET    Authentication relay target, will be used as fake DNS\n                        server hostname to trigger Kerberos auth\n  -v, --verbose         Show verbose information\n  --debug               Show debug information\n\nFiltering options:\n  -d, --domain DOMAIN   Domain name to filter DNS queries on (Allowlist\n                        principle, multiple can be specified.)\n  -b, --blocklist, --blacklist DOMAIN\n                        Domain name to filter DNS queries on (Blocklist\n                        principle, multiple can be specified.)\n  -hw, -ha, --host-allowlist, --host-whitelist DOMAIN\n                        Hostname (FQDN) to filter DHCPv6 queries on (Allowlist\n                        principle, multiple can be specified.)\n  -hb, --host-blocklist, --host-blacklist DOMAIN\n                        Hostname (FQDN) to filter DHCPv6 queries on (Blocklist\n                        principle, multiple can be specified.)\n  --ignore-nofqdn       Ignore DHCPv6 queries that do not contain the Fully\n                        Qualified Domain Name (FQDN) option.\n```\n\n---"
};
