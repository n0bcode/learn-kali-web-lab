import { Tool } from "../../components/ToolCard";

export const tcpdumpTool: Tool = {
  "id": "tcpdump",
  "name": "tcpdump",
  "category": "Sniffing & Spoofing",
  "difficulty": "Intermediate",
  "tags": [
    "network",
    "sniffing",
    "pcap",
    "mitm"
  ],
  "description": "Command-line network traffic analyzer This program allows you to dump the traffic on a network. tcpdump\nis able to examine IPv4, ICMPv4, IPv6, ICMPv6, UDP, TCP, SNMP, AFS\nBGP, RIP, PIM, DVMRP, IGMP, SMB, OSPF, NFS and many other packet\ntypes.",
  "kali_url": "https://www.kali.org/tools/tcpdump/",
  "commands": [],
  "common_with": [],
  "related_vulnerabilities": [],
  "details_markdown": "### tcpdump\n\n**Command-line network traffic analyzer**  \nThis program allows you to dump the traffic on a network. tcpdump\nis able to examine IPv4, ICMPv4, IPv6, ICMPv6, UDP, TCP, SNMP, AFS\nBGP, RIP, PIM, DVMRP, IGMP, SMB, OSPF, NFS and many other packet\ntypes.\n\nIt can be used to print out the headers of packets on a network\ninterface, filter packets that match a certain expression. You can\nuse this tool to track down network problems, to detect attacks\nor to monitor network activities.\n\n**Installed size:** `1.31 MB`  \n**How to install:** `sudo apt install tcpdump`\n\nDependencies:\n\n* libc6\n* libpcap0.8t64\n* libssl3t64\n* systemd | systemd-standalone-sysusers | systemd-sysusers\n\n##### tcpdump\n\nDump traffic on a network\n\n```\nroot@kali:~# tcpdump -h\ntcpdump version 4.99.6\nlibpcap version 1.10.6 (64-bit time_t, with TPACKET_V3)\nOpenSSL 3.5.5 27 Jan 2026\n64-bit build, 64-bit time_t\nUsage: tcpdump [-AbdDefghHIJKlLnNOpqStuUvxX#] [ -B size ] [ -c count ] [--count]\n\t\t[ -C file_size ] [ -E algo:secret ] [ -F file ] [ -G seconds ]\n\t\t[ -i interface ] [ --immediate-mode ] [ -j tstamptype ]\n\t\t[ -M secret ] [ --number ] [ --print ] [ -Q in|out|inout ]\n\t\t[ -r file ] [ -s snaplen ] [ -T type ] [ --version ]\n\t\t[ -V file ] [ -w file ] [ -W filecount ] [ -y datalinktype ]\n\t\t[ --time-stamp-precision precision ] [ --micro ] [ --nano ]\n\t\t[ -z postrotate-command ] [ -Z user ] [ expression ]\n```\n\n---"
};
