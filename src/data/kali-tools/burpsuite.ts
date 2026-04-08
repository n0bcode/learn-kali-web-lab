import { Tool } from "../../components/ToolCard";

export const burpsuiteTool: Tool = {
  "id": "burpsuite",
  "name": "burpsuite",
  "category": "Web Application Analysis",
  "difficulty": "Intermediate",
  "tags": [
    "web",
    "fuzzing",
    "proxy"
  ],
  "description": "Platform for security testing of web applications Burp Suite is an integrated platform for performing security\ntesting of web applications. Its various tools work seamlessly\ntogether to support the entire testing process, from initial\nmapping and analysis of an application’s attack surface,\nthrough to finding and exploiting security vulnerabilities.",
  "kali_url": "https://www.kali.org/tools/burpsuite/",
  "commands": [
    "burpsuite"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## Screenshots\n\n```\nburpsuite\n```\n\n[![burpsuite](images/burpsuite.png)](https://www.kali.org/tools/burpsuite/images/burpsuite.png)\n\n---\n\n# Packages and Binaries:\n\n### burpsuite\n\n**Platform for security testing of web applications**  \nBurp Suite is an integrated platform for performing security\ntesting of web applications. Its various tools work seamlessly\ntogether to support the entire testing process, from initial\nmapping and analysis of an application’s attack surface,\nthrough to finding and exploiting security vulnerabilities.\n\nBurp gives you full control, letting you combine advanced\nmanual techniques with state-of-the-art automation, to make\nyour work faster, more effective, and more fun.\n\n**Installed size:** `305.24 MB`  \n**How to install:** `sudo apt install burpsuite`\n\nDependencies:\n\n* default-jre\n* java-wrappers\n\n##### burpsuite\n\n```\nroot@kali:~# burpsuite --help\nUsage:\n--help                            Print this message\n--version                         Print version details\n--disable-extensions              Prevent loading of extensions on startup\n--diagnostics                     Print diagnostic information\n--use-defaults                    Start with default settings\n--collaborator-server             Run in Collaborator server mode\n--collaborator-config             Specify Collaborator server configuration file; defaults to collaborator.config\n--data-dir                        Specify data directory\n--project-file                    Open the specified project file; this will be created as a new project if the file does not exist\n--developer-extension-class-name  Fully qualified name of locally-developed extension class; extension will be loaded from the classpath\n--config-file                     Load the specified project configuration file(s); this option may be repeated to load multiple files\n--user-config-file                Load the specified user configuration file(s); this option may be repeated to load multiple files\n--auto-repair                     Automatically repair a corrupted project file specified by the --project-file option\n--unpause-spider-and-scanner      Do not pause the Spider and Scanner when opening an existing project\n--disable-auto-update             Suppress auto update behavior\n```\n\n---"
};
