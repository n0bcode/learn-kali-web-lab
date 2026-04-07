import type { KaliTool } from "../vulnerabilities";

export const binwalkTool: KaliTool = {
  name: "Binwalk",
  category: "Reverse Engineering & Forensics",
  description:
    "Công cụ nhanh gọn dùng để phân tích, dịch ngược, và giải nén firmware images.",
  usage: "binwalk [options] <file>",
  flags: [
    { flag: "-e", desc: "Tự động giải nén (Extract) các file tìm thấy" },
    { flag: "-M", desc: "Đệ quy quét file đã giải nén" },
    { flag: "-E", desc: "Tính Entropy (Tìm vùng bị mã hóa/nén cực mạnh)" },
  ],
  example: `# Phân tích file firmware cơ bản
binwalk firmware.bin

# Tự động giải nén toàn bộ thành phần
binwalk -e firmware.bin

# Quét và hiển thị đồ thị entropy
binwalk -E firmware.bin`,
};
