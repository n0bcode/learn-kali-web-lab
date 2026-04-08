import type { KaliTool } from "../vulnerabilities";

export const nessusTool: KaliTool = {
  id: "nessus",
  name: "Nessus",
  category: "Vulnerability Analysis",
  description:
    "Một trong những công cụ quét lỗ hổng phổ biến nhất (phiên bản thương mại/Essentials). Phát hiện lỗ hổng, cấu hình sai và malware.",
  usage: "Truy cập qua Web GUI (thường là https://localhost:8834)",
  flags: [
    { flag: "Basic Network Scan", desc: "Quét mạng toàn diện cơ bản" },
    { flag: "Advanced Scan", desc: "Tùy chỉnh mục tiêu quét sâu" },
    { flag: "Web Application Tests", desc: "Kiểm tra lỗi ứng dụng web" },
  ],
  example: `# Khởi động dịch vụ Nessus
systemctl start nessusd

# Đăng nhập vào trình duyệt
Truy cập: https://localhost:8834
1. Chọn New Scan -> Basic Network Scan
2. Nhập IP mục tiêu
3. Lưu và Lauch (Khởi chạy)`,
};
