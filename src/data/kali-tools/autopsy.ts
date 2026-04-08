import { Tool } from "../../components/ToolCard";

export const autopsyTool: Tool = {
  "id": "autopsy",
  "name": "autopsy",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "Nền tảng điều tra số (Digital Forensics) dựa trên GUI. Phân tích disk images, khôi phục file đã xóa, trích xuất lịch sử duyệt web...",
  "kali_url": "https://www.kali.org/tools/autopsy/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### autopsy\n\n**Graphical interface to SleuthKit**  \nThe Autopsy Forensic Browser is a graphical interface to the command line\ndigital forensic analysis tools in The Sleuth Kit. Together, The Sleuth Kit\nand Autopsy provide many of the same features as commercial digital forensics\ntools for the analysis of Windows and UNIX file systems (NTFS, FAT, FFS,\nEXT2FS, and EXT3FS).\n\n**Installed size:** `1.00 MB`  \n**How to install:** `sudo apt install autopsy`\n\nDependencies:\n\n* binutils\n* perl\n* sleuthkit\n\n##### autopsy\n\nAutopsy Forensic Browser\n\n```\nroot@kali:~# autopsy -h\nInvalid flag: -h\n\nusage: /usr/bin/autopsy [-c] [-C] [-d evid_locker] [-i device filesystem mnt] [-p port] [remoteaddr]\n  -c: force a cookie in the URL\n  -C: force NO cookie in the URL\n  -d dir: specify the evidence locker directory\n  -i device filesystem mnt: Specify info for live analysis\n  -p port: specify the server port (default: 9999)\n  remoteaddr: specify the host with the browser (default: localhost)\n```\n\n---",
  "usage": "autopsy",
  "flags": [
    {
      "flag": "Core",
      "desc": "Sử dụng localhost web server"
    }
  ],
  "example": "# Khởi động Autopsy server\nautopsy\n\n# Dịch vụ sẽ chạy ở: http://localhost:9999/autopsy\n1. Mở link trên trình duyệt\n2. Tạo New Case\n3. Add Host -> Add Image (đường dẫn tới file .dd hoặc .img)\n4. Analyze data (khôi phục file, tìm kiếm keyword...)"
};
