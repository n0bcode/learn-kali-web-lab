import type { KaliTool } from "../vulnerabilities";

export const crackMapExecTool: KaliTool = {
  name: "CrackMapExec",
  category: "Post Exploitation",
  description:
    "Post-exploitation tool dạng quân dao Thụy Sĩ giúp tự động hóa quá trình assessment trên mạng Active Directory.",
  usage: "cme [protocol] [target] [options]",
  flags: [
    { flag: "smb", desc: "Use SMB protocol" },
    { flag: "winrm", desc: "Use WinRM protocol" },
    { flag: "ssh", desc: "Use SSH protocol" },
    { flag: "-u", desc: "Username" },
    { flag: "-p", desc: "Password or Hash" },
    { flag: "-H", desc: "Pass the Hash (NTLM)" },
    { flag: "--local-auth", desc: "Authenticate locally (not AD)" },
    { flag: "-x", desc: "Execute command" },
    { flag: "--shares", desc: "Enumerate shares" },
    { flag: "--sessions", desc: "Enumerate sessions" },
    { flag: "--sam", desc: "Dump SAM hashes" },
  ],
  example: `# Check credentials across a subnet
cme smb 192.168.1.0/24 -u admin -p Password123

# Pass the Hash and execute command
cme smb 192.168.1.10 -u Administrator -H 31d6cfe0d16ae931b73c59d7e0c089c0 -x "whoami"

# Check if user has local admin rights
cme smb 192.168.1.0/24 -u testuser -p password
# (Pwn3d! output means user has admin rights)

# Dump SAM database (requires admin)
cme smb 192.168.1.10 -u Administrator -p Password123 --sam`,
};
