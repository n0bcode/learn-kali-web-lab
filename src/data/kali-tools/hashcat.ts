import type { KaliTool } from "../vulnerabilities";

export const hashcatTool: KaliTool = {
  name: "Hashcat",
  category: "Password Attacks",
  description:
    "GPU-based password cracker cực nhanh. Hỗ trợ hơn 300 hash types và nhiều attack modes.",
  usage: "hashcat -m [hash-type] -a [attack-mode] [hash] [wordlist]",
  flags: [
    { flag: "-m", desc: "Hash type (0=MD5, 1000=NTLM, 1800=sha512crypt)" },
    { flag: "-a", desc: "Attack mode (0=dict, 1=combo, 3=brute, 6=hybrid)" },
    { flag: "-r", desc: "Rules file" },
    { flag: "-o", desc: "Output file" },
    { flag: "--force", desc: "Ignore warnings" },
    { flag: "-w", desc: "Workload profile (1-4)" },
  ],
  example: `# Dictionary attack on MD5
hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt

# Brute-force attack
hashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a

# Rule-based attack
hashcat -m 0 -a 0 hash.txt rockyou.txt -r rules/best64.rule`,
};
