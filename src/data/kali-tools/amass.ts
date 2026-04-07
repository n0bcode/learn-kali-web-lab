import type { KaliTool } from "../vulnerabilities";

export const amassTool: KaliTool = {
  name: "Amass",
  category: "Information Gathering",
  description:
    "Công cụ ánh xạ mạng (Network mapping) và thu thập tài sản đối ngoại (external asset discovery) chuyên sâu sử dụng OSINT.",
  usage: "amass enum [options] -d [domain]",
  flags: [
    { flag: "enum", desc: "Thực hiện quá trình thu thập thông tin" },
    { flag: "-d", desc: "Domain mục tiêu" },
    { flag: "-active", desc: "Kích hoạt phương pháp active methods" },
    { flag: "-src", desc: "Hiển thị nguồn dữ liệu" },
    { flag: "-ip", desc: "Hiển thị địa chỉ IP" },
  ],
  example: `# Thu thập subdomain cơ bản
amass enum -d target.com

# Thu thập chi tiết với các phương pháp active
amass enum -active -d target.com -src -ip`,
};
