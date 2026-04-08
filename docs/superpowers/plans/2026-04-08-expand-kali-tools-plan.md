# Kế hoạch mở rộng danh sách Kali Tools thành tài liệu hướng dẫn

## 1. Tóm tắt hiện trạng

- **Số lượng tools hiện có trong dự án:** ~34 tools (nmap, wireshark, metasploit, sqlmap, burp-suite, v.v.).
- **Số lượng tools quét được từ trang chủ Kali (kali.org/tools):** >70 tools phổ biến.
- **Mục tiêu:** Bổ sung các công cụ mới từ trang chủ Kali Linux vào dự án hiện tại, dưới dạng tài liệu hướng dẫn (tutorials), phục vụ cho mục đích học tập và thực hành (Web Lab).

## 2. Danh sách các Tools đề xuất thêm vào dự án

Sau khi đối chiếu danh sách hiện có và dữ liệu quét được từ trang chủ Kali Linux, đây là các nhóm công cụ cần bổ sung:

### Nhóm 1: Thu thập thông tin (Information Gathering)

- `subfinder`: Truy tìm subdomain tự động.
- `dnsrecon` / `dnsenum`: Kiểm tra và trích xuất thông tin DNS.
- `netdiscover`: Tìm kiếm các host đang hoạt động trong mạng nội bộ.
- `sublist3r`: Công cụ OSINT thu thập subdomain.
- `dmitry`: Thu thập thông tin tình báo (Deepmagic Information Gathering Tool).
- `spiderfoot`: Tự động hóa OSINT (Open Source Intelligence).
- `autorecon`: Tự động trinh sát và liệt kê dịch vụ.
- `assetfinder`: Tìm kiếm các domain và asset liên quan đến mục tiêu.
- `maltego`: Trực quan hóa thông tin OSINT.
- `bloodhound`: Phân tích và trực quan hóa mối quan hệ trong Active Directory.
- `cewl`: Trình tạo từ điển từ việc crawl website.
- `arp-scan`: Quét mạng LAN sử dụng giao thức ARP.

### Nhóm 2: Đánh giá lỗ hổng (Vulnerability Analysis)

- `legion`: Framework tự động quét và đánh giá lỗ hổng.
- `yara`: Nhận diện và phân loại mã độc.
- `sqlsus`: Công cụ khai thác SQL injection.

### Nhóm 3: Phân tích Web (Web Application Analysis)

- `dirb` / `dirbuster`: Brute-force thư mục và file trên web server.
- `bettercap`: Công cụ kiểm tra bảo mật mạng, thay thế cho ettercap.
- `caido`: Web proxy nhẹ và hiệu quả, tương tự Burp Suite.
- `arjun`: Tìm kiếm tham số HTTP ẩn.
- `feroxbuster`: Quét thư mục tốc độ cao viết bằng Rust.

### Nhóm 4: Tấn công mật khẩu & Mạng Không Dây (Password & Wireless Attacks)

- `evil-winrm`: Shell WinRM hữu ích khi pentest hệ thống Windows.
- `medusa`: Công cụ brute-force login tương tự Hydra.
- `rainbowcrack`: Bẻ khóa hash bằng rainbow tables.
- `kerberoast`: Bộ công cụ khai thác lỗ hổng Kerberos.
- `steghide`: Giấu thông tin trong các file media.
- `fluxion`: Tấn công mạng Wi-Fi bằng phương pháp Evil Twin.
- `reaver`: Khai thác lỗ hổng WPS trên router.
- `airgeddon`: Framework đánh giá bảo mật mạng không dây.
- `wifiphisher`: Tấn công phishing qua Wi-Fi.
- `kismet`: Sniffer và hệ thống phát hiện xâm nhập mạng Wi-Fi.

### Nhóm 5: Kỹ thuật dịch ngược & Khai thác (Reverse Engineering & Exploitation)

- `apktool`: Dịch ngược ứng dụng Android (APK).
- `jadx`: Decompiler mã bytecode DEX thành Java.
- `ollydbg` / `capstone`: Debugger và disassembler cho mã nhị phân.
- `impacket-scripts`: Bộ công cụ Python khai thác các giao thức mạng.
- `netcat` / `netexec`: Công cụ mạng và post-exploitation.
- `ligolo-ng`: Công cụ tunneling / pivoting nâng cao.

### Nhóm 6: Nghe lén & Giả mạo (Sniffing & Spoofing)

- `snort`: Hệ thống phát hiện và ngăn chặn xâm nhập (IDS/IPS).
- `ettercap` / `mitm6`: Tấn công Man-in-the-Middle (MitM).
- `macchanger`: Thay đổi địa chỉ MAC.
- `tcpdump`: Phân tích các gói tin mạng dưới dạng CLI.
- `dsniff`: Bộ công cụ nghe lén mạng.

## 3. Lộ trình thực hiện (Roadmap)

### Phase 1: Mở rộng Data Model & Schema (Tuần 1)

- Cập nhật schema (nếu cần) trong `src/data/vulnerabilities.ts` hoặc các model tương tự để hỗ trợ cấu trúc của các tutorial mới.
- Tạo folder cấu trúc: Mỗi tool sẽ có 1 file `.ts` chứa thông tin chuẩn: tên, mô tả ngắn, danh mục (categories), link tham khảo (docs), tags.

### Phase 2: Cập nhật dữ liệu từ Kali (Tuần 1 - 2)

- Viết 1 script cào dữ liệu tự động (ví dụ: `scripts/fetch_kali_tools.py`) dựa trên danh sách các tools đã xác định ở trên.
- Script sẽ truy cập trang chi tiết của từng tool trên `https://www.kali.org/tools/<tool-name>/` để lấy mô tả, cú pháp ví dụ cơ bản.
- Kết xuất dữ liệu ra file `public/data/kali-tools-database.json` và update UI tương ứng.

### Phase 3: Xây dựng giao diện Tutorial (Tuần 2 - 3)

- Tạo template/component hiển thị cho Tutorial/Docs trong React (`TutorialPage.tsx`, `ToolCard.tsx`).
- Bổ sung chức năng tìm kiếm (Search), phân loại (Filter by Category) để người dùng dễ dàng tìm thấy công cụ theo mục đích (Web, Wi-Fi, Password...).

### Phase 4: Review & Test (Tuần 4)

- Kiểm tra tính chính xác của các mô tả, câu lệnh mẫu.
- Đảm bảo hiệu suất load JSON hoặc fetch API không bị giảm khi dữ liệu phình to.

## 4. Hành động tiếp theo đề xuất

- Duyệt qua danh sách công cụ ở **Nhóm 1** và tạo dữ liệu tĩnh `.ts` hoặc cập nhật database trước.
- (Tùy chọn) Chạy script thu thập dữ liệu tự động để đẩy nhanh quá trình điền metadata cho >70 tool mới.
