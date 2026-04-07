import type { KaliTool } from "../vulnerabilities";

export const ghidraTool: KaliTool = {
  name: "Ghidra",
  category: "Reverse Engineering & Forensics",
  description:
    "Framework dịch ngược mã nguồn (SRE) mạnh mẽ, mã nguồn mở, do NSA phát triển. Phân tích mã nguồn nhị phân (binaries).",
  usage: "ghidra",
  flags: [{ flag: "GUI", desc: "Chạy giao diện đồ họa chính" }],
  example: `# Khởi động Ghidra
ghidra

# Dịch ngược file:
1. Tạo Project mới (File -> New Project)
2. Import file nhị phân (File -> Import File)
3. Nhấp đúp vào file để mở CodeBrowser
4. Chạy Analysis tự động
5. Xem Decompiled C code ở cửa sổ bên phải`,
};
