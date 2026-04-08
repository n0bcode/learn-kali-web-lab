import { Tool } from "../../components/ToolCard";

export const kerberoastTool: Tool = {
  "id": "kerberoast",
  "name": "kerberoast",
  "category": "Password Attacks",
  "difficulty": "Advanced",
  "tags": [
    "cracking",
    "brute-force",
    "hash"
  ],
  "description": "Tools for attacking MS Kerberos implementations This package contains a series of tools for attacking MS Kerberos\nimplementations:",
  "kali_url": "https://www.kali.org/tools/kerberoast/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### kerberoast\n\n**Tools for attacking MS Kerberos implementations**  \nThis package contains a series of tools for attacking MS Kerberos\nimplementations:\n\n* extract all accounts in use as SPN using built in MS tools\n* extract the acquired tickets from ram with Mimikatz\n* crack with tgsrepcrack\n* request Ticket(s)\n* etc\n\n**Installed size:** `81 KB`  \n**How to install:** `sudo apt install kerberoast`\n\nDependencies:\n\n* python3\n* python3-pyasn1\n* python3-scapy\n\n##### kerberoast\n\n```\nroot@kali:~# kerberoast -h\n\n> kerberoast ~ tools for attacking MS Kerberos implementations\n\n/usr/share/kerberoast\n|-- GetUserSPNs.ps1\n|-- GetUserSPNs.vbs\n|-- extracttgsrepfrompcap.py\n|-- kerberoast.py\n|-- kerberos.py\n|-- kirbi2john.py\n|-- krbroast-pcap2hashcat.py\n|-- pac.py\n`-- tgsrepcrack.py\n```\n\n---"
};
