import type { KaliTool } from "../vulnerabilities";

export const niktoTool: KaliTool = {
  name: "Nikto",
  category: "Information Gathering",
  description:
    "Web server scanner kiểm tra hơn 6700 file/CGI nguy hiểm, phiên bản server lỗi thời, và các vấn đề cấu hình.",
  usage: "nikto -h [target]",
  flags: [
    { flag: "-h", desc: "Target host" },
    { flag: "-p", desc: "Port to scan" },
    { flag: "-ssl", desc: "Force SSL mode" },
    { flag: "-Tuning", desc: "Scan tuning (1-9)" },
    { flag: "-output", desc: "Output file" },
    { flag: "-Format", desc: "Output format (csv, htm, xml)" },
  ],
  example: `# Basic scan
nikto -h http://target.com

# Scan specific port with SSL
nikto -h target.com -p 443 -ssl

# Full tuning scan
nikto -h http://target.com -Tuning 123456789`,
};
