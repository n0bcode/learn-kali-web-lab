import { Tool } from "../../components/ToolCard";

export const sqlmapTool: Tool = {
  "id": "sqlmap",
  "name": "sqlmap",
  "category": "Vulnerability Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "vuln-scan",
    "assessment"
  ],
  "description": "Tool tự động phát hiện và khai thác SQL injection. Hỗ trợ nhiều loại database: MySQL, Oracle, PostgreSQL, MS SQL, SQLite, etc.",
  "kali_url": "https://www.kali.org/tools/sqlmap/",
  "commands": [
    "–dbs"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## sqlmap Usage Example\n\nAttack the given URL (`-u “http://192.168.1.250/?p=1&forumaction=search”`) and extract the database names (`–dbs`):\n\n```\nroot@kali:~# sqlmap -u \"http://192.168.1.250/?p=1&forumaction=search\" --dbs\n        ___\n       __H__\n ___ ___[)]_____ ___ ___  {1.2.11#stable}\n|_ -| . [\"]     | .'| . |\n|___|_  [\"]_|_|_|__,|  _|\n      |_|V          |_|   http://sqlmap.org\n\n[!] legal disclaimer: Usage of sqlmap for attacking targets without prior mutual consent is illegal. It is the end user's responsibility to obey all applicable local, state and federal laws. Developers assume no liability and are not responsible for any misuse or damage caused by this program\n\n[*] starting at 13:37:00\n\n[13:37:00] [INFO] testing connection to the target URL\n```\n\n---\n\n# Packages and Binaries:\n\n### sqlmap\n\n**Automatic SQL injection tool**  \nsqlmap goal is to detect and take advantage of SQL injection\nvulnerabilities in web applications. Once it detects one or more SQL\ninjections on the target host, the user can choose among a variety of\noptions to perform an extensive back-end database management system\nfingerprint, retrieve DBMS session user and database, enumerate users,\npassword hashes, privileges, databases, dump entire or user’s specific\nDBMS tables/columns, run his own SQL statement, read specific files on\nthe file system and more.\n\n**Installed size:** `10.34 MB`  \n**How to install:** `sudo apt install sqlmap`\n\nDependencies:\n\n* python3\n* python3-magic\n\n##### sqlmap\n\nAutomatic SQL injection tool\n\n```\nroot@kali:~# sqlmap -h\n        ___\n       __H__\n ___ ___[)]_____ ___ ___  {1.10.2#stable}\n|_ -| . [)]     | .'| . |\n|___|_  [']_|_|_|__,|  _|\n      |_|V...       |_|   https://sqlmap.org\n\nUsage: python3 sqlmap [options]\n\nOptions:\n  -h, --help            Show basic help message and exit\n  -hh                   Show advanced help message and exit\n  --version             Show program's version number and exit\n  -v VERBOSE            Verbosity level: 0-6 (default 1)\n\n  Target:\n    At least one of these options has to be provided to define the\n    target(s)\n\n    -u URL, --url=URL   Target URL (e.g. \"http://www.site.com/vuln.php?id=1\")\n    -g GOOGLEDORK       Process Google dork results as target URLs\n\n  Request:\n    These options can be used to specify how to connect to the target URL\n\n    --data=DATA         Data string to be sent through POST (e.g. \"id=1\")\n    --cookie=COOKIE     HTTP Cookie header value (e.g. \"PHPSESSID=a8d127e..\")\n    --random-agent      Use randomly selected HTTP User-Agent header value\n    --proxy=PROXY       Use a proxy to connect to the target URL\n    --tor               Use Tor anonymity network\n    --check-tor         Check to see if Tor is used properly\n\n  Injection:\n    These options can be used to specify which parameters to test for,\n    provide custom injection payloads and optional tampering scripts\n\n    -p TESTPARAMETER    Testable parameter(s)\n    --dbms=DBMS         Force back-end DBMS to provided value\n\n  Detection:\n    These options can be used to customize the detection phase\n\n    --level=LEVEL       Level of tests to perform (1-5, default 1)\n    --risk=RISK         Risk of tests to perform (1-3, default 1)\n\n  Techniques:\n    These options can be used to tweak testing of specific SQL injection\n    techniques\n\n    --technique=TECH..  SQL injection techniques to use (default \"BEUSTQ\")\n\n  Enumeration:\n    These options can be used to enumerate the back-end database\n    management system information, structure and data contained in the\n    tables\n\n    -a, --all           Retrieve everything\n    -b, --banner        Retrieve DBMS banner\n    --current-user      Retrieve DBMS current user\n    --current-db        Retrieve DBMS current database\n    --passwords         Enumerate DBMS users password hashes\n    --dbs               Enumerate DBMS databases\n    --tables            Enumerate DBMS database tables\n    --columns           Enumerate DBMS database table columns\n    --schema            Enumerate DBMS schema\n    --dump              Dump DBMS database table entries\n    --dump-all          Dump all DBMS databases tables entries\n    -D DB               DBMS database to enumerate\n    -T TBL              DBMS database table(s) to enumerate\n    -C COL              DBMS database table column(s) to enumerate\n\n  Operating system access:\n    These options can be used to access the back-end database management\n    system underlying operating system\n\n    --os-shell          Prompt for an interactive operating system shell\n    --os-pwn            Prompt for an OOB shell, Meterpreter or VNC\n\n  General:\n    These options can be used to set some general working parameters\n\n    --batch             Never ask for user input, use the default behavior\n    --flush-session     Flush session files for current target\n\n  Miscellaneous:\n    These options do not fit into any other category\n\n    --wizard            Simple wizard interface for beginner users\n\n[!] to see full list of options run with '-hh'\n```\n\n---\n\n##### sqlmapapi\n\nAutomatic SQL injection tool, api server\n\n```\nroot@kali:~# sqlmapapi -h\nUsage: sqlmapapi [options]\n\nOptions:\n  -h, --help            show this help message and exit\n  -s, --server          Run as a REST-JSON API server\n  -c, --client          Run as a REST-JSON API client\n  -H HOST, --host=HOST  Host of the REST-JSON API server (default \"127.0.0.1\")\n  -p PORT, --port=PORT  Port of the REST-JSON API server (default 8775)\n  --adapter=ADAPTER     Server (bottle) adapter to use (default \"wsgiref\")\n  --database=DATABASE   Set IPC database filepath (optional)\n  --username=USERNAME   Basic authentication username (optional)\n  --password=PASSWORD   Basic authentication password (optional)\n```\n\n---",
  "usage": "sqlmap -u [url] [options]",
  "flags": [
    {
      "flag": "-u",
      "desc": "Target URL với parameter"
    },
    {
      "flag": "--dbs",
      "desc": "Liệt kê databases"
    },
    {
      "flag": "-D",
      "desc": "Chỉ định database"
    },
    {
      "flag": "--tables",
      "desc": "Liệt kê tables"
    },
    {
      "flag": "-T",
      "desc": "Chỉ định table"
    },
    {
      "flag": "--dump",
      "desc": "Dump dữ liệu table"
    },
    {
      "flag": "--forms",
      "desc": "Tự động phân tích forms"
    },
    {
      "flag": "--batch",
      "desc": "Tự động trả lời (default)"
    },
    {
      "flag": "--level",
      "desc": "Level kiểm tra (1-5)"
    },
    {
      "flag": "--risk",
      "desc": "Risk level (1-3)"
    },
    {
      "flag": "--os-shell",
      "desc": "Lấy OS shell"
    },
    {
      "flag": "-r",
      "desc": "Load HTTP request từ file"
    },
    {
      "flag": "--tamper",
      "desc": "Sử dụng tamper scripts"
    },
    {
      "flag": "--technique",
      "desc": "Chỉ định technique (BEUSTQ)"
    }
  ],
  "example": "# Basic SQL injection test\nsqlmap -u \"http://target.com/page?id=1\" --dbs\n\n# Dump specific table\nsqlmap -u \"http://target.com/page?id=1\" -D dbname -T users --dump\n\n# POST request injection\nsqlmap -u \"http://target.com/login\" --data=\"user=admin&pass=test\" --batch\n\n# With tamper script for WAF bypass\nsqlmap -u \"http://target.com/page?id=1\" --tamper=space2comment --level=5 --risk=3"
};
