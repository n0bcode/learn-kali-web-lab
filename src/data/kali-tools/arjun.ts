import { Tool } from "../../components/ToolCard";

export const arjunTool: Tool = {
  "id": "arjun",
  "name": "arjun",
  "category": "Web Application Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "web",
    "fuzzing",
    "proxy"
  ],
  "description": "HTTP parameter discovery suite This package can find query parameters for URL endpoints.",
  "kali_url": "https://www.kali.org/tools/arjun/",
  "commands": [
    "http://api.example.com/v1/userinfo?id=751634589"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### arjun\n\n**HTTP parameter discovery suite**  \nThis package can find query parameters for URL endpoints.\n\nWeb applications use parameters (or queries) to accept user input, take the\nfollowing example into consideration.\n\n```\nhttp://api.example.com/v1/userinfo?id=751634589\n```\n\nThis URL seems to load user information for a specific user id, but what if\nthere exists a parameter named admin which when set to True makes the endpoint\nprovide more information about the user?\nThis is what Arjun does, it finds valid HTTP parameters with a huge default\ndictionary of 25,890 parameter names.\nIt takes less than 10 seconds to go through this huge list while making just\n50-60 requests to the target.\n\nSome features:\n\n* Supports GET/POST/POST-JSON/POST-XML requests;\n* Automatically handles rate limits and timeouts;\n* Export results to: BurpSuite, text or JSON file;\n* Import targets from: BurpSuite, text file or a raw request file;\n* Can passively extract parameters from JS or 3 external sources.\n\nArjun is useful for penetration testing (PENTEST) and network security\nanalysis, serving as OSINT.\n\n**Installed size:** `348 KB`  \n**How to install:** `sudo apt install arjun`\n\nDependencies:\n\n* python3\n* python3-dicttoxml\n* python3-ratelimit\n* python3-requests\n\n##### arjun\n\nHTTP parameter discovery suite\n\n```\nroot@kali:~# arjun -h\nusage: arjun [-h] [-u URL] [-o JSON_FILE] [-oT TEXT_FILE] [-oB [BURP_PROXY]]\n             [-d DELAY] [-t THREADS] [-w WORDLIST] [-m METHOD]\n             [-i [IMPORT_FILE]] [-T TIMEOUT] [-c CHUNKS] [-q]\n             [--rate-limit RATE_LIMIT] [--headers [HEADERS]]\n             [--passive [PASSIVE]] [--stable] [--include INCLUDE]\n             [--disable-redirects] [--casing CASING]\n\noptions:\n  -h, --help            show this help message and exit\n  -u URL                Target URL\n  -o, -oJ JSON_FILE     Path for json output file.\n  -oT TEXT_FILE         Path for text output file.\n  -oB [BURP_PROXY]      Output to Burp Suite Proxy. Default is 127.0.0.1:8080.\n  -d DELAY              Delay between requests in seconds. (default: 0)\n  -t THREADS            Number of concurrent threads. (default: 5)\n  -w WORDLIST           Wordlist file path. (default: {arjundir}/db/large.txt)\n  -m METHOD             Request method to use: GET/POST/XML/JSON. (default:\n                        GET)\n  -i [IMPORT_FILE]      Import target URLs from file.\n  -T TIMEOUT            HTTP request timeout in seconds. (default: 15)\n  -c CHUNKS             Chunk size. The number of parameters to be sent at\n                        once\n  -q                    Quiet mode. No output.\n  --rate-limit RATE_LIMIT\n                        Max number of requests to be sent out per second\n                        (default: 9999)\n  --headers [HEADERS]   Add headers. Separate multiple headers with a new\n                        line.\n  --passive [PASSIVE]   Collect parameter names from passive sources like\n                        wayback, commoncrawl and otx.\n  --stable              Prefer stability over speed.\n  --include INCLUDE     Include this data in every request.\n  --disable-redirects   disable redirects\n  --casing CASING       casing style for params e.g. like_this, likeThis,\n                        likethis\n```\n\n---"
};
