import { VulnModule } from "../vulnerabilities";

export const authBypass: VulnModule = {
  id: "auth-bypass",
  title: "Authentication Bypass",
  icon: "Unlock",
  category: "Authentication",
  severity: "Critical",
  owaspRef: "A07:2021 - Identification and Authentication Failures",
  description:
    "Authentication bypass cho phép attacker truy cập hệ thống mà không cần credentials hợp lệ. Bao gồm: weak passwords, broken session management, credential stuffing.",
  howItWorks: `Nhiều cách bypass authentication:
1. Default/weak credentials (admin:admin)
2. SQL Injection trong login form
3. Broken session management (predictable tokens)
4. JWT manipulation
5. Password reset flaws
6. Brute-force attacks`,
  impact: [
    "Truy cập trái phép vào hệ thống",
    "Impersonate other users hoặc admin",
    "Truy cập dữ liệu nhạy cảm",
    "Thay đổi cấu hình hệ thống",
    "Full system compromise",
  ],
  prevention: [
    "Multi-factor authentication (MFA)",
    "Strong password policies",
    "Account lockout sau n lần thất bại",
    "Secure session management",
    "Rate limiting trên login endpoints",
  ],
  examples: [
    {
      title: "JWT Authentication Bypass",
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
      explanation:
        "Luôn verify JWT signature và chỉ định allowed algorithms để ngăn algorithm confusion attacks.",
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
  relatedTools: ["Hydra", "Burp Suite", "jwt_tool", "John the Ripper"],
  labs: [
    {
      id: "auth-lab-1",
      title: "Auth Lab 1: Brute-Force Login",
      difficulty: "Beginner",
      category: "Authentication",
      description: "Sử dụng Hydra để brute-force login form.",
      objective: "Tìm credentials của admin account.",
      hints: [
        'Default username thường là "admin"',
        "Sử dụng wordlist rockyou.txt",
        "Quan sát response khi login thất bại",
      ],
      solution: `hydra -l admin -P /usr/share/wordlists/rockyou.txt target.com http-post-form "/login:username=^USER^&password=^PASS^:Invalid credentials" -V -f`,
      tools: ["Hydra", "Burp Suite Intruder"],
      steps: [
        "Phân tích login form (action, method, parameters)",
        "Thử default credentials: admin/admin, admin/password",
        "Xác định error message khi login fail",
        "Chạy Hydra với rockyou.txt",
        "Login với credentials tìm được",
      ],
    },
  ],
  references: [
    {
      title: "OWASP Authentication Cheatsheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
    },
    {
      title: "PortSwigger Authentication",
      url: "https://portswigger.net/web-security/authentication",
    },
  ],
};
