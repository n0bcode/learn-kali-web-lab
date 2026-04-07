import type { KaliTool } from "../vulnerabilities";

export const sQLMapTool: KaliTool = {
  name: "SQLMap",
  category: "Vulnerability Analysis",
  description:
    "Tool tự động phát hiện và khai thác SQL injection. Hỗ trợ nhiều loại database: MySQL, Oracle, PostgreSQL, MS SQL, SQLite, etc.",
  usage: "sqlmap -u [url] [options]",
  flags: [
    { flag: "-u", desc: "Target URL với parameter" },
    { flag: "--dbs", desc: "Liệt kê databases" },
    { flag: "-D", desc: "Chỉ định database" },
    { flag: "--tables", desc: "Liệt kê tables" },
    { flag: "-T", desc: "Chỉ định table" },
    { flag: "--dump", desc: "Dump dữ liệu table" },
    { flag: "--forms", desc: "Tự động phân tích forms" },
    { flag: "--batch", desc: "Tự động trả lời (default)" },
    { flag: "--level", desc: "Level kiểm tra (1-5)" },
    { flag: "--risk", desc: "Risk level (1-3)" },
    { flag: "--os-shell", desc: "Lấy OS shell" },
    { flag: "-r", desc: "Load HTTP request từ file" },
    { flag: "--tamper", desc: "Sử dụng tamper scripts" },
    { flag: "--technique", desc: "Chỉ định technique (BEUSTQ)" },
  ],
  example: `# Basic SQL injection test
sqlmap -u "http://target.com/page?id=1" --dbs

# Dump specific table
sqlmap -u "http://target.com/page?id=1" -D dbname -T users --dump

# POST request injection
sqlmap -u "http://target.com/login" --data="user=admin&pass=test" --batch

# With tamper script for WAF bypass
sqlmap -u "http://target.com/page?id=1" --tamper=space2comment --level=5 --risk=3`,
};
