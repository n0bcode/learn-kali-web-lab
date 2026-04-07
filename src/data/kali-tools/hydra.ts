import type { KaliTool } from "../vulnerabilities";

export const hydraTool: KaliTool = {
  name: "Hydra",
  category: "Password Attacks",
  description:
    "Brute-force login cracker nhanh và flexible. Hỗ trợ nhiều protocols: HTTP, FTP, SSH, MySQL, SMB, etc.",
  usage: "hydra [options] [target] [service]",
  flags: [
    { flag: "-l/-L", desc: "Login name / Login name list" },
    { flag: "-p/-P", desc: "Password / Password list" },
    { flag: "-s", desc: "Port number" },
    { flag: "-f", desc: "Stop khi tìm được valid pair" },
    { flag: "-t", desc: "Số threads (default 16)" },
    { flag: "-V", desc: "Verbose mode" },
    { flag: "-o", desc: "Output file" },
  ],
  example: `# HTTP POST form brute-force
hydra -l admin -P /usr/share/wordlists/rockyou.txt \\
  target.com http-post-form \\
  "/login:user=^USER^&pass=^PASS^:Invalid credentials" -V

# SSH brute-force
hydra -L users.txt -P passwords.txt target.com ssh -t 4

# FTP brute-force
hydra -l admin -P rockyou.txt ftp://target.com`,
};
