import { Tool } from "../../components/ToolCard";

export const legionTool: Tool = {
  "id": "legion",
  "name": "legion",
  "category": "Vulnerability Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "vuln-scan",
    "assessment"
  ],
  "description": "Semi-automated network penetration testing tool This package contains an open source, easy-to-use, super-extensible and\nsemi-automated network penetration testing tool that aids in discovery,\nreconnaissance and exploitation of information systems.",
  "kali_url": "https://www.kali.org/tools/legion/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### legion\n\n**Semi-automated network penetration testing tool**  \nThis package contains an open source, easy-to-use, super-extensible and\nsemi-automated network penetration testing tool that aids in discovery,\nreconnaissance and exploitation of information systems.\n\nLegion is a fork of SECFORCE’s Sparta.\n\n**Installed size:** `3.55 MB`  \n**How to install:** `sudo apt install legion`\n\nDependencies:\n\n* dirbuster\n* dnsmap\n* enum4linux\n* eyewitness | cutycapt\n* finger\n* hping3\n* hydra\n* imagemagick\n* impacket-scripts\n* ldap-utils\n* mariadb-client-core\n* medusa\n* metasploit-framework\n* nbtscan\n* netcat-traditional\n* nfs-common\n* nikto\n* nmap\n* perl\n* polenum\n* postgresql-client\n* python3\n* python3-colorama\n* python3-pandas\n* python3-pyexploitdb\n* python3-pyfiglet\n* python3-pyqt6\n* python3-pyshodan\n* python3-qasync\n* python3-requests\n* python3-rich\n* python3-serial-asyncio\n* python3-service-identity\n* python3-six\n* python3-sqlalchemy\n* python3-termcolor\n* python3-urllib3\n* rdesktop\n* rpcbind\n* rsh-redone-client | rsh-client\n* ruby\n* smbclient\n* smtp-user-enum\n* snmp\n* sparta-scripts\n* sqlmap\n* sslscan\n* sslyze\n* telnet\n* theharvester\n* unicornscan\n* urlscan\n* vncviewer\n* wafw00f\n* wapiti\n* whatweb\n* wordlists\n* wpscan\n* x11-apps\n* xserver-xephyr\n* xsltproc\n* xvfb\n\n##### legion\n\n```\nroot@kali:~# legion -h\nusage: legion.py [-h] [--mcp-server] [--headless] [--input-file INPUT_FILE]\n                 [--discovery] [--staged-scan] [--output-file OUTPUT_FILE]\n                 [--run-actions]\n\nStart Legion\n\noptions:\n  -h, --help            show this help message and exit\n  --mcp-server          Start MCP server for AI integration\n  --headless            Run Legion in headless (CLI) mode\n  --input-file INPUT_FILE\n                        Text file with targets (hostnames, subnets, IPs, etc.)\n  --discovery           Enable host discovery (default: enabled)\n  --staged-scan         Enable staged scan\n  --output-file OUTPUT_FILE\n                        Output file (.legion or .json)\n  --run-actions         Run scripted actions/automated attacks after\n                        scan/import\n```\n\n---"
};
