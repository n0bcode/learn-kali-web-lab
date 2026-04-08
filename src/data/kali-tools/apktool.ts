import { Tool } from "../../components/ToolCard";

export const apktoolTool: Tool = {
  "id": "apktool",
  "name": "apktool",
  "category": "Reverse Engineering & Exploitation",
  "difficulty": "Advanced",
  "tags": [
    "re",
    "exploit",
    "post-exploitation"
  ],
  "description": "Tool for reverse engineering Android apk files A tool for reverse engineering 3rd party, closed, binary Android apps. It can\ndecode resources to nearly original form and rebuild them after making some\nmodifications; it makes possible to debug smali code step by step. Also it\nmakes working with an app easier because of project-like file structure and\nautomation of some repetitive tasks like building apk.",
  "kali_url": "https://www.kali.org/tools/apktool/",
  "commands": [
    "d",
    "/root/SdkControllerApp.apk)"
  ],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "## apktool Usage Example\n\nUse debug mode (`d`) to decode the given apk file (`/root/SdkControllerApp.apk)`:\n\n```\nroot@kali:~# apktool d Facebook\\ Lite_v121.0.0.8.97_apkpure.com.apk\nI: Using Apktool 2.3.4-dirty on Facebook Lite_v121.0.0.8.97_apkpure.com.apk\nI: Loading resource table...\nI: Decoding AndroidManifest.xml with resources...\nI: Loading resource table from file: /root/.local/share/apktool/framework/1.apk\nI: Regular manifest package...\nI: Decoding file-resources...\nI: Decoding values */* XMLs...\nI: Baksmaling classes.dex...\nI: Copying assets and libs...\nI: Copying unknown files...\nI: Copying original files...\n```\n\n---\n\n# Packages and Binaries:\n\n### apktool\n\n**Tool for reverse engineering Android apk files**  \nA tool for reverse engineering 3rd party, closed, binary Android apps. It can\ndecode resources to nearly original form and rebuild them after making some\nmodifications; it makes possible to debug smali code step by step. Also it\nmakes working with an app easier because of project-like file structure and\nautomation of some repetitive tasks like building apk.\n\n**Installed size:** `269 KB`  \n**How to install:** `sudo apt install apktool`\n\nDependencies:\n\n* aapt\n* android-framework-res\n* default-jre-headless | java8-runtime-headless\n* libantlr3-runtime-java\n* libcommons-cli-java\n* libcommons-io-java\n* libcommons-lang3-java\n* libcommons-text-java\n* libguava-java\n* libsmali-java\n* libstringtemplate-java\n* libxmlunit-java\n* libxpp3-java\n* libyaml-snake-java\n\n##### apktool\n\nTool for reverse engineering Android apk files\n\n```\nroot@kali:~# apktool -h\nApktool v2.7.0-dirty - a tool for reengineering Android apk files\nwith smali v2.5.2.git2771eae-debian and baksmali v2.5.2.git2771eae-debian\nCopyright 2010 Ryszard Wi?niewski <[email protected]>\nCopyright 2010 Connor Tumbleson <[email protected]>\n\nusage: apktool\n -advance,--advanced   prints advance information.\n -version,--version    prints the version then exits\nusage: apktool if|install-framework [options] <framework.apk>\n -p,--frame-path <dir>   Stores framework files into <dir>.\n -t,--tag <tag>          Tag frameworks using <tag>.\nusage: apktool d[ecode] [options] <file_apk>\n -f,--force              Force delete destination directory.\n -o,--output <dir>       The name of folder that gets written. Default is apk.out\n -p,--frame-path <dir>   Uses framework files located in <dir>.\n -r,--no-res             Do not decode resources.\n -s,--no-src             Do not decode sources.\n -t,--frame-tag <tag>    Uses framework files tagged by <tag>.\nusage: apktool b[uild] [options] <app_path>\n -f,--force-all          Skip changes detection and build all files.\n -o,--output <dir>       The name of apk that gets written. Default is dist/name.apk\n -p,--frame-path <dir>   Uses framework files located in <dir>.\n\nFor additional info, see: https://ibotpeaches.github.io/Apktool/ \nFor smali/baksmali info, see: https://github.com/JesusFreke/smali\n```\n\n---"
};
