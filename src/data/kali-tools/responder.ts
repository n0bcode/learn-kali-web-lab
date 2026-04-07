import type { KaliTool } from "../vulnerabilities";

export const responderTool: KaliTool = {
  name: "Responder",
  category: "Sniffing & Spoofing",
  description:
    "LLMNR/NBT-NS/mDNS Poisoner. Thu thập NTLMv1/v2 hashes trên mạng nội bộ.",
  usage: "responder -I [interface]",
  flags: [
    { flag: "-I", desc: "Interface to listen on" },
    { flag: "-w", desc: "Start WPAD rogue proxy" },
    { flag: "-r", desc: "Enable answers for WREDIR" },
    { flag: "-d", desc: "Enable DHCP answers" },
    { flag: "-F", desc: "Force NTLM/Basic auth on WPAD" },
  ],
  example: `# Start Responder
responder -I eth0 -wrf

# Captured hashes saved to:
# /usr/share/responder/logs/

# Crack with hashcat
hashcat -m 5600 hash.txt wordlist.txt`,
};
