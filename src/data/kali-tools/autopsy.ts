import type { KaliTool } from "../vulnerabilities";

export const autopsyTool: KaliTool = {
  name: "Autopsy",
  category: "Reverse Engineering & Forensics",
  description:
    "Nền tảng điều tra số (Digital Forensics) dựa trên GUI. Phân tích disk images, khôi phục file đã xóa, trích xuất lịch sử duyệt web...",
  usage: "autopsy",
  flags: [{ flag: "Core", desc: "Sử dụng localhost web server" }],
  example: `# Khởi động Autopsy server
autopsy

# Dịch vụ sẽ chạy ở: http://localhost:9999/autopsy
1. Mở link trên trình duyệt
2. Tạo New Case
3. Add Host -> Add Image (đường dẫn tới file .dd hoặc .img)
4. Analyze data (khôi phục file, tìm kiếm keyword...)`,
};
