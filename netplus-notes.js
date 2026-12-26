// Revision notes for each Network+ (N10-009) objective.
// One block per line: "- " is a bullet, "# " a small heading, "a | b" a table row
// (the first row of a table is its header), anything else a paragraph. **bold** works.
const NP_DOMAINS = [
  { id: "1", name: "Networking Concepts", weight: 23 },
  { id: "2", name: "Network Implementation", weight: 20 },
  { id: "3", name: "Network Operations", weight: 19 },
  { id: "4", name: "Network Security", weight: 14 },
  { id: "5", name: "Network Troubleshooting", weight: 24 },
];
const NP_NOTES = {
"1.1": ["OSI model", `
Layer | Data | What lives there
7 Application | Data | HTTP, DNS, SMTP
6 Presentation | Data | Encryption, compression, formats
5 Session | Data | Opening and closing conversations
4 Transport | Segment | TCP, UDP, ports
3 Network | Packet | IP, ICMP, routers
2 Data Link | Frame | MAC addresses, switches, VLANs
1 Physical | Bits | Cables, connectors, hubs, radio
- Bottom to top: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way.
- **Encapsulation:** each layer adds a header on the way down. The receiver removes them on the way up.
- In exam faults, work out the layer first. A working ping clears layers 1 to 3.
`],
"1.2": ["Appliances and functions", `
Device | Job
Router | Joins networks by IP (layer 3)
Switch | Joins devices by MAC (layer 2). A layer 3 switch can also route
Firewall | Allows or blocks traffic by rule. Next-gen ones understand apps
IDS / IPS | IDS alerts. IPS sits inline and blocks
Load balancer | Shares requests between servers
Proxy | Makes requests for clients, with caching and filtering
NAS / SAN | NAS shares files. SAN gives servers raw block storage
AP / controller | Wi-Fi access, and the box that manages many APs
- **CDN:** content copied close to users.
- **VPN:** an encrypted tunnel over an untrusted network.
- **QoS:** decides who goes first when a link is busy.
- **TTL:** drops by 1 at each router. At 0 the packet is thrown away.
`],
"1.3": ["Cloud concepts", `
Model | You manage | Example
SaaS | Just your data and users | Microsoft 365
PaaS | Your app | A managed web app platform
IaaS | OS and everything above it | Virtual machines
- **Deployment:** public, private, hybrid (both together), community.
- **VPC:** your private network inside a public cloud.
- **Internet gateway:** traffic both ways. **NAT gateway:** outbound only, for private machines.
- **Security groups and lists:** firewall rules for cloud resources.
- **Getting there:** VPN is cheap over the internet. Direct Connect is a private line with steady speed.
- **Scalability** is being able to grow. **Elasticity** is doing it automatically, both ways.
- **Multitenancy:** customers share hardware but stay separate.
- **NFV:** routers and firewalls as software on normal servers.
`],
"1.4": ["Ports, protocols and traffic", `
Port | Protocol | Transport
20, 21 | FTP data, control | TCP
22 | SSH, SFTP | TCP
23 | Telnet | TCP
25 | SMTP | TCP
53 | DNS | UDP, TCP
67, 68 | DHCP server, client | UDP
69 | TFTP | UDP
80 | HTTP | TCP
123 | NTP | UDP
161, 162 | SNMP, traps | UDP
389 | LDAP | TCP
443 | HTTPS | TCP
445 | SMB | TCP
514 | Syslog | UDP
587 | SMTPS | TCP
636 | LDAPS | TCP
1433 | SQL Server | TCP
3389 | RDP | TCP
5060, 5061 | SIP, SIP over TLS | UDP, TCP
# IP protocols
- **ICMP:** ping and errors. **GRE:** tunnels with no encryption.
- **IPsec:** AH authenticates, ESP encrypts, IKE agrees the keys.
- **TCP** is reliable with a handshake. **UDP** is quick with no guarantee.
# Traffic types
- **Unicast** one to one. **Multicast** to a group. **Broadcast** to all on the subnet. **Anycast** to the nearest.
`],
"1.5": ["Cables, connectors, transceivers", `
Copper | Speed | Distance
Cat 5e | 1 Gb/s | 100 m
Cat 6 | 10 Gb/s | About 55 m (1 Gb/s to 100 m)
Cat 6a | 10 Gb/s | 100 m
Cat 8 | 40 Gb/s | About 30 m
# Fibre
- **Single-mode:** small core, laser, many kilometres.
- **Multimode:** bigger core, shorter runs, cheaper optics.
Connector | Remember it as
LC | Little, with a latch. Used on SFPs
SC | Square, push-pull
ST | Stick and twist
MPO | Many fibres in one plug
RJ45 / RJ11 | Ethernet / phone
F-type / BNC | Screws on / twists on coax
- **Transceivers:** SFP 1 Gb/s, SFP+ 10 Gb/s, QSFP+ 40 Gb/s (four lanes). Both ends must match.
- **DAC / twinax:** short, fast copper links inside racks.
- **Plenum** cable goes in air spaces, because it gives off less toxic smoke.
- **Standards:** 802.3 is wired, 802.11 is Wi-Fi. Satellite has high latency.
`],
"1.6": ["Topologies and architectures", `
Topology | Good | Bad
Star | Simple. One cable fails, one user affected | Centre is a single point of failure
Mesh | Very resilient | Costly. Full mesh needs n(n-1)/2 links
Hub and spoke | Cheap WAN | Branch traffic goes through the hub
Point-to-point | Direct | Joins only two places
Spine and leaf | Same low delay between any two servers | Lots of links
- **Three-tier:** core (fast backbone), distribution (routing and policy), access (devices plug in).
- **Collapsed core:** core and distribution in one, for smaller sites.
- **North-south** traffic goes in and out of the data centre. **East-west** stays inside, server to server.
`],
"1.7": ["IPv4 and subnetting", `
Prefix | Mask (last part) | Block | Usable
/24 | 0 | 256 | 254
/25 | 128 | 128 | 126
/26 | 192 | 64 | 62
/27 | 224 | 32 | 30
/28 | 240 | 16 | 14
/29 | 248 | 8 | 6
/30 | 252 | 4 | 2
# Subnetting in 4 steps
- **1.** Block size = 256 minus the mask number.
- **2.** Count up in blocks from 0. The one at or just below your host is the **network address**.
- **3.** The next block minus 1 is the **broadcast**.
- **4.** Everything between is usable.
Example: 192.168.1.77/27. Block is 32, so 0, 32, **64**, 96. Network .64, broadcast .95, hosts .65 to .94.
For /16 to /23, do the same in the third part: /20 is 255.255.240.0, with blocks of 16.
# Special ranges
- **Private (RFC 1918):** 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
- **APIPA:** 169.254.0.0/16, meaning no DHCP. **Loopback:** 127.0.0.0/8.
- **Classes by first number:** A 1-126, B 128-191, C 192-223, D 224-239 (multicast), E 240+ (experimental).
- **VLSM** uses different subnet sizes. **CIDR** is the /24 style of writing them.
`],
"1.8": ["Modern networks and IPv6", `
- **SDN:** a central controller makes decisions, devices just forward.
- **SD-WAN:** picks the best link per app over several connections.
- **VXLAN:** layer 2 networks carried over layer 3, with about 16 million IDs.
- **DCI:** links between data centres.
- **Zero trust:** never trust, always verify. Least privilege for every request.
- **SASE:** SD-WAN plus cloud security. **SSE** is just the security part.
- **Infrastructure as code:** config in files, with version control. Reduces drift.
# IPv6
- 128 bits, written in hex. Drop leading zeros, and use :: **once**.
Prefix | Meaning
2000::/3 | Global (public)
fe80::/10 | Link-local, on every interface
fc00::/7 | Unique local (private)
ff00::/8 | Multicast
::1 | Loopback
- **Moving over:** dual stack runs both, tunnelling wraps v6 in v4, NAT64 translates.
`],
"2.1": ["Routing", `
# How a router chooses
- **1.** Longest prefix match. A /24 beats a /8.
- **2.** Lowest administrative distance (how trusted the source is).
- **3.** Lowest metric (how good the path is).
Source | Cisco distance
Connected | 0
Static | 1
External BGP | 20
EIGRP | 90
OSPF | 110
RIP | 120
- **OSPF:** link-state, uses cost, inside one organisation.
- **EIGRP:** advanced distance-vector, from Cisco.
- **BGP:** joins networks across the internet.
- **Static:** simple and predictable, but doesn't adapt. Default route is 0.0.0.0/0.
- **NAT** swaps private and public addresses. **PAT** shares one public IP using ports.
- **FHRP** (HSRP, VRRP): routers share a virtual IP so the gateway survives a failure.
- **Subinterfaces:** one router port routing for several VLANs (router-on-a-stick).
`],
"2.2": ["Switching", `
- **VLAN:** a separate broadcast domain on the same switch. Needs a router or layer 3 switch to talk to others.
- **Access port:** one VLAN, for a device. **Trunk:** many VLANs, between switches.
- **802.1Q:** the tag that says which VLAN a frame is in.
- **Native VLAN:** untagged frames on a trunk. Must match both ends.
- **Voice VLAN:** phone traffic kept apart from the PC on the same port.
- **SVI:** a VLAN's virtual layer 3 interface on a switch.
- **LACP:** several links acting as one.
- **MTU:** 1,500 bytes as standard. Jumbo frames are about 9,000.
- **Duplex mismatch:** slow with late collisions.
# Spanning tree
- Stops loops by blocking spare paths. **Lowest bridge ID** becomes root.
- **Root port:** best path to the root. **Designated:** forwards for a segment. **Blocked:** standby.
- **RSTP** (802.1w) recovers in seconds.
`],
"2.3": ["Wireless", `
Standard | Name | Bands
802.11n | Wi-Fi 4 | 2.4 and 5 GHz
802.11ac | Wi-Fi 5 | 5 GHz
802.11ax | Wi-Fi 6 / 6E | 2.4 and 5 GHz (6E adds 6)
802.11be | Wi-Fi 7 | 2.4, 5 and 6 GHz
- **2.4 GHz:** longest range, slowest, busiest. Use channels **1, 6, 11**.
- **5 and 6 GHz:** faster, shorter range, more channels.
- **Wider channels** are faster but overlap more.
- **802.11h:** avoids radar on 5 GHz. **Band steering:** pushes clients to faster bands.
- **SSID** is the name. **BSSID** is one radio's MAC. **ESSID** is a name shared by many APs.
- **WPA2** uses AES. **WPA3** adds SAE, which resists offline guessing.
- **Personal** is a shared password. **Enterprise** is 802.1X with RADIUS.
- **Antennas:** omnidirectional for rooms, directional for links between buildings.
- **Autonomous AP** works alone. **Lightweight AP** needs a controller.
- **Guest network:** separate, often with a captive portal.
`],
"2.4": ["Physical installation", `
- **MDF:** main room where outside lines arrive. **IDF:** smaller closets for each floor or area.
- **Rack unit (1U):** 1.75 inches high. Racks are 19 inches wide.
- **Airflow:** cold aisle in, hot aisle out. Match port-side intake and exhaust.
- **Patch panels** for copper, **fibre distribution panels** for fibre. Keep racks locked.
- **UPS:** battery for a short outage. **PDU:** power strip for a rack.
- **Power load:** stay within the circuit rating. Put dual supplies on separate circuits.
- **Humidity:** too low gives static, too high gives condensation.
- **Fire:** clean agent gas, not water.
`],
"3.1": ["Processes and documents", `
Document | Shows
Physical diagram | Devices, cables, locations
Logical diagram | IPs, VLANs, traffic flow
Rack diagram | What sits in each U
Cable map | Which socket goes to which port
Asset inventory | Hardware, software, licences, warranty
IPAM | Who has which address
SLA | Promised service level
Heat map | Wi-Fi signal across a building
- **EOL:** no longer sold. **EOS:** no more patches or support.
- **Change management:** request, approve, schedule, test, with a rollback plan.
- **Configs:** production (running now), backup (restore copy), golden (approved standard).
- **Decommissioning:** wipe it, update the inventory, dispose of it safely.
`],
"3.2": ["Monitoring", `
- **SNMP:** the manager polls on 161, devices send **traps** to 162. A **MIB** lists what a device can report.
- **v2c** sends its community string in plain text. **v3** adds logins and encryption.
- **Flow data:** who talked to whom and how much. **Packet capture:** the actual contents.
- **Port mirroring:** copies traffic to a port for analysis.
- **Baseline:** what normal looks like. Alerts fire when you move away from it.
- **Syslog** collects logs. A **SIEM** links them to find threats.
Syslog level | Name
0 | Emergency
1 | Alert
2 | Critical
3 | Error
4 | Warning
5 | Notice
6 | Informational
7 | Debug
- **Discovery:** ad hoc when you ask, scheduled on a timer.
`],
"3.3": ["Disaster recovery", `
Term | Question it answers
RPO | How much data can we lose?
RTO | How quickly must we be back?
MTTR | How long does a repair take on average?
MTBF | How long between failures on average?
Site | What's there | Speed and cost
Cold | Space and power | Slowest, cheapest
Warm | Equipment, but data needs restoring | In between
Hot | Running copy with current data | Fastest, dearest
- **Active-active:** every node works. **Active-passive:** one waits.
- **Tabletop exercise:** talk it through. **Validation test:** really do it.
`],
"3.4": ["DHCP, DNS, time and VPN", `
# DHCP
- **DORA:** Discover, Offer, Request, Acknowledge.
- **Scope** is the range. **Reservation** ties an IP to a MAC. **Exclusion** is never handed out.
- **Relay / IP helper** is needed when the server is on another subnet.
- **SLAAC:** IPv6 hosts build their own address from the router's prefix.
# DNS
Record | Points to
A / AAAA | IPv4 / IPv6 address
CNAME | Another name
MX | Mail server
TXT | Text, such as SPF
NS | The zone's name servers
PTR | IP back to a name
SOA | Zone details and serial number
- **DNSSEC** signs answers. **DoT** (853) and **DoH** (443) encrypt lookups.
- **Authoritative** comes from the zone's own server. Other answers come from a cache.
- The **hosts file** is checked before DNS.
# Time
- **NTP** is the everyday one, **PTP** is very precise, **NTS** is secure NTP.
# VPN
- **Site-to-site** joins offices. **Client-to-site** joins a user. **Clientless** runs in a browser.
- **Split tunnel** sends only work traffic through. **Full tunnel** sends everything.
`],
"3.5": ["Management access", `
Method | Notes
SSH | Encrypted command line, port 22
GUI | Easy, but slow to repeat
API | For scripts and automation
Console | Direct cable, works with no IP
- **Jump box:** one hardened, logged way in to protected systems.
- **In-band:** over the normal network. Simple, but fails with it.
- **Out-of-band:** a separate path, such as a cellular modem on the console port.
`],
"4.1": ["Security concepts", `
- **CIA:** confidentiality, integrity, availability.
- **Vulnerability** is a weakness, **threat** is who or what could use it, **exploit** is how, **risk** is likelihood times impact.
- **Encryption:** in transit (TLS, IPsec) and at rest (disk).
- **Certificates:** a PKI proves who owns a key. Self-signed ones have no one vouching for them.
RADIUS | TACACS+
UDP | TCP
Hides only the password | Encrypts the whole body
Best for network access | Best for managing devices
- **Authentication** is who you are. **Authorisation** is what you can do.
- **MFA** mixes types: know, have, are. **SSO** is one login. **SAML** passes it between services.
- **Least privilege** and **role-based access** limit the damage.
- **Honeypot:** a decoy. **Honeynet:** a network of them.
- **PCI DSS** is card payments. **GDPR** is personal data. **Data locality** is where data must stay.
- **Segment** guest, BYOD, IoT and industrial (OT, SCADA, ICS) kit.
`],
"4.2": ["Attacks", `
Attack | What happens | Defence
DDoS | Many sources flood a target | Filtering, a CDN
VLAN hopping | Reaching a VLAN you shouldn't | No auto trunking, unused native VLAN
MAC flooding | Switch table fills, frames go everywhere | Port security
ARP poisoning | Traffic redirected to the attacker | Dynamic ARP inspection
DNS poisoning | False records in a cache | DNSSEC
Rogue DHCP | False gateway or DNS | DHCP snooping
Evil twin | Fake AP with a real name | WPA Enterprise, awareness
On-path | Attacker sits in the middle | Encryption
- **Rogue AP:** any unauthorised access point, even a well-meant one.
- **Social engineering:** phishing, dumpster diving, shoulder surfing, tailgating.
`],
"4.3": ["Defences", `
- **Harden devices:** change default passwords, turn off unused ports and services, patch.
- **Port security:** limits MACs on a port. **MAC filtering** is weak because MACs can be spoofed.
- **802.1X:** supplicant (client), authenticator (switch or AP), authentication server (RADIUS).
- **NAC:** checks a device before it joins.
- **ACLs:** read top to bottom, first match wins, hidden deny at the end.
- **URL filtering** blocks by address. **Content filtering** looks inside.
- **Screened subnet (DMZ):** public servers sit between the internet and your network.
- **Key management:** protect, rotate and revoke keys.
`],
"5.1": ["Troubleshooting method", `
- **1. Identify the problem.** Gather information, question users, look for changes, duplicate it.
- **2. Establish a theory.** Question the obvious. Go top-down, bottom-up or divide and conquer.
- **3. Test the theory.** If it's wrong, make a new one or escalate.
- **4. Establish a plan of action** and think about side effects.
- **5. Implement the solution,** or escalate.
- **6. Verify full functionality** and add preventive measures.
- **7. Document** findings, actions, outcomes and lessons learned.
Exam questions love "what should you do NEXT?". Work out which step they've just finished.
`],
"5.2": ["Cabling and interface faults", `
Sign | Likely cause
CRC errors | Bad cable or interference
Runts | Collisions, duplex mismatch
Giants | MTU mismatch
Drops | Congestion
Error-disabled | Port security or BPDU guard shut it
Administratively down | Someone typed shutdown
- **Attenuation** fades over distance. **Crosstalk** leaks between pairs. **EMI** comes from lights and motors.
- **Fibre down?** Try swapping TX and RX, and check type and transceivers match.
PoE standard | Power at the port
802.3af (PoE) | 15.4 W
802.3at (PoE+) | 30 W
802.3bt (PoE++) | 60 to about 90 W
- New PoE device knocks others off? The switch's **power budget** is used up.
`],
"5.3": ["Service faults", `
Sign | Likely cause
169.254 address | No DHCP reply
New devices get nothing | DHCP pool exhausted
Local works, internet doesn't | Wrong or missing gateway
Some local hosts unreachable | Wrong subnet mask
Conflict warning | Duplicate IP
Whole LAN crawls | Switching loop
Wrong subnet after a move | Wrong VLAN on the port
IP works, name doesn't | DNS
Ping works, app doesn't | ACL or firewall
- **STP root in the wrong place?** Lower the priority on the switch you want.
- **No matching route?** The packet is dropped. Check the table and the default route.
`],
"5.4": ["Performance faults", `
- **Bandwidth** is the maximum. **Throughput** is what you get.
- **Latency** is delay. **Jitter** is delay that varies, which ruins calls.
- **Congestion:** too much traffic. **Contention:** too many devices sharing. **Bottleneck:** one slow point.
- **QoS** helps voice on a busy link.
Wi-Fi problem | Fix
Channel overlap | 1, 6, 11 or move to 5 GHz
Dead spots | Survey, then move or add APs
Sticky clients | Lower AP power, tune roaming
Kicked off at random | Interference, weak signal or deauth attack
- Signal is in negative dBm. Closer to 0 is stronger: -50 is great, -80 is weak.
`],
"5.5": ["Tools and commands", `
Tool | Use it to
ping | Test reachability
tracert / traceroute | See each hop
nslookup / dig | Test DNS
ipconfig / ip addr | See IP settings
arp | Match IPs to MACs
netstat | See connections and listening ports
tcpdump / Wireshark | Capture packets
Nmap | Find hosts and open ports
LLDP / CDP | See neighbours. CDP is Cisco only
# Hardware
Tool | Use it to
Toner probe | Find one cable in a bundle
Cable tester | Check wiring pin by pin
Visual fault locator | Find a break in fibre
Tap | Copy traffic from a link
Wi-Fi analyser | See channels and signal
# On a switch
Command | Shows
show mac-address-table | MACs and ports
show interface | Status and errors
show vlan | VLANs and ports
show arp | IP to MAC
show route | Routing table
show config | The device's settings
show power | PoE use
`],
};
