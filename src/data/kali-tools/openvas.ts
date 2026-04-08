import type { KaliTool } from "../vulnerabilities";

export const openVASTool: KaliTool = {
  id: "openvas",
  name: "OpenVAS",
  category: "Vulnerability Analysis",
  description:
    "Trình quét lỗ hổng mạng toàn diện (Network vulnerability scanner). Là phiên bản mã nguồn mở, cung cấp Greenbone Security Assistant (GUI).",
  usage: "Truy cập qua Web GUI (thường là https://localhost:9392)",
  flags: [
    { flag: "Full and fast", desc: "Profile quét tiêu chuẩn và nhanh gọn" },
    { flag: "Full and very deep", desc: "Profile quét chi tiết nhưng chậm" },
    { flag: "Discovery", desc: "Chỉ khám phá các thiết bị mạng" },
  ],
  example: `# Khởi động dịch vụ OpenVAS
gvm-start

# Đăng nhập vào trình duyệt
Truy cập: https://localhost:9392
1. Tạo Target (Mục tiêu)
2. Tạo Task (Nhiệm vụ) liên kết với Target
3. Nhấn Play để bắt đầu quét`,
};
