import { Tool } from "../../components/ToolCard";

export const netdiscoverTool: Tool = {
  "id": "netdiscover",
  "name": "netdiscover",
  "category": "Information Gathering",
  "difficulty": "Intermediate",
  "tags": [
    "recon",
    "scanning",
    "osint"
  ],
  "description": "Active/passive network address scanner using ARP requests Netdiscover is an active/passive address reconnaissance tool, mainly\ndeveloped for those wireless networks without dhcp server, when you\nare wardriving. It can be also used on hub/switched networks.",
  "kali_url": "https://www.kali.org/tools/netdiscover/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### netdiscover\n\n**Active/passive network address scanner using ARP requests**  \nNetdiscover is an active/passive address reconnaissance tool, mainly\ndeveloped for those wireless networks without dhcp server, when you\nare wardriving. It can be also used on hub/switched networks.\n\nBuilt on top of libnet and libpcap, it can passively detect online\nhosts, or search for them, by actively sending ARP requests.\n\nNetdiscover can also be used to inspect your network ARP traffic,\nor find network addresses using auto scan mode, which will scan for\ncommon local networks.\n\nNetdiscover uses the OUI table to show the vendor of the each MAC\naddress discovered and is very useful for security checks or in\npentests.\n\n**Installed size:** `3.08 MB`  \n**How to install:** `sudo apt install netdiscover`\n\nDependencies:\n\n* libc6\n* libpcap0.8t64\n\n##### netdiscover\n\nActive/passive ARP reconnaissance tool\n\n```\nroot@kali:~# netdiscover --help\n\nNetdiscover 0.21 [Active/passive ARP reconnaissance tool]\nWritten by: Jaime Penalba <[email protected]>\n\nUsage: netdiscover [-i device] [-r range | -l file | -p] [-m file] [-F filter] [-s time] [-c count] [-n node] [-dfPLNS]\n  -i device: your network device\n  -r range: scan a given range instead of auto scan. 192.168.6.0/24,/16,/8\n  -l file: scan the list of ranges contained into the given file\n  -p passive mode: do not send anything, only sniff\n  -m file: scan a list of known MACs and host names\n  -F filter: customize pcap filter expression (default: \"arp\")\n  -s time: time to sleep between each ARP request (milliseconds)\n  -c count: number of times to send each ARP request (for nets with packet loss)\n  -n node: last source IP octet used for scanning (from 2 to 253)\n  -d ignore home config files for autoscan and fast mode\n  -R assume user is root or has the required capabilities without running any checks\n  -f enable fastmode scan, saves a lot of time, recommended for auto\n  -P print results in a format suitable for parsing by another program and stop after active scan\n  -L similar to -P but continue listening after the active scan is completed\n  -N Do not print header. Only valid when -P or -L is enabled.\n  -S enable sleep time suppression between each request (hardcore mode)\n\nIf -r, -l or -p are not enabled, netdiscover will scan for common LAN addresses.\n```\n\n---"
};
