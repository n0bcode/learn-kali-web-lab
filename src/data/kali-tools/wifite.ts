import { Tool } from "../../components/ToolCard";

export const wifiteTool: Tool = {
  "id": "wifite",
  "name": "wifite",
  "category": "Wireless Attacks",
  "difficulty": "Intermediate",
  "tags": [
    "wifi",
    "wps",
    "wpa",
    "sniffing"
  ],
  "description": "Công cụ tự động hóa việc tấn công mạng không dây (WiFi). Tự động chạy tất cả các cuộc tấn công (WEP, WPA, WPS) có thể.",
  "kali_url": "https://www.kali.org/tools/wifite/",
  "commands": [
    "-wps"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## wifite Usage Example\n\nAttack access points with over 50 dB of power (`-pow 50`) using the WPS attack (`-wps`):\n\n```\nroot@kali:~# wifite -pow 50 -wps\n\n  .;'                     `;,\n .;'  ,;'             `;,  `;,   WiFite v2 (r85)\n.;'  ,;'  ,;'     `;,  `;,  `;,\n::   ::   :   ( )   :   ::   ::  automated wireless auditor\n':.  ':.  ':. /_\\ ,:'  ,:'  ,:'\n ':.  ':.    /___\\    ,:'  ,:'   designed for Linux\n  ':.       /_____\\      ,:'\n           /       \\\n\n [+] targeting WPS-enabled networks\n\n [+] scanning for wireless devices...\n [+] enabling monitor mode on wlan0... done\n [+] initializing scan (mon0), updates at 5 sec intervals, CTRL+C when ready.\n```\n\n---\n\n# Packages and Binaries:\n\n### wifite\n\n**Python script to automate wireless auditing using aircrack-ng tools**  \nWifite is a tool to audit WEP or WPA encrypted wireless networks.\nIt uses aircrack-ng, pyrit, reaver, tshark tools to perform the audit.\n\nThis tool is customizable to be automated with only a few arguments\nand can be trusted to run without supervision.\n\n**Installed size:** `8.01 MB`  \n**How to install:** `sudo apt install wifite`\n\nDependencies:\n\n* aircrack-ng\n* ieee-data\n* net-tools\n* python3\n* python3-chardet\n* reaver\n* tshark\n\n##### wifite\n\nPython script to automate wireless auditing using aircrack-ng tools\n\n```\nroot@kali:~# wifite -h\n   .               .    \n .´  ·  .     .  ·  `.  wifite2 2.8.1\n :  :  :  (¯)  :  :  :  a wireless auditor by derv82\n `.  ·  ` /¯\\ ´  ·  .´  maintained by kimocoder\n   `     /¯¯¯\\     ´    https://github.com/kimocoder/wifite2\n\noptions:\n  -h, --help                    show this help message and exit\n\nSETTINGS:\n  -v, --verbose                 Shows more options (-h -v). Prints commands and outputs. (default: quiet)\n  -i [interface]                Wireless interface to use, e.g. wlan0mon (default: ask)\n  -c [channel]                  Wireless channel to scan e.g. 1,3-6 (default: all 2Ghz channels)\n  -inf, --infinite              Enable infinite attack mode. Modify scanning time with -p (default: off)\n  -mac, --random-mac            Randomize wireless card MAC address (default: off)\n  -p [scan_time]                Pillage: Attack all targets after scan_time (seconds)\n  --kill                        Kill processes that conflict with Airmon/Airodump (default: off)\n  -pow, --power [min_power]     Attacks any targets with at least min_power signal strength\n  --skip-crack                  Skip cracking captured handshakes/pmkid (default: off)\n  -first, --first [attack_max]  Attacks the first attack_max targets\n  -ic, --ignore-cracked         Hides previously-cracked targets. (default: off)\n  --clients-only                Only show targets that have associated clients (default: off)\n  --nodeauths                   Passive mode: Never deauthenticates clients (default: deauth targets)\n  --daemon                      Puts device back in managed mode after quitting (default: off)\n\nWEP:\n  --wep                         Show only WEP-encrypted networks\n  --require-fakeauth            Fails attacks if fake-auth fails (default: off)\n  --keep-ivs                    Retain .IVS files and reuse when cracking (default: off)\n\nWPA:\n  --wpa                         Show only WPA/WPA2-encrypted networks (may include WPS)\n  --wpa3                        Show only WPA3-encrypted networks (SAE/OWE)\n  --owe                         Show only OWE-encrypted networks (Enhanced Open)\n  --new-hs                      Captures new handshakes, ignores existing handshakes in hs (default: off)\n  --dict [file]                 File containing passwords for cracking (default: /usr/share/dict/wordlist-probable.txt)\n\nWPS:\n  --wps                         Show only WPS-enabled networks\n  --wps-only                    Only use WPS PIN & Pixie-Dust attacks (default: off)\n  --bully                       Use bully program for WPS PIN & Pixie-Dust attacks (default: reaver)\n  --reaver                      Use reaver program for WPS PIN & Pixie-Dust attacks (default: reaver)\n  --ignore-locks                Do not stop WPS PIN attack if AP becomes locked (default: stop)\n\nPMKID:\n  --pmkid                       Only use PMKID capture, avoids other WPS & WPA attacks (default: off)\n  --no-pmkid                    Don't use PMKID capture (default: off)\n  --pmkid-timeout [sec]         Time to wait for PMKID capture (default: 300 seconds)\n\nCOMMANDS:\n  --cracked                     Print previously-cracked access points\n  --ignored                     Print ignored access points\n  --check [file]                Check a .cap file (or all hs/*.cap files) for WPA handshakes\n  --crack                       Show commands to crack a captured handshake\n  --update-db                   Update the local MAC address prefix database from IEEE registries\n```\n\n---",
  "usage": "wifite [options]",
  "flags": [
    {
      "flag": "--kill",
      "desc": "Tự động kill các process gây rối"
    },
    {
      "flag": "-i",
      "desc": "Chỉ định interface"
    },
    {
      "flag": "--wpa",
      "desc": "Chỉ tấn công WPA networks"
    },
    {
      "flag": "--wps",
      "desc": "Chỉ tấn công WPS (Pixie Dust)"
    }
  ],
  "example": "# Chạy Wifite cơ bản (tự động mọi thứ)\nwifite --kill\n\n# Chỉ nhắm vào mạng WPA\nwifite --wpa --kill"
};
