import type { KaliTool } from "../vulnerabilities";

export const crunchTool: KaliTool = {
  name: "Crunch",
  category: "Password Attacks",
  description:
    "Trình tạo wordlist (từ điển) dựa trên các tiêu chí (độ dài, ký tự cụ thể, mẫu). Rất hữu ích khi kết hợp với Hydra, Hashcat hoặc John.",
  usage: "crunch <min-len> <max-len> [charset] [options]",
  flags: [
    {
      flag: "-t",
      desc: "Chỉ định pattern (@ cho chữ thường, , cho viết hoa, % số, ^ ký tự đặc biệt)",
    },
    { flag: "-o", desc: "Ghi ra file" },
    { flag: "-z", desc: "Nén file output (gzip, bzip2)" },
  ],
  example: `# Tạo từ điển từ 4 đến 8 ký tự, chỉ dùng số
crunch 4 8 0123456789 -o numbers.txt

# Tạo từ điển với pattern "admin202X" (X là số)
crunch 9 9 -t admin202% -o years.txt`,
};
