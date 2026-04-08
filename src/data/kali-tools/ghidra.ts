import { Tool } from "../../components/ToolCard";

export const ghidraTool: Tool = {
  "id": "ghidra",
  "name": "ghidra",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "Framework dịch ngược mã nguồn (SRE) mạnh mẽ, mã nguồn mở, do NSA phát triển. Phân tích mã nguồn nhị phân (binaries).",
  "kali_url": "https://www.kali.org/tools/ghidra/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### ghidra\n\n**Software Reverse Engineering Framework**  \nThis package contains a software reverse engineering (SRE) framework created\nand maintained by the National Security Agency Research Directorate. This\nframework includes a suite of full-featured, high-end software analysis tools\nthat enable users to analyze compiled code on a variety of platforms including\nWindows, macOS, and Linux. Capabilities include disassembly, assembly,\ndecompilation, graphing, and scripting, along with hundreds of other features.\nGhidra supports a wide variety of processor instruction sets and executable\nformats and can be run in both user-interactive and automated modes. Users may\nalso develop their own Ghidra extension components and/or scripts using Java\nor Python.\n\nIn support of NSA’s Cybersecurity mission, Ghidra was built to solve scaling\nand teaming problems on complex SRE efforts, and to provide a customizable and\nextensible SRE research platform. NSA has applied Ghidra SRE capabilities to a\nvariety of problems that involve analyzing malicious code and generating deep\ninsights for SRE analysts who seek a better understanding of potential\nvulnerabilities in networks and systems.\n\n**Installed size:** `772.91 MB`  \n**How to install:** `sudo apt install ghidra`\n\nDependencies:\n\n* libc6\n* libgcc-s1\n* libstdc++6\n* openjdk-21-jdk\n\n##### ghidra\n\n```\nroot@kali:~# ghidra -h\nExited with error.  Run in foreground (fg) mode for more details.\n```\n\n---",
  "usage": "ghidra",
  "flags": [
    {
      "flag": "GUI",
      "desc": "Chạy giao diện đồ họa chính"
    }
  ],
  "example": "# Khởi động Ghidra\nghidra\n\n# Dịch ngược file:\n1. Tạo Project mới (File -> New Project)\n2. Import file nhị phân (File -> Import File)\n3. Nhấp đúp vào file để mở CodeBrowser\n4. Chạy Analysis tự động\n5. Xem Decompiled C code ở cửa sổ bên phải"
};
