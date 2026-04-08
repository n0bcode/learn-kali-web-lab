import { Tool } from "../../components/ToolCard";

export const ollydbgTool: Tool = {
  "id": "ollydbg",
  "name": "ollydbg",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "32-bit assembler level analysing debugger OllyDbg is a 32-bit assembler level analysing debugger for\nMicrosoft Windows. Emphasis on binary code analysis makes\nit particularly useful in cases where source is\nunavailable.",
  "kali_url": "https://www.kali.org/tools/ollydbg/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## Screenshots\n\n```\nwine /usr/share/ollydbg/OLLYDBG.EXE\n```\n\n[![ollydbg](images/ollydbg-01.png)](https://www.kali.org/tools/ollydbg/images/ollydbg-01.png)\n\n[![ollydbg](images/ollydbg-02-wget.png)](https://www.kali.org/tools/ollydbg/images/ollydbg-02-wget.png)\n\n---\n\n# Packages and Binaries:\n\n### ollydbg\n\n**32-bit assembler level analysing debugger**  \nOllyDbg is a 32-bit assembler level analysing debugger for\nMicrosoft Windows. Emphasis on binary code analysis makes\nit particularly useful in cases where source is\nunavailable.\n\n**Installed size:** `2.50 MB`  \n**How to install:** `sudo apt install ollydbg`\n\nDependencies:\n\n* kali-defaults\n* wine\n\n##### ollydbg\n\n```\nroot@kali:~# ollydbg -h\n┏━(Message from Kali developers)\n┃\n┃ You may need to install the wine32 package first:\n┃  # dpkg --add-architecture i386 && apt update && apt -y install wine32\n┃\n┗━\nApplication could not be started, or no application associated with the specified file.\nShellExecuteEx failed:\n```\n\n---"
};
