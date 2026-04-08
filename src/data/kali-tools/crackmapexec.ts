import { Tool } from "../../components/ToolCard";

export const crackmapexecTool: Tool = {
  "id": "crackmapexec",
  "name": "crackmapexec",
  "category": "Password Attacks",
  "difficulty": "Intermediate",
  "tags": [
    "cracking",
    "brute-force",
    "hash"
  ],
  "description": "Post-exploitation tool dạng quân dao Thụy Sĩ giúp tự động hóa quá trình assessment trên mạng Active Directory.",
  "kali_url": "https://www.kali.org/tools/crackmapexec/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### crackmapexec\n\n**Swiss army knife for pentesting networks**  \nThis package is a swiss army knife for pentesting Windows/Active Directory\nenvironments.\n\nFrom enumerating logged on users and spidering SMB shares to executing psexec\nstyle attacks, auto-injecting Mimikatz/Shellcode/DLL’s into memory using\nPowershell, dumping the NTDS.dit and more.\n\nThe biggest improvements over the above tools are:\n\n* Pure Python script, no external tools required\n* Fully concurrent threading\n* Uses **ONLY** native WinAPI calls for discovering sessions, users, dumping\n  SAM hashes etc…\n* Opsec safe (no binaries are uploaded to dump clear-text credentials, inject\n  shellcode etc…)\n\nAdditionally, a database is used to store used/dumped credentals. It also\nautomatically correlates Admin credentials to hosts and vice-versa allowing you\nto easily keep track of credential sets and gain additional situational\nawareness in large environments.\n\n**Installed size:** `2.29 MB`  \n**How to install:** `sudo apt install crackmapexec`\n\nDependencies:\n\n* python3\n* python3-aardwolf\n* python3-aioconsole\n* python3-bs4\n* python3-dsinternals\n* python3-impacket\n* python3-lsassy\n* python3-masky\n* python3-msgpack\n* python3-neo4j\n* python3-paramiko\n* python3-pylnk3\n* python3-pypsrp\n* python3-pywerview\n* python3-requests\n* python3-termcolor\n* python3-terminaltables3\n* python3-unicrypto\n* python3-xmltodict\n\n##### cmedb\n\n```\nroot@kali:~# cmedb -h\n[-] Unable to find config file\n```\n\n---\n\n##### crackmapexec\n\n```\nroot@kali:~# crackmapexec -h\nusage: crackmapexec [-h] [-t THREADS] [--timeout TIMEOUT] [--jitter INTERVAL]\n                    [--darrell] [--verbose]\n                    {mssql,winrm,rdp,ldap,smb,ssh,ftp} ...\n\n      ______ .______           ___        ______  __  ___ .___  ___.      ___      .______    _______ ___   ___  _______   ______\n     /      ||   _  \\         /   \\      /      ||  |/  / |   \\/   |     /   \\     |   _  \\  |   ____|\\  \\ /  / |   ____| /      |\n    |  ,----'|  |_)  |       /  ^  \\    |  ,----'|  '  /  |  \\  /  |    /  ^  \\    |  |_)  | |  |__    \\  V  /  |  |__   |  ,----'\n    |  |     |      /       /  /_\\  \\   |  |     |    <   |  |\\/|  |   /  /_\\  \\   |   ___/  |   __|    >   <   |   __|  |  |\n    |  `----.|  |\\  \\----. /  _____  \\  |  `----.|  .  \\  |  |  |  |  /  _____  \\  |  |      |  |____  /  .  \\  |  |____ |  `----.\n     \\______|| _| `._____|/__/     \\__\\  \\______||__|\\__\\ |__|  |__| /__/     \\__\\ | _|      |_______|/__/ \\__\\ |_______| \\______|\n\n                                                A swiss army knife for pentesting networks\n                                    Forged by @byt3bl33d3r and @mpgn_x64 using the powah of dank memes\n\n                                           Exclusive release for Porchetta Industries users\n                                                       https://porchetta.industries/\n\n                                                   Version : 5.4.0\n                                                   Codename: Indestructible G0thm0g\n\noptions:\n  -h, --help            show this help message and exit\n  -t THREADS            set how many concurrent threads to use (default: 100)\n  --timeout TIMEOUT     max timeout in seconds of each thread (default: None)\n  --jitter INTERVAL     sets a random delay between each connection (default: None)\n  --darrell             give Darrell a hand\n  --verbose             enable verbose output\n\nprotocols:\n  available protocols\n\n  {mssql,winrm,rdp,ldap,smb,ssh,ftp}\n    mssql               own stuff using MSSQL\n    winrm               own stuff using WINRM\n    rdp                 own stuff using RDP\n    ldap                own stuff using LDAP\n    smb                 own stuff using SMB\n    ssh                 own stuff using SSH\n    ftp                 own stuff using FTP\n```\n\n---",
  "usage": "cme [protocol] [target] [options]",
  "flags": [
    {
      "flag": "smb",
      "desc": "Use SMB protocol"
    },
    {
      "flag": "winrm",
      "desc": "Use WinRM protocol"
    },
    {
      "flag": "ssh",
      "desc": "Use SSH protocol"
    },
    {
      "flag": "-u",
      "desc": "Username"
    },
    {
      "flag": "-p",
      "desc": "Password or Hash"
    },
    {
      "flag": "-H",
      "desc": "Pass the Hash (NTLM)"
    },
    {
      "flag": "--local-auth",
      "desc": "Authenticate locally (not AD)"
    },
    {
      "flag": "-x",
      "desc": "Execute command"
    },
    {
      "flag": "--shares",
      "desc": "Enumerate shares"
    },
    {
      "flag": "--sessions",
      "desc": "Enumerate sessions"
    },
    {
      "flag": "--sam",
      "desc": "Dump SAM hashes"
    }
  ],
  "example": "# Check credentials across a subnet\ncme smb 192.168.1.0/24 -u admin -p Password123\n\n# Pass the Hash and execute command\ncme smb 192.168.1.10 -u Administrator -H 31d6cfe0d16ae931b73c59d7e0c089c0 -x \"whoami\"\n\n# Check if user has local admin rights\ncme smb 192.168.1.0/24 -u testuser -p password\n# (Pwn3d! output means user has admin rights)\n\n# Dump SAM database (requires admin)\ncme smb 192.168.1.10 -u Administrator -p Password123 --sam"
};
