import { KaliTool } from "../vulnerabilities";

export const nmapTool: KaliTool = {
  name: "Nmap",
  category: "Information Gathering",
  description:
    "Network exploration tool và security/port scanner. Là công cụ quan trọng nhất để khám phá mạng và kiểm tra bảo mật.",
  usage: "nmap [Scan Type] [Options] {target}",
  flags: [
    { flag: "-sS", desc: "TCP SYN scan (stealth scan)" },
    { flag: "-sV", desc: "Phát hiện phiên bản dịch vụ" },
    { flag: "-O", desc: "Phát hiện hệ điều hành" },
    { flag: "-A", desc: "Aggressive scan (OS, version, script, traceroute)" },
    { flag: "-p-", desc: "Quét tất cả 65535 ports" },
    { flag: "-sC", desc: "Chạy default NSE scripts" },
    { flag: "--script=vuln", desc: "Chạy vulnerability scanning scripts" },
    { flag: "-T4", desc: "Tốc độ quét nhanh (0-5)" },
    { flag: "-oN/-oX/-oG", desc: "Output: Normal/XML/Grepable" },
    { flag: "--top-ports 1000", desc: "Quét 1000 ports phổ biến nhất" },
  ],
  example: `# Quét nhanh top 1000 ports\nnmap -sV -sC -T4 target.com\n\n# Quét toàn bộ ports với version detection\nnmap -sS -sV -p- -T4 target.com\n\n# Vulnerability scanning\nnmap --script=vuln target.com\n\n# Quét một subnet\nnmap -sn 192.168.1.0/24`,
};
