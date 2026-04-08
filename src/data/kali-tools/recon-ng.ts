import { Tool } from "../../components/ToolCard";

export const reconNgTool: Tool = {
  "id": "recon-ng",
  "name": "recon-ng",
  "category": "Information Gathering",
  "difficulty": "Intermediate",
  "tags": [
    "recon",
    "scanning",
    "osint"
  ],
  "description": "Framework trinh sát web toàn diện (Web Reconnaissance framework) viết bằng Python. Có cấu trúc tương tự Metasploit, thu thập dữ liệu từ các nguồn mở (OSINT).",
  "kali_url": "https://www.kali.org/tools/recon-ng/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## recon-ng Usage Example\n\nSearch for results on xssed.com (`use recon/domains-vulnerabilities/xssed`) for the target domain (`set SOURCE cisco.com`):\n\n```\nroot@kali:~# recon-ng\n\n    _/_/_/    _/_/_/_/    _/_/_/    _/_/_/    _/      _/            _/      _/    _/_/_/\n   _/    _/  _/        _/        _/      _/  _/_/    _/            _/_/    _/  _/\n  _/_/_/    _/_/_/    _/        _/      _/  _/  _/  _/  _/_/_/_/  _/  _/  _/  _/  _/_/_/\n _/    _/  _/        _/        _/      _/  _/    _/_/            _/    _/_/  _/      _/\n_/    _/  _/_/_/_/    _/_/_/    _/_/_/    _/      _/            _/      _/    _/_/_/\n\n                                          /\\\n                                         / \\\\ /\\\n        Sponsored by...           /\\  /\\/  \\\\V  \\/\\\n                                 / \\\\/ // \\\\\\\\\\ \\\\ \\/\\\n                                // // BLACK HILLS \\/ \\\\\n                               www.blackhillsinfosec.com\n\n                      [recon-ng v4.9.4, Tim Tomes (@LaNMaSteR53)]\n\n[76] Recon modules\n[8]  Reporting modules\n[2]  Import modules\n[2]  Exploitation modules\n[2]  Discovery modules\n\n[recon-ng][default] > use recon/domains-vulnerabilities/xssed\n[recon-ng][default][xssed] > set SOURCE cisco.com\nSOURCE => cisco.com\n[recon-ng][default][xssed] > run\n\n---------\nCISCO.COM\n---------\n[*] Category: Redirect\n[*] Example: http://www.cisco.com/survey/exit.html?http://xssed.com/\n[*] Host: www.cisco.com\n[*] Reference: http://xssed.com/mirror/76478/\n[*] Status: unfixed\n[*] --------------------------------------------------\n[*] Category: XSS\n[*] Example: http://developer.cisco.com/web/webdialer/wikidocs?p_p_id=1_WAR_wikinavigationportlet_INSTANCE_veD7&p<br>_p_lifecycle=0&p_p_state=normal&p_p_mode=view&p_p_col_id=column-1&p_p_col_count=1&p_r_p_185834411_no<br>deId=803209&p_r_p_185834411_title=%22%3E%3Ch1%3ECross-Site%20Scripting%20@matiaslonigro%3C/h1%3E%3Cs<br>cript%3Ealert%28/xss/%29%3C/script%3E\n[*] Host: developer.cisco.com\n[*] Reference: http://xssed.com/mirror/76294/\n[*] Status: unfixed\n[...]\n```\n\n---\n\n# Packages and Binaries:\n\n### recon-ng\n\n**Web Reconnaissance framework written in Python**  \nRecon-ng is a full-featured Web Reconnaissance framework written in Python.\nComplete with independent modules, database interaction, built in convenience\nfunctions, interactive help, and command completion, Recon-ng provides a\npowerful environment in which open source web-based reconnaissance can be\nconducted quickly and thoroughly.\n\nRecon-ng has a look and feel similar to the Metasploit Framework, reducing the\nlearning curve for leveraging the framework. However, it is quite different.\nRecon-ng is not intended to compete with existing frameworks, as it is designed\nexclusively for web-based open source reconnaissance. If you want to exploit,\nuse the Metasploit Framework. If you want to Social Engineer, use the Social\nEngineer Toolkit.\n\n**Installed size:** `271 KB`  \n**How to install:** `sudo apt install recon-ng`\n\nDependencies:\n\n* libjs-jquery\n* libjs-skeleton\n* node-normalize.css\n* python3\n* python3-dicttoxml\n* python3-dnspython\n* python3-flasgger\n* python3-flask\n* python3-flask-restful\n* python3-lxml\n* python3-mechanize\n* python3-redis\n* python3-requests\n* python3-rq\n* python3-xlsxwriter\n* python3-yaml\n\n##### recon-cli\n\nAllow the use of recon-ng from the command line\n\n```\nroot@kali:~# recon-cli -h\nusage: recon-cli [-h] [-w workspace] [-C command] [-c command] [-G]\n                 [-g name=value] [-M] [-m module] [-O] [-o name=value] [-x]\n                 [--no-version] [--no-analytics] [--no-marketplace]\n                 [--stealth] [--version] [--analytics]\n\nrecon-cli - Tim Tomes (@lanmaster53)\n\noptions:\n  -h, --help        show this help message and exit\n  -w workspace      load/create a workspace\n  -C command        runs a command at the global context\n  -c command        runs a command at the module context (pre-run)\n  -G                show available global options\n  -g name=value     set a global option (can be used more than once)\n  -M                show modules\n  -m module         specify the module\n  -O                show available module options\n  -o name=value     set a module option (can be used more than once)\n  -x                run the module\n  --no-version      disable version check. Already disabled by default in\n                    Debian\n  --no-analytics    disable analytics reporting. Already disabled by default\n                    in Debian\n  --no-marketplace  disable remote module management\n  --stealth         disable all passive requests (--no-*)\n  --version         displays the current version\n  --analytics       enable analytics reporting. Send analytics to google\n```\n\n---\n\n##### recon-ng\n\nWeb Reconnaissance framework\n\n```\nroot@kali:~# recon-ng -h\nusage: recon-ng [-h] [-w workspace] [-r filename] [--no-version]\n                [--no-analytics] [--no-marketplace] [--stealth] [--accessible]\n                [--version]\n\nrecon-ng - Tim Tomes (@lanmaster53)\n\noptions:\n  -h, --help        show this help message and exit\n  -w workspace      load/create a workspace\n  -r filename       load commands from a resource file\n  --no-version      disable version check. Already disabled by default in\n                    Debian\n  --no-analytics    disable analytics reporting. Already disabled by default\n                    in Debian\n  --no-marketplace  disable remote module management\n  --stealth         disable all passive requests (--no-*)\n  --accessible      Use accessible outputs when available\n  --version         displays the current version\n```\n\n---\n\n##### recon-web\n\nWeb-based user interface for Recon-ng.\n\n```\nroot@kali:~# recon-web -h\n*************************************************************************\n * Welcome to Recon-web, the analytics and reporting engine for Recon-ng!\n * This is a web-based user interface. Open the URL below in your browser to begin.\n * Recon-web includes the Recon-API, which can be accessed via the `/api/` URL.\n*************************************************************************\n[*] Marketplace disabled.\n[*] Version check disabled.\n * Workspace initialized: default\nusage: recon-web [-h] [--host HOST] [--port PORT]\n\noptions:\n  -h, --help   show this help message and exit\n  --host HOST  IP address to listen on\n  --port PORT  port to bind the web server to\n```\n\n---",
  "usage": "recon-ng",
  "flags": [
    {
      "flag": "modules search",
      "desc": "Tìm kiếm module"
    },
    {
      "flag": "modules load",
      "desc": "Tải module"
    },
    {
      "flag": "options set",
      "desc": "Thiết lập tham số cho module"
    },
    {
      "flag": "run",
      "desc": "Chạy module"
    }
  ],
  "example": "# Khởi động Recon-ng\nrecon-ng\n\n# Tìm kiếm các module liên quan đến domain\n[recon-ng][default] > modules search domain\n\n# Sử dụng module hackertarget\n[recon-ng][default] > modules load recon/domains-hosts/hackertarget\n[recon-ng][default][hackertarget] > options set SOURCE target.com\n[recon-ng][default][hackertarget] > run"
};
