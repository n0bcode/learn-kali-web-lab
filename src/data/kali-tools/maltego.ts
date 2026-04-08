import { Tool } from "../../components/ToolCard";

export const maltegoTool: Tool = {
  "id": "maltego",
  "name": "maltego",
  "category": "Information Gathering",
  "difficulty": "Intermediate",
  "tags": [
    "recon",
    "scanning",
    "osint"
  ],
  "description": "Open source intelligence and forensics application Maltego is an open source intelligence and forensics\napplication. It will offer you timous mining and gathering\nof information as well as the representation of this\ninformation in a easy to understand format.",
  "kali_url": "https://www.kali.org/tools/maltego/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### maltego\n\n**Open source intelligence and forensics application**  \nMaltego is an open source intelligence and forensics\napplication. It will offer you timous mining and gathering\nof information as well as the representation of this\ninformation in a easy to understand format.\n\nThis package replaces previous packages matlegoce and casefile.\n\n**Installed size:** `298.91 MB`  \n**How to install:** `sudo apt install maltego`\n\nDependencies:\n\n* default-jre\n* java-wrappers\n\n##### maltego\n\n```\nroot@kali:~# maltego -h\n./../platform/lib/nbexec: WARNING: environment variable DISPLAY is not set\nModule reload options:\n  --reload /path/to/module.jar  install or reinstall a module JAR file\n\nAdditional module options:\n  -p, --automationPort <arg> \n  -m, --machine <arg>        \n  -h, --hub <arg>            \n  -o, --open <arg1>...<argN> \n  --v3ProtocolDisabled       \n  -s, --serverHttpAllowed    \n  -i, --import <arg>         \n  -z, --cloudDebug <arg>     \n  -c, --cloud <arg>          \n  -s, --serverHttpAllowed    \n  -u, --updates <arg>        \n\nCore options:\n  --laf <LaF classname> use given LookAndFeel class instead of the default\n  --fontsize <size>     set the base font size of the user interface, in points\n  --locale <language[:country[:variant]]> use specified locale\n  --userdir <path>      use specified directory to store user settings\n  --cachedir <path>     use specified directory to store user cache, must be different from userdir\n  --nosplash            do not show the splash screen\n```\n\n---"
};
