import { Tool } from "../../components/ToolCard";

export const armitageTool: Tool = {
  "id": "armitage",
  "name": "armitage",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "Giao diện đồ họa (GUI) cho Metasploit Framework. Hỗ trợ làm việc nhóm, quản lý mục tiêu trực quan và sử dụng các tính năng tự động hóa khai thác (Hail Mary).",
  "kali_url": "https://www.kali.org/tools/armitage/",
  "commands": [
    "192.168.1.202",
    "s3cr3t"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## Screenshots\n\n[![armitage](images/armitage.png)](https://www.kali.org/tools/armitage/images/armitage.png)\n\n## armitage Usage Example\n\n```\nroot@kali:~# armitage\n[*] Starting msfrpcd for you.\n```\n\n## teamserver Usage Example\n\nStart teamserver on the external IP (`192.168.1.202`) and set the server password (`s3cr3t`):\n\n```\nroot@kali:~# teamserver 192.168.1.202 s3cr3t\n[*] Generating X509 certificate and keystore (for SSL)\n[*] Starting RPC daemon\n[*] MSGRPC starting on 127.0.0.1:55554 (NO SSL):Msg...\n[*] MSGRPC backgrounding at 2014-05-14 15:05:46 -0400...\n[*] sleeping for 20s (to let msfrpcd initialize)\n[*] Starting Armitage team server\n[-] Java 1.6 is not supported with this tool. Please upgrade to Java 1.7\n[*] Use the following connection details to connect your clients:\n    Host: 192.168.1.202\n    Port: 55553\n    User: msf\n    Pass: s3cr3t\n\n[*] Fingerprint (check for this string when you connect):\n    a3b60bef430037a6b628d9011924341b8c09081\n[+] multi-player metasploit... ready to go\n```\n\n---\n\n# Packages and Binaries:\n\n### armitage\n\n**Cyber attack management for Metasploit**  \nArmitage is a scriptable red team collaboration tool for Metasploit that\nvisualizes targets, recommends exploits, and exposes the advanced post-\nexploitation features in the framework.\n\n**Installed size:** `10.95 MB`  \n**How to install:** `sudo apt install armitage`\n\nDependencies:\n\n* metasploit-framework\n* openjdk-11-jre\n\n##### armitage\n\n---\n\n##### teamserver\n\n```\nroot@kali:~# teamserver -h\n[*] You must provide: <external IP address> <team password>\n    <external IP address> must be reachable by Armitage\n          clients on port 55553\n    <team password> is a shared password your team uses to\n          authenticate to the Armitage team server\n```\n\n---",
  "usage": "armitage",
  "flags": [
    {
      "flag": "Nmap Scan",
      "desc": "Quét tự động qua MSF"
    },
    {
      "flag": "Find Attacks",
      "desc": "Đề xuất các module khai thác phù hợp"
    },
    {
      "flag": "Hail Mary",
      "desc": "Auto-exploit (ném hết các exploit vào mục tiêu)"
    }
  ],
  "example": "# Khởi động PostgreSQL trước\nsystemctl start postgresql\n\n# Khởi chạy Armitage\narmitage\n\n# Trên giao diện:\n1. Hosts -> Nmap Scan -> Intense Scan\n2. Attacks -> Find Attacks\n3. Chuột phải vào mục tiêu -> Attack -> Chọn exploit"
};
