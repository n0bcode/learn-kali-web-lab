import { Tool } from "../../components/ToolCard";

export const crunchTool: Tool = {
  "id": "crunch",
  "name": "crunch",
  "category": "Password Attacks",
  "difficulty": "Intermediate",
  "tags": [
    "cracking",
    "brute-force",
    "hash"
  ],
  "description": "Trình tạo wordlist (từ điển) dựa trên các tiêu chí (độ dài, ký tự cụ thể, mẫu). Rất hữu ích khi kết hợp với Hydra, Hashcat hoặc John.",
  "kali_url": "https://www.kali.org/tools/crunch/",
  "commands": [
    "0123456789abcdef"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## crunch Usage Example\n\nGenerate a dictionary file containing words with a minimum and maximum length of 6 (`6 6`) using the given characters (`0123456789abcdef`), saving the output to a file (`-o 6chars.txt`):\n\n```\nroot@kali:~# crunch 6 6 0123456789abcdef -o 6chars.txt\nCrunch will now generate the following amount of data: 117440512 bytes\n112 MB\n0 GB\n0 TB\n0 PB\nCrunch will now generate the following number of lines: 16777216\n```\n\n---\n\n# Packages and Binaries:\n\n### crunch\n\n**Tool for creating wordlist**  \nCrunch is a wordlist generator where you can specify a standard\ncharacter set or any set of characters to be used in generating\nthe wordlists. The wordlists are created through combination and\npermutation of a set of characters. You can determine the amount\nof characters and list size.\n\nThis program supports numbers and symbols, upper and lower case\ncharacters separately and Unicode.\n\n**Installed size:** `84 KB`  \n**How to install:** `sudo apt install crunch`\n\nDependencies:\n\n* libc6\n\n##### crunch\n\nGenerate wordlists from a character set\n\n```\nroot@kali:~# crunch -h\ncrunch version 3.6\n\nCrunch can create a wordlist based on criteria you specify.  The output from crunch can be sent to the screen, file, or to another program.\n\nUsage: crunch <min> <max> [options]\nwhere min and max are numbers\n\nPlease refer to the man page for instructions and examples on how to use crunch.\n```\n\n---",
  "usage": "crunch <min-len> <max-len> [charset] [options]",
  "flags": [
    {
      "flag": "-t",
      "desc": "Chỉ định pattern (@ cho chữ thường, , cho viết hoa, % số, ^ ký tự đặc biệt)"
    },
    {
      "flag": "-o",
      "desc": "Ghi ra file"
    },
    {
      "flag": "-z",
      "desc": "Nén file output (gzip, bzip2)"
    }
  ],
  "example": "# Tạo từ điển từ 4 đến 8 ký tự, chỉ dùng số\ncrunch 4 8 0123456789 -o numbers.txt\n\n# Tạo từ điển với pattern \"admin202X\" (X là số)\ncrunch 9 9 -t admin202% -o years.txt"
};
