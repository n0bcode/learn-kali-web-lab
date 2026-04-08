import { Tool } from "../../components/ToolCard";

export const dirsearchTool: Tool = {
  "id": "dirsearch",
  "name": "dirsearch",
  "category": "Web Application Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "web",
    "fuzzing",
    "proxy"
  ],
  "description": "Command-line tool viết bằng Python để brute-force directories và files trong web servers cực nhanh và hỗ trợ nhiều filter.",
  "kali_url": "https://www.kali.org/tools/dirsearch/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### dirsearch\n\n**Web path scanner**  \nThis package contains is a command-line tool designed to brute force\ndirectories and files in webservers.\n\nAs a feature-rich tool, dirsearch gives users the opportunity to perform a\ncomplex web content discovering, with many vectors for the wordlist, high\naccuracy, impressive performance, advanced connection/request settings, modern\nbrute-force techniques and nice output.\n\n**Installed size:** `447 KB`  \n**How to install:** `sudo apt install dirsearch`\n\nDependencies:\n\n* python3\n* python3-bs4\n* python3-certifi\n* python3-cffi\n* python3-chardet\n* python3-charset-normalizer\n* python3-colorama\n* python3-cryptography\n* python3-defusedxml\n* python3-idna\n* python3-jinja2\n* python3-markupsafe\n* python3-ntlm-auth\n* python3-openssl\n* python3-pyparsing\n* python3-requests\n* python3-requests-ntlm\n* python3-socks\n* python3-urllib3\n\n##### dirsearch\n\nAn advanced command-line tool designed to brute force directories and files in webservers\n\n```\nroot@kali:~# dirsearch -h\nUsage: dirsearch.py [-u|--url] target [-e|--extensions] extensions [options]\n\nOptions:\n  --version             show program's version number and exit\n  -h, --help            show this help message and exit\n\n  Mandatory:\n    -u URL, --url=URL   Target URL(s), can use multiple flags\n    -l PATH, --url-file=PATH\n                        URL list file\n    --stdin             Read URL(s) from STDIN\n    --cidr=CIDR         Target CIDR\n    --raw=PATH          Load raw HTTP request from file (use `--scheme` flag\n                        to set the scheme)\n    -s SESSION_FILE, --session=SESSION_FILE\n                        Session file\n    --config=PATH       Full path to config file, see 'config.ini' for example\n                        (Default: config.ini)\n\n  Dictionary Settings:\n    -w WORDLISTS, --wordlists=WORDLISTS\n                        Customize wordlists (separated by commas)\n    -e EXTENSIONS, --extensions=EXTENSIONS\n                        Extension list separated by commas (e.g. php,asp)\n    -f, --force-extensions\n                        Add extensions to the end of every wordlist entry. By\n                        default dirsearch only replaces the %EXT% keyword with\n                        extensions\n    -O, --overwrite-extensions\n                        Overwrite other extensions in the wordlist with your\n                        extensions (selected via `-e`)\n    --exclude-extensions=EXTENSIONS\n                        Exclude extension list separated by commas (e.g.\n                        asp,jsp)\n    --remove-extensions\n                        Remove extensions in all paths (e.g. admin.php ->\n                        admin)\n    --prefixes=PREFIXES\n                        Add custom prefixes to all wordlist entries (separated\n                        by commas)\n    --suffixes=SUFFIXES\n                        Add custom suffixes to all wordlist entries, ignore\n                        directories (separated by commas)\n    -U, --uppercase     Uppercase wordlist\n    -L, --lowercase     Lowercase wordlist\n    -C, --capital       Capital wordlist\n\n  General Settings:\n    -t THREADS, --threads=THREADS\n                        Number of threads\n    -r, --recursive     Brute-force recursively\n    --deep-recursive    Perform recursive scan on every directory depth (e.g.\n                        api/users -> api/)\n    --force-recursive   Do recursive brute-force for every found path, not\n                        only directories\n    -R DEPTH, --max-recursion-depth=DEPTH\n                        Maximum recursion depth\n    --recursion-status=CODES\n                        Valid status codes to perform recursive scan, support\n                        ranges (separated by commas)\n    --subdirs=SUBDIRS   Scan sub-directories of the given URL[s] (separated by\n                        commas)\n    --exclude-subdirs=SUBDIRS\n                        Exclude the following subdirectories during recursive\n                        scan (separated by commas)\n    -i CODES, --include-status=CODES\n                        Include status codes, separated by commas, support\n                        ranges (e.g. 200,300-399)\n    -x CODES, --exclude-status=CODES\n                        Exclude status codes, separated by commas, support\n                        ranges (e.g. 301,500-599)\n    --exclude-sizes=SIZES\n                        Exclude responses by sizes, separated by commas (e.g.\n                        0B,4KB)\n    --exclude-text=TEXTS\n                        Exclude responses by text, can use multiple flags\n    --exclude-regex=REGEX\n                        Exclude responses by regular expression\n    --exclude-redirect=STRING\n                        Exclude responses if this regex (or text) matches\n                        redirect URL (e.g. '/index.html')\n    --exclude-response=PATH\n                        Exclude responses similar to response of this page,\n                        path as input (e.g. 404.html)\n    --skip-on-status=CODES\n                        Skip target whenever hit one of these status codes,\n                        separated by commas, support ranges\n    --min-response-size=LENGTH\n                        Minimum response length\n    --max-response-size=LENGTH\n                        Maximum response length\n    --max-time=SECONDS  Maximum runtime for the scan\n    --exit-on-error     Exit whenever an error occurs\n\n  Request Settings:\n    -m METHOD, --http-method=METHOD\n                        HTTP method (default: GET)\n    -d DATA, --data=DATA\n                        HTTP request data\n    --data-file=PATH    File contains HTTP request data\n    -H HEADERS, --header=HEADERS\n                        HTTP request header, can use multiple flags\n    --header-file=PATH  File contains HTTP request headers\n    -F, --follow-redirects\n                        Follow HTTP redirects\n    --random-agent      Choose a random User-Agent for each request\n    --auth=CREDENTIAL   Authentication credential (e.g. user:password or\n                        bearer token)\n    --auth-type=TYPE    Authentication type (basic, digest, bearer, ntlm, jwt,\n                        oauth2)\n    --cert-file=PATH    File contains client-side certificate\n    --key-file=PATH     File contains client-side certificate private key\n                        (unencrypted)\n    --user-agent=USER_AGENT\n    --cookie=COOKIE     \n\n  Connection Settings:\n    --timeout=TIMEOUT   Connection timeout\n    --delay=DELAY       Delay between requests\n    --proxy=PROXY       Proxy URL (HTTP/SOCKS), can use multiple flags\n    --proxy-file=PATH   File contains proxy servers\n    --proxy-auth=CREDENTIAL\n                        Proxy authentication credential\n    --replay-proxy=PROXY\n                        Proxy to replay with found paths\n    --tor               Use Tor network as proxy\n    --scheme=SCHEME     Scheme for raw request or if there is no scheme in the\n                        URL (Default: auto-detect)\n    --max-rate=RATE     Max requests per second\n    --retries=RETRIES   Number of retries for failed requests\n    --ip=IP             Server IP address\n\n  Advanced Settings:\n    --crawl             Crawl for new paths in responses\n\n  View Settings:\n    --full-url          Full URLs in the output (enabled automatically in\n                        quiet mode)\n    --redirects-history\n                        Show redirects history\n    --no-color          No colored output\n    -q, --quiet-mode    Quiet mode\n\n  Output Settings:\n    -o PATH, --output=PATH\n                        Output file\n    --format=FORMAT     Report format (Available: simple, plain, json, xml,\n                        md, csv, html, sqlite)\n    --log=PATH          Log file\n```\n\n---",
  "usage": "dirsearch -u [url] -e [extensions]",
  "flags": [
    {
      "flag": "-u",
      "desc": "Target URL"
    },
    {
      "flag": "-e",
      "desc": "Extensions separated by commas (php,html,js)"
    },
    {
      "flag": "-w",
      "desc": "Custom wordlist path"
    },
    {
      "flag": "-t",
      "desc": "Number of threads (default: 50)"
    },
    {
      "flag": "-x",
      "desc": "Exclude status codes (e.g. 403,404,500)"
    },
    {
      "flag": "--random-agent",
      "desc": "Use random User-Agent"
    },
    {
      "flag": "-r",
      "desc": "Recursive brute force"
    },
    {
      "flag": "--format",
      "desc": "Report format (simple, json, xml, csv)"
    }
  ],
  "example": "# Basic search with common extensions\ndirsearch -u http://target.com -e php,html,txt\n\n# Use custom wordlist and exclude status code 403\ndirsearch -u http://target.com -w common.txt -x 403,500\n\n# Recursive search with JSON output\ndirsearch -u http://target.com -r --format=json -o result.json"
};
