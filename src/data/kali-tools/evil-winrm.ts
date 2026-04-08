import { Tool } from "../../components/ToolCard";

export const evilWinrmTool: Tool = {
  "id": "evil-winrm",
  "name": "evil-winrm",
  "category": "Password Attacks",
  "difficulty": "Intermediate",
  "tags": [
    "cracking",
    "brute-force",
    "hash"
  ],
  "description": "Ultimate WinRM shell for hacking/pentesting This package contains the ultimate WinRM shell for hacking/pentesting.",
  "kali_url": "https://www.kali.org/tools/evil-winrm/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### evil-winrm\n\n**Ultimate WinRM shell for hacking/pentesting**  \nThis package contains the ultimate WinRM shell for hacking/pentesting.\n\nWinRM (Windows Remote Management) is the Microsoft implementation of\nWS-Management Protocol. A standard SOAP based protocol that allows hardware\nand operating systems from different vendors to interoperate. Microsoft\nincluded it in their Operating Systems in order to make life easier to system\nadministrators.\n\nThis program can be used on any Microsoft Windows Servers with this feature\nenabled (usually at port 5985), of course only if you have credentials and\npermissions to use it. So it could be used in a post-exploitation\nhacking/pentesting phase. The purpose of this program is to provide nice and\neasy-to-use features for hacking. It can be used with legitimate purposes by\nsystem administrators as well but the most of its features are focused on\nhacking/pentesting stuff.\n\nIt is using PSRP (Powershell Remoting Protocol) for initializing runspace\npools as well as creating and processing pipelines.\n\n**Installed size:** `172 KB`  \n**How to install:** `sudo apt install evil-winrm`\n\nDependencies:\n\n* ruby\n* ruby-benchmark\n* ruby-csv\n* ruby-fileutils\n* ruby-logger\n* ruby-stringio\n* ruby-syslog\n* ruby-winrm\n* ruby-winrm-fs\n\n##### evil-winrm\n\n```\nroot@kali:~# evil-winrm -h\n                                        \nEvil-WinRM shell v3.7\n\nUsage: evil-winrm -i IP -u USER [-s SCRIPTS_PATH] [-e EXES_PATH] [-P PORT] [-a USERAGENT] [-p PASS] [-H HASH] [-U URL] [-S] [-c PUBLIC_KEY_PATH ] [-k PRIVATE_KEY_PATH ] [-r REALM] [--spn SPN_PREFIX] [-l]\n    -S, --ssl                        Enable ssl\n    -a, --user-agent USERAGENT       Specify connection user-agent (default Microsoft WinRM Client)\n    -c, --pub-key PUBLIC_KEY_PATH    Local path to public key certificate\n    -k, --priv-key PRIVATE_KEY_PATH  Local path to private key certificate\n    -r, --realm DOMAIN               Kerberos auth, it has to be set also in /etc/krb5.conf file using this format -> CONTOSO.COM = { kdc = fooserver.contoso.com }\n    -s, --scripts PS_SCRIPTS_PATH    Powershell scripts local path\n        --spn SPN_PREFIX             SPN prefix for Kerberos auth (default HTTP)\n    -e, --executables EXES_PATH      C# executables local path\n    -i, --ip IP                      Remote host IP or hostname. FQDN for Kerberos auth (required)\n    -U, --url URL                    Remote url endpoint (default /wsman)\n    -u, --user USER                  Username (required if not using kerberos)\n    -p, --password PASS              Password\n    -H, --hash HASH                  NTHash\n    -P, --port PORT                  Remote host port (default 5985)\n    -V, --version                    Show version\n    -n, --no-colors                  Disable colors\n    -N, --no-rpath-completion        Disable remote path completion\n    -l, --log                        Log the WinRM session\n    -h, --help                       Display this help message\n```\n\n---"
};
