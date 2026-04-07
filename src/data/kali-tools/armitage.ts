import type { KaliTool } from "../vulnerabilities";

export const armitageTool: KaliTool = {
  name: "Armitage",
  category: "Exploitation",
  description:
    "Giao diện đồ họa (GUI) cho Metasploit Framework. Hỗ trợ làm việc nhóm, quản lý mục tiêu trực quan và sử dụng các tính năng tự động hóa khai thác (Hail Mary).",
  usage: "armitage",
  flags: [
    { flag: "Nmap Scan", desc: "Quét tự động qua MSF" },
    { flag: "Find Attacks", desc: "Đề xuất các module khai thác phù hợp" },
    {
      flag: "Hail Mary",
      desc: "Auto-exploit (ném hết các exploit vào mục tiêu)",
    },
  ],
  example: `# Khởi động PostgreSQL trước
systemctl start postgresql

# Khởi chạy Armitage
armitage

# Trên giao diện:
1. Hosts -> Nmap Scan -> Intense Scan
2. Attacks -> Find Attacks
3. Chuột phải vào mục tiêu -> Attack -> Chọn exploit`,
};
