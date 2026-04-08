import { Tool } from "../../components/ToolCard";

export const rainbowcrackTool: Tool = {
  "id": "rainbowcrack",
  "name": "rainbowcrack",
  "category": "Password Attacks",
  "difficulty": "Intermediate",
  "tags": [
    "cracking",
    "brute-force",
    "hash"
  ],
  "description": "Rainbow table password cracker RainbowCrack is a general propose implementation of\nPhilippe Oechslin’s faster time-memory trade-off technique.\nIt crack hashes with rainbow tables.",
  "kali_url": "https://www.kali.org/tools/rainbowcrack/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### rainbowcrack\n\n**Rainbow table password cracker**  \nRainbowCrack is a general propose implementation of\nPhilippe Oechslin’s faster time-memory trade-off technique.\nIt crack hashes with rainbow tables.\n\nRainbowCrack uses time-memory tradeoff algorithm to crack\nhashes. It differs from the hash crackers that use brute\nforce algorithm.\n\n**Installed size:** `497 KB`  \n**How to install:** `sudo apt install rainbowcrack`\n\nDependencies:\n\n* libc6\n* libgcc-s1\n* libstdc++6\n\n##### rcrack\n\n```\nroot@kali:~# rcrack -h\nRainbowCrack 1.8\nCopyright 2020 RainbowCrack Project. All rights reserved.\nhttp://project-rainbowcrack.com/\n\nusage: ./rcrack path [path] [...] -h hash\n       ./rcrack path [path] [...] -l hash_list_file\n       ./rcrack path [path] [...] -lm pwdump_file\n       ./rcrack path [path] [...] -ntlm pwdump_file\npath:              directory where rainbow tables (*.rt, *.rtc) are stored\n-h hash:           load single hash\n-l hash_list_file: load hashes from a file, each hash in a line\n-lm pwdump_file:   load lm hashes from pwdump file\n-ntlm pwdump_file: load ntlm hashes from pwdump file\n\nimplemented hash algorithms:\n    lm HashLen=8 PlaintextLen=0-7\n    ntlm HashLen=16 PlaintextLen=0-15\n    md5 HashLen=16 PlaintextLen=0-15\n    sha1 HashLen=20 PlaintextLen=0-20\n    sha256 HashLen=32 PlaintextLen=0-20\n\nexamples:\n    ./rcrack . -h 5d41402abc4b2a76b9719d911017c592\n    ./rcrack . -l hash.txt\n```\n\n---\n\n##### rt2rtc\n\n```\nroot@kali:~# rt2rtc -h\nno rainbow table found\n```\n\n---\n\n##### rtc2rt\n\n```\nroot@kali:~# rtc2rt -h\nno rainbow table found\n```\n\n---\n\n##### rtgen\n\n```\nroot@kali:~# rtgen -h\nRainbowCrack 1.8\nCopyright 2020 RainbowCrack Project. All rights reserved.\nhttp://project-rainbowcrack.com/\n\nusage: rtgen hash_algorithm charset plaintext_len_min plaintext_len_max table_index chain_len chain_num part_index\n       rtgen hash_algorithm charset plaintext_len_min plaintext_len_max table_index -bench\n\nhash algorithms implemented:\n    lm HashLen=8 PlaintextLen=0-7\n    ntlm HashLen=16 PlaintextLen=0-15\n    md5 HashLen=16 PlaintextLen=0-15\n    sha1 HashLen=20 PlaintextLen=0-20\n    sha256 HashLen=32 PlaintextLen=0-20\n\nexamples:\n    rtgen md5 loweralpha 1 7 0 1000 1000 0\n    rtgen md5 loweralpha 1 7 0 -bench\n```\n\n---\n\n##### rtmerge\n\n---\n\n##### rtsort\n\n---"
};
