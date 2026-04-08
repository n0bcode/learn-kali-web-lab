import { Tool } from "../../components/ToolCard";

export const netcatTool: Tool = {
  "id": "netcat",
  "name": "netcat",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "TCP/IP swiss army knife A simple Unix utility which reads and writes data across network\nconnections using TCP or UDP protocol. It is designed to be a reliable\n“back-end” tool that can be used directly or easily driven by other\nprograms and scripts. At the same time it is a feature-rich network\ndebugging and exploration tool, since it can create almost any kind\nof connection you would need and has several interesting built-in\ncapabilities.",
  "kali_url": "https://www.kali.org/tools/netcat/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### netcat-traditional\n\n**TCP/IP swiss army knife**  \nA simple Unix utility which reads and writes data across network\nconnections using TCP or UDP protocol. It is designed to be a reliable\n“back-end” tool that can be used directly or easily driven by other\nprograms and scripts. At the same time it is a feature-rich network\ndebugging and exploration tool, since it can create almost any kind\nof connection you would need and has several interesting built-in\ncapabilities.\n\nThis is the “classic” netcat, written by *Hobbit*. It lacks many\nfeatures found in netcat-openbsd.\n\n**Installed size:** `139 KB`  \n**How to install:** `sudo apt install netcat-traditional`\n\nDependencies:\n\n* libc6\n\n##### nc.traditional\n\nTCP/IP swiss army knife\n\n```\nroot@kali:~# nc.traditional -h\n[v1.10-50.1]\nconnect to somewhere:\tnc [-options] hostname port[s] [ports] ... \nlisten for inbound:\tnc -l -p port [-options] [hostname] [port]\noptions:\n\t-c shell commands\tas `-e'; use /bin/sh to exec [dangerous!!]\n\t-e filename\t\tprogram to exec after connect [dangerous!!]\n\t-b\t\t\tallow broadcasts\n\t-g gateway\t\tsource-routing hop point[s], up to 8\n\t-G num\t\t\tsource-routing pointer: 4, 8, 12, ...\n\t-h\t\t\tthis cruft\n\t-i secs\t\t\tdelay interval for lines sent, ports scanned\n        -k                      set keepalive option on socket\n\t-l\t\t\tlisten mode, for inbound connects\n\t-n\t\t\tnumeric-only IP addresses, no DNS\n\t-o file\t\t\thex dump of traffic\n\t-p port\t\t\tlocal port number\n\t-r\t\t\trandomize local and remote ports\n\t-q secs\t\t\tquit after EOF on stdin and delay of secs\n\t-s addr\t\t\tlocal source address\n\t-T tos\t\t\tset Type Of Service\n\t-t\t\t\tanswer TELNET negotiation\n\t-u\t\t\tUDP mode\n\t-v\t\t\tverbose [use twice to be more verbose]\n\t-w secs\t\t\ttimeout for connects and final net reads\n\t-C\t\t\tSend CRLF as line-ending\n\t-z\t\t\tzero-I/O mode [used for scanning]\nport numbers can be individual or ranges: lo-hi [inclusive];\nhyphens in port names must be backslash escaped (e.g. 'ftp\\-data').\n```\n\n---"
};
