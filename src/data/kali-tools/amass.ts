import { Tool } from "../../components/ToolCard";

export const amassTool: Tool = {
  "id": "amass",
  "name": "amass",
  "category": "Information Gathering",
  "difficulty": "Intermediate",
  "tags": [
    "recon",
    "scanning",
    "osint"
  ],
  "description": "Công cụ ánh xạ mạng (Network mapping) và thu thập tài sản đối ngoại (external asset discovery) chuyên sâu sử dụng OSINT.",
  "kali_url": "https://www.kali.org/tools/amass/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### amass\n\n**In-depth DNS Enumeration and Network Mapping**  \nThis package contains a tool to help information security professionals\nperform network mapping of attack surfaces and perform external asset\ndiscovery using open source information gathering and active reconnaissance\ntechniques.\n\nInformation Gathering Techniques Used:\n- DNS: Basic enumeration, Brute forcing (upon request), Reverse DNS\nsweeping, Subdomain name alterations/permutations, Zone transfers (upon\nrequest)\n- Scraping: Ask, Baidu, Bing, DNSDumpster, DNSTable, Dogpile, Exalead,\nGoogle, HackerOne, IPv4Info, Netcraft, PTRArchive, Riddler, SiteDossier,\nViewDNS, Yahoo\n- Certificates: Active pulls (upon request), Censys, CertSpotter, Crtsh,\nEntrust, GoogleCT\n- APIs: AlienVault, BinaryEdge, BufferOver, CIRCL, CommonCrawl, DNSDB,\nHackerTarget, Mnemonic, NetworksDB, PassiveTotal, RADb, Robtex,\nSecurityTrails, ShadowServer, Shodan, Spyse (CertDB & FindSubdomains),\nSublist3rAPI, TeamCymru, ThreatCrowd, Twitter, Umbrella, URLScan,\nVirusTotal\n- Web Archives: ArchiveIt, ArchiveToday, Arquivo, LoCArchive,\nOpenUKArchive, UKGovArchive, Wayback\n\nThis package contains the command amass.\n\n**Installed size:** `30.26 MB`  \n**How to install:** `sudo apt install amass`\n\nDependencies:\n\n* libc6\n* libpostal1\n* sudo\n\n##### amass\n\n```\nroot@kali:~# amass -h\nERR   Could not find parser model file of known type\n   at address_parser_load (address_parser.c:215) errno: No such file or directory\nERR   Error loading address parser module, dir=(null)\n   at libpostal_setup_parser_datadir (libpostal.c:447) errno: No such file or directory\n\n        .+++:.            :                             .+++.\n      +W@@@@@@8        &+W@#               o8W8:      +W@@@@@@#.   oW@@@W#+\n     &@#+   .o@##.    .@@@[email protected]@@o       :@@#&W8o    .@#:  .:oW+  .@#+++&#&\n    +@&        &@&     #@8 +@W@&8@+     :@W.   +@8   +@:          .@8\n    8@          @@     8@o  8@8  WW    .@W      W@+  .@W.          o@#:\n    WW          &@o    &@:  o@+  o@+   #@.      8@o   +W@#+.        +W@8:\n    #@          :@W    &@+  &@+   @8  :@o       o@o     oW@@W+        oW@8\n    o@+          @@&   &@+  &@+   #@  &@.      .W@W       .+#@&         o@W.\n     WW         +@W@8. &@+  :&    o@+ #@      :@W&@&         &@:  ..     :@o\n     :@W:      o@# +Wo &@+        :W: +@W&o++o@W. &@&  8@#o+&@W.  #@:    o@+\n      :W@@WWWW@@8       +              :&W@@@@&    &W  .o#@@W&.   :W@WWW@@&\n        +o&&&&+.                                                    +oooo.\n\n                                                                      v5.0.0\n                                           OWASP Amass Project - @owaspamass\n                         In-depth Attack Surface Mapping and Asset Discovery\n\nUsage: amass [assoc|engine|enum|subs|track|viz] [options]\n\n  -h\tShow the program usage message\n  -help\n    \tShow the program usage message\n  -version\n    \tPrint the Amass version number\n\nSubcommands: \n\n\tassoc\tQuery the OAM along the walk defined by the triples\n\tengine\tRun the Amass collection engine to populate the OAM database\n\tenum \tInterface with the engine that performs enumerations\n\tsubs \tAnalyze and present discovered subdomains and associated data\n\ttrack\tAnalyze OAM data to identify newly discovered assets\n\tviz  \tAnalyze OAM data to generate graph visualizations\n```\n\n---",
  "usage": "amass enum [options] -d [domain]",
  "flags": [
    {
      "flag": "enum",
      "desc": "Thực hiện quá trình thu thập thông tin"
    },
    {
      "flag": "-d",
      "desc": "Domain mục tiêu"
    },
    {
      "flag": "-active",
      "desc": "Kích hoạt phương pháp active methods"
    },
    {
      "flag": "-src",
      "desc": "Hiển thị nguồn dữ liệu"
    },
    {
      "flag": "-ip",
      "desc": "Hiển thị địa chỉ IP"
    }
  ],
  "example": "# Thu thập subdomain cơ bản\namass enum -d target.com\n\n# Thu thập chi tiết với các phương pháp active\namass enum -active -d target.com -src -ip"
};
