import { VulnModule } from "../vulnerabilities";

export const dockerOrchestration: VulnModule = {
  id: "docker-orchestration",
  title: "Container Orchestration",
  icon: "Box",
  description:
    "Quản lý và tấn công các ứng dụng web phức tạp được cô lập trong môi trường Docker Container.",
  category: "Advanced Labs",
  severity: "Critical",
  owaspRef: "A06:2021-Vulnerable and Outdated Components",
  impact: [
    "Cung cấp môi trường thực chiến toàn diện với các lỗ hổng thực tế phức tạp.",
  ],
  howItWorks:
    "Backend Python sử dụng docker-py để spin-up tự động một container mới. Mỗi container được cấp phát một cổng ngẫu nhiên trên host. Người dùng kết nối tới cổng này để thực hiện tấn công như một trang web độc lập. Người dùng có thể Tear down (hủy) container sau khi thực hành xong.",
  prevention: [
    "Tránh chạy container với quyền root.",
    "Sử dụng các images chính thức và cập nhật thường xuyên.",
    "Giới hạn tài nguyên (CPU/RAM) cho mỗi container để tránh DoS.",
  ],
  examples: [
    {
      title: "DVWA (Damn Vulnerable Web App)",
      vulnerableCode: "",
      secureCode: "",
      explanation:
        "Một ứng dụng web PHP/MySQL cực kỳ nổi tiếng, chứa đầy rẫy các lỗ hổng cơ bản đến nâng cao.",
      exploitExample: "$ docker run -d -p 80:80 vulnerables/web-dvwa",
    },
  ],
  relatedTools: ["Docker", "Burp Suite", "Nmap", "Metasploit"],
  labs: [
    {
      id: "docker-orchestrator",
      title: "Docker Orchestrator: Labs Management",
      difficulty: "Intermediate",
      category: "Container Orchestration",
      description:
        "Sử dụng hệ thống tự động để spin-up các môi trường thực tế như DVWA hay Juice Shop.",
      objective:
        "Khởi tạo một container mục tiêu và truy cập vào ứng dụng bảo mật đó.",
      tools: ["Docker API", "Browser"],
      hints: [
        'Chỉ cần bấm nút "Spin Up Target" và đợi vài giây.',
        "Khi Container chạy, truy cập đường dẫn được cấp để bắt đầu thực hành.",
      ],
      steps: [
        'Click vào "Open Interactive Lab Environment".',
        'Chọn mục tiêu và nhấn "Spin Up Target".',
        "Kết nối tới IP/Port được cung cấp.",
      ],
      solution:
        "Không có giải pháp cụ thể. Mục đích là tạo môi trường mục tiêu.",
    },
  ],
  references: [],
};
