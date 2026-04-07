import type { KaliTool } from "../vulnerabilities";

export const reconNgTool: KaliTool = {
  name: "Recon-ng",
  category: "Information Gathering",
  description:
    "Framework trinh sát web toàn diện (Web Reconnaissance framework) viết bằng Python. Có cấu trúc tương tự Metasploit, thu thập dữ liệu từ các nguồn mở (OSINT).",
  usage: "recon-ng",
  flags: [
    { flag: "modules search", desc: "Tìm kiếm module" },
    { flag: "modules load", desc: "Tải module" },
    { flag: "options set", desc: "Thiết lập tham số cho module" },
    { flag: "run", desc: "Chạy module" },
  ],
  example: `# Khởi động Recon-ng
recon-ng

# Tìm kiếm các module liên quan đến domain
[recon-ng][default] > modules search domain

# Sử dụng module hackertarget
[recon-ng][default] > modules load recon/domains-hosts/hackertarget
[recon-ng][default][hackertarget] > options set SOURCE target.com
[recon-ng][default][hackertarget] > run`,
};
