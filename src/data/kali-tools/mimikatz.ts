import { Tool } from "../../components/ToolCard";

export const mimikatzTool: Tool = {
  "id": "mimikatz",
  "name": "mimikatz",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "Công cụ hàng đầu để trích xuất plaintext passwords, hashes, PIN code và kerberos tickets từ bộ nhớ hệ thống Windows (LSASS).",
  "kali_url": "https://www.kali.org/tools/mimikatz/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### mimikatz\n\n**Uses admin rights on Windows to display passwords in plaintext**  \nMimikatz uses admin rights on Windows to display passwords of currently logged\nin users in plaintext.\n\n**Installed size:** `2.54 MB`  \n**How to install:** `sudo apt install mimikatz`\n\nDependencies:\n\n* kali-defaults\n\n##### mimikatz\n\n```\nroot@kali:~# mimikatz -h\n\n> mimikatz ~ Uses admin rights on Windows to display passwords in plaintext\n\n/usr/share/windows-resources/mimikatz\n|-- Win32\n|   |-- mimidrv.sys\n|   |-- mimikatz.exe\n|   |-- mimilib.dll\n|   |-- mimilove.exe\n|   `-- mimispool.dll\n|-- kiwi_passwords.yar\n|-- mimicom.idl\n`-- x64\n    |-- mimidrv.sys\n    |-- mimikatz.exe\n    |-- mimilib.dll\n    `-- mimispool.dll\n```\n\n---",
  "usage": "Chạy trực tiếp trên Windows hoặc qua Meterpreter",
  "flags": [
    {
      "flag": "privilege::debug",
      "desc": "Xin quyền debug system"
    },
    {
      "flag": "sekurlsa::logonpasswords",
      "desc": "Trích xuất password và hash từ bộ nhớ"
    },
    {
      "flag": "lsadump::sam",
      "desc": "Dump NTLM hash từ file SAM"
    },
    {
      "flag": "sekurlsa::pth",
      "desc": "Pass the Hash attack"
    }
  ],
  "example": "# Từ phiên Meterpreter (khi đã lấy được shell Windows)\nmeterpreter > load kiwi\nmeterpreter > creds_all\n\n# Hoặc chạy lệnh mimikatz trực tiếp\nmeterpreter > execute -f mimikatz.exe -i\nmimikatz # privilege::debug\nmimikatz # sekurlsa::logonpasswords"
};
