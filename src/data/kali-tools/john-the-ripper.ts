import type { KaliTool } from "../vulnerabilities";

export const johnTheRipperTool: KaliTool = {
  name: "John the Ripper",
  category: "Password Attacks",
  description:
    "Password cracker mạnh mẽ, hỗ trợ nhiều hash formats. Có thể crack passwords từ hash files.",
  usage: "john [options] [password-files]",
  flags: [
    { flag: "--wordlist", desc: "Wordlist mode" },
    { flag: "--rules", desc: "Enable word mangling rules" },
    { flag: "--format", desc: "Chỉ định hash format" },
    { flag: "--show", desc: "Show cracked passwords" },
    { flag: "--incremental", desc: "Incremental (brute-force) mode" },
  ],
  example: `# Crack password hashes
john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt

# Specify format
john --format=raw-md5 --wordlist=rockyou.txt hashes.txt

# Show cracked passwords
john --show hashes.txt

# Crack /etc/shadow
unshadow /etc/passwd /etc/shadow > combined.txt
john --wordlist=rockyou.txt combined.txt`,
};
