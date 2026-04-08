import { Tool } from "../../components/ToolCard";

export const sqlsusTool: Tool = {
  "id": "sqlsus",
  "name": "sqlsus",
  "category": "Vulnerability Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "vuln-scan",
    "assessment"
  ],
  "description": "MySQL injection tool sqlsus is an open source MySQL injection and takeover tool,\nwritten in perl.\nVia a command line interface, you can retrieve the\ndatabase(s) structure, inject your own SQL queries (even\ncomplex ones), download files from the web server, crawl\nthe website for writable directories, upload and control a\nbackdoor, clone the database(s), and much more…\nWhenever relevant, sqlsus will mimic a MySQL console output.",
  "kali_url": "https://www.kali.org/tools/sqlsus/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## sqlsus Usage Example\n\nGenerate a configuration file for the scan (`-g sqlsus.cfg`):\n\n```\nroot@kali:~# sqlsus -g sqlsus.cfg\n\n              sqlsus version 0.7.2\n\n  Copyright (c) 2008-2011 Jérémy Ruffet (sativouf)\n\n[+] Configuration successfully saved to sqlsus.cfg\nroot@kali:~# nano sqlsus.cfg\n```\n\n```\nroot@kali:~# sqlsus sqlsus.cfg\n\n              sqlsus version 0.7.2\n\n  Copyright (c) 2008-2011 Jérémy Ruffet (sativouf)\n\n[+] Session \"192.168.1.25\" created\nsqlsus> start\n```\n\n---\n\n# Packages and Binaries:\n\n### sqlsus\n\n**MySQL injection tool**  \nsqlsus is an open source MySQL injection and takeover tool,\nwritten in perl.\nVia a command line interface, you can retrieve the\ndatabase(s) structure, inject your own SQL queries (even\ncomplex ones), download files from the web server, crawl\nthe website for writable directories, upload and control a\nbackdoor, clone the database(s), and much more…\nWhenever relevant, sqlsus will mimic a MySQL console output.\n\n**Installed size:** `156 KB`  \n**How to install:** `sudo apt install sqlsus`\n\nDependencies:\n\n* libdbd-sqlite3-perl\n* libhtml-linkextractor-perl\n* liblwp-protocol-socks-perl\n* libterm-readline-gnu-perl\n* libwww-perl\n* perl\n* sqlite3\n\n##### sqlsus\n\n---"
};
