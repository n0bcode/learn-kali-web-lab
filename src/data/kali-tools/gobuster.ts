import { Tool } from "../../components/ToolCard";

export const gobusterTool: Tool = {
  "id": "gobuster",
  "name": "gobuster",
  "category": "Web Application Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "web",
    "fuzzing",
    "proxy"
  ],
  "description": "Tool brute-force để tìm URIs (directories, files), DNS subdomains, Virtual Host names, và Amazon S3 buckets.",
  "kali_url": "https://www.kali.org/tools/gobuster/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### gobuster\n\n**High-performance discovery tool for directories, DNS and cloud storage**  \nGobuster is a high-performance tool used to brute-force and discover:\n\n* URIs (directories and files) in web sites\n* DNS subdomains (with wildcard support)\n* Virtual Host names on target web servers\n* Open Amazon S3 and Google Cloud Storage (GCS) buckets\n* Open TFTP servers\n* Custom fuzzing with customizable parameters\n\nGobuster is designed for penetration testers, security professionals,\nand forensics experts to perform security assessments and reconnaissance.\n\n**Installed size:** `9.17 MB`  \n**How to install:** `sudo apt install gobuster`\n\nDependencies:\n\n* libc6\n\n##### gobuster\n\nDirectory/file, DNS and virtual host brute-forcing tool written in Go\n\n```\nroot@kali:~# gobuster -h\nNAME:\n   gobuster - the tool you love\n\nUSAGE:\n   gobuster command [command options]\n\nVERSION:\n   3.8.2\n\nAUTHORS:\n   Christian Mehlmauer (@firefart)\n   OJ Reeves (@TheColonial)\n\nCOMMANDS:\n   dir      Uses directory/file enumeration mode\n   vhost    Uses VHOST enumeration mode (you most probably want to use the IP address as the URL parameter)\n   dns      Uses DNS subdomain enumeration mode\n   fuzz     Uses fuzzing mode. Replaces the keyword FUZZ in the URL, Headers and the request body\n   tftp     Uses TFTP enumeration mode\n   s3       Uses aws bucket enumeration mode\n   gcs      Uses gcs bucket enumeration mode\n   help, h  Shows a list of commands or help for one command\n\nGLOBAL OPTIONS:\n   --help, -h     show help\n   --version, -v  print the version\n```\n\n---",
  "usage": "gobuster [mode] -u [url] -w [wordlist]",
  "flags": [
    {
      "flag": "dir",
      "desc": "Directory/file brute-force mode"
    },
    {
      "flag": "dns",
      "desc": "DNS subdomain brute-force mode"
    },
    {
      "flag": "vhost",
      "desc": "Virtual host brute-force mode"
    },
    {
      "flag": "-u",
      "desc": "Target URL"
    },
    {
      "flag": "-w",
      "desc": "Path to wordlist"
    },
    {
      "flag": "-x",
      "desc": "File extension(s) to search for"
    },
    {
      "flag": "-t",
      "desc": "Number of concurrent threads"
    },
    {
      "flag": "-s",
      "desc": "Positive status codes"
    },
    {
      "flag": "-k",
      "desc": "Skip TLS certificate verification"
    }
  ],
  "example": "# Directory brute-force\ngobuster dir -u http://target.com -w /usr/share/wordlists/dirb/common.txt\n\n# Với file extensions\ngobuster dir -u http://target.com -w /usr/share/wordlists/dirb/common.txt -x php,html,txt\n\n# DNS subdomain enumeration\ngobuster dns -d target.com -w /usr/share/wordlists/subdomains.txt"
};
