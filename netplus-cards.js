// Network+ (N10-009) questions, grouped by exam objective.
// One per line: question|right answer|wrong|wrong|wrong|why it's right
// Don't use | or backticks inside the text. Progress is saved against the question text,
// so rewording a question makes it count as new.
const NP_CARDS = {
"1.1": `
Which OSI layer uses MAC addresses to move frames?|Layer 2, Data Link|Layer 1, Physical|Layer 3, Network|Layer 4, Transport|Switches live at layer 2 and forward frames by MAC address.
Which OSI layer handles IP addressing and routing?|Layer 3, Network|Layer 2, Data Link|Layer 4, Transport|Layer 5, Session|Routers work at layer 3 and forward packets by IP address.
Which OSI layer do TCP and UDP belong to?|Layer 4, Transport|Layer 3, Network|Layer 5, Session|Layer 7, Application|Transport handles ports, segments and reliability.
Which OSI layer handles encryption and data formats such as JPEG?|Layer 6, Presentation|Layer 5, Session|Layer 7, Application|Layer 4, Transport|Presentation translates, compresses and encrypts data for the application.
Which OSI layer sets up, maintains and ends conversations between applications?|Layer 5, Session|Layer 4, Transport|Layer 6, Presentation|Layer 7, Application|Think of session as opening, managing and closing the call.
What is the name for data at layer 2?|Frame|Packet|Segment|Bit|Bits at 1, frames at 2, packets at 3, segments at 4.
What is the name for data at layer 3?|Packet|Frame|Segment|Datagram header|A packet carries the source and destination IP addresses.
A cable has been unplugged. Which OSI layer is the fault at?|Layer 1|Layer 2|Layer 3|Layer 7|Cables, connectors, signals and hubs are all physical layer.
Which OSI layer does a hub work at?|Layer 1|Layer 2|Layer 3|Layer 4|A hub just repeats electrical signals out of every port.
What happens during encapsulation?|Each layer adds its own header as data moves down the stack|Each layer strips a header as data moves down the stack|The whole message is encrypted at layer 3|Packets are compressed before being sent|The receiver does the opposite, removing headers on the way up.
A user can ping a web server by IP, but its web service isn't answering on port 443. Which layer should you look at first?|Layer 4, Transport|Layer 1, Physical|Layer 2, Data Link|Layer 3, Network|A working ping proves layers 1 to 3. Ports are layer 4.
`,
"1.2": `
Which device spreads incoming requests across several servers?|Load balancer|Proxy server|Wireless controller|Router|It also removes failed servers from the pool.
What is the main difference between an IDS and an IPS?|An IDS alerts; an IPS sits inline and can block|An IDS blocks; an IPS only alerts|An IDS is wireless; an IPS is wired|An IDS reads logs; an IPS stores them|Detection against prevention. An IPS must be inline to drop traffic.
What does a forward proxy do?|Makes requests to the internet on behalf of clients|Shares incoming requests among web servers|Assigns IP addresses to clients|Joins two VLANs together|It can cache, filter and log what users visit.
NAS vs SAN?|NAS shares files over the LAN; SAN gives block storage on its own network|NAS gives block storage on its own network; SAN shares files over the LAN|NAS uses only Fibre Channel to share files; SAN uses only SMB over the LAN|NAS is cloud storage reached online; SAN is a disk plugged into one PC|A SAN volume looks like a local disk to the server.
What does a wireless LAN controller do?|Manages many access points from one place|Boosts one access point's signal|Converts fibre to copper|Issues certificates to laptops|Lightweight APs get their settings from it.
What is a CDN for?|Serving content from locations close to the user|Encrypting traffic between two offices|Storing backups off site|Blocking malicious websites|Cached copies at the edge cut latency and load on the origin.
What does QoS do?|Prioritises some traffic, such as voice, over other traffic|Encrypts sensitive traffic, such as voice, between sites|Combines several internet lines to increase total speed|Blocks traffic, such as streaming, that breaks policy|It can't add bandwidth. It decides who goes first when links are busy.
What does TTL do in an IP packet?|Limits how many hops it can take before it's dropped|Limits how long a client can keep its IP address|Counts how many times a lost packet can be resent|Marks how important the packet is to each router|Each router takes 1 off. At 0 the packet is dropped, which stops endless loops.
What does a next-generation firewall add to a stateful firewall?|Application awareness and deep packet inspection|Tracking of open connections and return traffic|Filtering by source and destination IP and port|Translation between private and public addresses|It can tell apps apart even when they share port 443.
What does a VPN concentrator or headend do?|Ends many VPN tunnels in one place|Joins several internet lines for more speed|Sends one packet to many hosts|Powers phones over Ethernet|Remote users and sites all connect their tunnels to it.
`,
"1.3": `
In which cloud model does the provider run everything and you just use the app?|SaaS|PaaS|IaaS|On-premises|Microsoft 365 is a classic example of SaaS.
Which cloud model gives you virtual machines where you manage the OS?|IaaS|SaaS|PaaS|DaaS|With IaaS you patch the operating system yourself.
Which cloud model gives developers a managed platform to deploy code to?|PaaS|IaaS|SaaS|NFV|The provider looks after the OS and runtime.
What is a VPC?|A private, isolated network inside a public cloud|A private cable between two cloud data centres|A virtual desktop for staff working remotely|A physical server rented to a single customer|You choose its IP range, subnets and routing.
What is a NAT gateway for in the cloud?|Letting private instances reach the internet without being reachable from it|Giving every private instance its own public address for inbound access|Joining two private networks in different regions without the internet|Sharing incoming web requests between a group of private instances|An internet gateway allows traffic both ways. A NAT gateway is outbound only.
What is the benefit of a dedicated link such as Direct Connect over a VPN?|Private, consistent bandwidth and latency|Access from anywhere with a web browser|Lower cost and no provider contract|Automatic encryption of all traffic|A VPN still depends on the public internet.
What is elasticity?|Capacity growing and shrinking automatically with demand|Data being copied to several regions automatically|Many customers sharing the same physical hardware|Buying enough capacity up front for the busiest day|Scalability is being able to grow. Elasticity is doing it automatically, both ways.
What is multitenancy?|Several customers sharing the same infrastructure, kept separate|One customer spreading its systems over several cloud providers|One customer renting a whole physical server for itself|Several administrators sharing the same login, kept secure|It's how public cloud keeps prices down.
What is a hybrid cloud?|Private and public cloud used together|Two public clouds used together|A cloud shared by several companies|A cloud with no internet access|Two public clouds together would be multicloud.
What is NFV?|Running network functions such as firewalls as software on standard servers|Splitting one physical switch into several logical networks with tags|Using a central controller to choose routes for every physical switch|Carrying layer 2 networks across a routed layer 3 network|It replaces dedicated boxes with virtual appliances.
What do network security groups control?|Which traffic is allowed to and from cloud resources|Which staff can create and delete cloud resources|How traffic is shared between cloud resources|Which region your cloud resources are kept in|Think of them as simple firewall rules attached to a resource.
`,
"1.4": `
Port for SSH and SFTP?|TCP 22|TCP 21|TCP 23|TCP 25|SFTP is file transfer running inside SSH, so it shares the port.
Port for Telnet?|TCP 23|TCP 22|TCP 21|TCP 25|Telnet sends everything in plain text. Use SSH.
Which port does TFTP use?|UDP 69|TCP 69|TCP 21|UDP 67|TFTP is simple, with no login, and often used for firmware and configs.
Which port does NTP use?|UDP 123|UDP 161|TCP 143|UDP 514|NTP keeps clocks in sync, which logs and certificates rely on.
Which ports does SNMP use?|UDP 161 for polling and 162 for traps|UDP 160 for polling and 161 for traps|TCP 389 for polling and 636 for traps|UDP 67 for polling and 68 for traps|The manager polls agents on 161. Agents send traps to 162.
Ports for LDAP and LDAPS?|389 and 636|636 and 389|443 and 445|3389 and 636|LDAPS is LDAP protected with TLS.
Which port does Syslog use?|UDP 514|UDP 123|TCP 445|UDP 69|Devices send log messages to a central syslog server.
Which port does Microsoft SQL Server use?|TCP 1433|TCP 3306|TCP 1521|TCP 3389|3306 is MySQL and 1521 is Oracle.
Which ports does SIP use?|5060 and 5061|5004 and 5005|3389 and 3390|1433 and 1434|5060 is plain and 5061 uses TLS. SIP sets up voice calls.
Which port is used for SMTP with TLS (SMTPS) in the Network+ objectives?|587|25|443|110|Plain SMTP between mail servers uses 25.
Which IPsec part encrypts the data?|ESP|AH|IKE|GRE|AH only authenticates. IKE agrees the keys.
What does GRE do?|Wraps one protocol inside another to make a tunnel, without encryption|Encrypts and authenticates each packet as it crosses a public network|Agrees keys between two sites before an encrypted tunnel starts|Finds the MAC address that belongs to an IP on the local network|It's often paired with IPsec to add encryption.
Which protocol do ping and traceroute error messages rely on?|ICMP|IGMP|ARP|TCP|ICMP carries network errors and test messages.
Which traffic type goes from one sender to the nearest of several receivers?|Anycast|Multicast|Broadcast|Unicast|Public DNS services use anycast to send you to a nearby server.
Which traffic type goes to a group of devices that asked for it?|Multicast|Broadcast|Unicast|Anycast|IPv4 multicast uses 224.0.0.0 to 239.255.255.255.
Why does streaming voice use UDP rather than TCP?|Low delay matters more than resending lost packets|UDP puts late packets back in the right order|UDP guarantees that each packet is delivered|UDP encrypts the call without extra software|A late voice packet is useless, so there's no point resending it.
`,
"1.5": `
Single-mode vs multimode fibre?|Single-mode goes further, with a laser and a smaller core|Multimode goes further, with a laser and a smaller core|Single-mode is for short runs and uses LEDs|They're the same apart from the jacket colour|Single-mode is often yellow. Multimode is often orange or aqua.
Maximum length of a copper Ethernet run (Cat 5e or Cat 6 at 1 Gb/s)?|100 metres|55 metres|185 metres|300 metres|55 metres is the usual limit for 10 Gb/s over Cat 6.
Lowest copper category that supports 10 Gb/s to 100 metres?|Cat 6a|Cat 5e|Cat 6|Cat 5|Plain Cat 6 manages 10 Gb/s only to about 55 metres.
Where must plenum-rated cable be used?|Air-handling spaces, such as above a drop ceiling|Outdoor runs, such as buried between buildings|Long runs, such as those over 100 metres|Server racks, such as links to a patch panel|Its jacket gives off less smoke and toxic gas in a fire.
Which fibre connector is small, with a latch, and common on SFP modules?|LC|SC|ST|MPO|LC is little. SC is square and push-pull. ST twists.
Which fibre connector twists on like a bayonet?|ST|LC|SC|MPO|Memory trick: ST is stick and twist.
Which fibre connector carries many strands at once (often 12 or more)?|MPO|LC|SC|ST|Multi-fibre push on, used for 40 and 100 Gb/s links.
What is a DAC cable?|Copper twinax with fixed ends for short, fast links|Single-mode fibre with lasers for long-distance links|Coaxial cable with F-type ends for cable internet|Shielded twisted pair with RJ45 ends for desktops|It's a cheap way to join a server to a top-of-rack switch.
Which connector does cable internet normally use?|F-type|BNC|RJ11|LC|It screws on to coax. BNC twists and locks.
How many wires (positions) does RJ45 use for Ethernet?|8|4|6|2|RJ11 is the smaller phone connector.
What is the difference between SFP and QSFP?|QSFP has four lanes, so it carries much more bandwidth|SFP has four lanes, so it carries much more bandwidth|QSFP is copper only|SFP is only for Fibre Channel|Q is for quad. SFP+ is 10 Gb/s and QSFP+ is 40 Gb/s.
What is Fibre Channel used for?|Connecting servers to storage networks|Connecting homes to the internet|Joining access points|Carrying phone calls|It's a separate protocol from Ethernet, common in SANs.
Which IEEE standard covers wired Ethernet?|802.3|802.11|802.1X|802.1Q|802.11 is Wi-Fi.
Biggest downside of geostationary satellite internet?|High latency|No download speed|It only works in cities|It needs fibre to the building|The signal travels about 36,000 km each way.
`,
"1.6": `
In which topology does every device link to a central switch?|Star|Mesh|Ring|Point-to-point|If the centre fails, everyone goes down. If one cable fails, only one device does.
How many links does a full mesh of 5 sites need?|10|5|20|25|n(n-1)/2, so 5 x 4 / 2 = 10.
What is spine-and-leaf?|Every leaf switch connects to every spine switch|Every switch connects to every other switch|Every leaf switch connects to just one spine|Each switch connects to two others in a ring|Any two servers are the same small number of hops apart, which suits data centres.
Name the three tiers in the hierarchical model.|Core, distribution, access|Core, spine, leaf|Edge, cloud, client|Backbone, router, host|End devices plug into access. Policies and routing sit at distribution. Core is speed.
What is a collapsed core?|Core and distribution combined in one layer|Distribution and access removed completely|Core and access kept but at separate sites|A core that has failed over to a backup|It saves money in smaller networks.
What is east-west traffic?|Traffic between servers inside the data centre|Traffic between the data centre and the internet|Traffic between two countries|Wireless traffic only|North-south is in and out of the data centre.
Main benefit of a full mesh?|Redundancy, with many possible paths|Low cost, with very few links|Simple setup, with one central switch|Easy growth, with no extra cabling|The cost is lots of links.
What is a hybrid topology?|A mix of two or more topologies|Wired links with no wireless|A star with no central device|A network that uses only fibre|For example, several stars joined in a partial mesh.
Best description of a hub-and-spoke WAN?|Branches connect through a central site|Every branch connects to every other branch|Branches connect in a circle|Only one branch exists|Simple and cheaper, but branch-to-branch traffic goes through the hub.
Which tier do PCs, phones and access points plug into?|Access|Core|Distribution|Spine|Port security and PoE usually live here.
`,
"1.7": `
Which are the RFC 1918 private ranges?|10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16|10.0.0.0/16, 172.16.0.0/16, 192.168.0.0/24|10.0.0.0/8, 172.0.0.0/8, 192.0.0.0/8|10.0.0.0/8, 169.254.0.0/16, 192.168.0.0/16|The middle one runs from 172.16 to 172.31.
What range does APIPA use?|169.254.0.0/16|172.16.0.0/12|127.0.0.0/8|192.0.2.0/24|A PC gives itself one when no DHCP server answers.
Which range is IPv4 loopback?|127.0.0.0/8|128.0.0.0/8|169.254.0.0/16|0.0.0.0/8|Pinging 127.0.0.1 tests your own TCP/IP stack.
Usable hosts in a /30?|2|4|6|1|4 addresses minus network and broadcast. Good for router links.
Usable hosts in a /28?|14|16|30|12|2 to the power 4 is 16, minus 2.
Usable hosts in a /23?|510|512|254|1022|2 to the power 9 is 512, minus 2.
Subnet mask for /20?|255.255.240.0|255.255.248.0|255.255.224.0|255.255.255.240|16 bits, then 4 more in the third part: 240.
Subnet mask for /22?|255.255.252.0|255.255.254.0|255.255.248.0|255.255.240.0|6 bits in the third part: 252.
Smallest subnet that fits 50 hosts?|/26|/27|/25|/28|/26 gives 62 usable. /27 only gives 30.
Smallest subnet that fits 120 hosts?|/25|/26|/24|/27|/25 gives 126 usable.
Which network is 10.1.5.130/26 in?|10.1.5.128|10.1.5.64|10.1.5.192|10.1.5.0|/26 goes up in 64s: 0, 64, 128, 192.
Broadcast address of 192.168.10.64/27?|192.168.10.95|192.168.10.96|192.168.10.127|192.168.10.94|/27 goes up in 32s, so the next network is .96 and the broadcast is one less.
Which class is 150.10.0.1 in?|Class B|Class A|Class C|Class D|Class B is 128 to 191.
What are class D addresses used for?|Multicast|Loopback|Experimental use|Private networks|Class D is 224 to 239. Class E is experimental, 240 and up.
What is VLSM?|Using different subnet sizes within one network|Using the same subnet size across one network|Joining small subnets into one larger route|Using IPv4 and IPv6 within one network|It wastes fewer addresses, such as a /30 for links and a /25 for staff.
What does CIDR notation such as /24 tell you?|How many bits are in the network part|How many bits are in the host part|How many subnets are in the network|How many hosts are in the subnet|The rest of the 32 bits are for hosts.
`,
"1.8": `
What is the main idea of SDN?|Separating the control plane from the forwarding plane|Separating voice traffic from data traffic|Replacing routers with one large switch|Giving each device its own control plane|A central controller makes the decisions and devices just forward.
What is SD-WAN good at?|Picking the best link for each app across several WAN connections|Extending a wireless network across several floors of a building|Storing copies of web content close to users in several countries|Carrying storage traffic between servers in one data centre|It can mix broadband, cellular and MPLS and manage them centrally.
What does VXLAN do?|Carries layer 2 networks over a layer 3 network|Carries IPv6 packets over an IPv4 network|Carries encrypted Wi-Fi over a wired network|Carries voice traffic over a data network|It's an overlay with about 16 million IDs, against about 4,000 VLANs.
What is the core rule of zero trust?|Never trust, always verify|Trust anyone inside the office|Trust all VPN users|Verify once a year|Access depends on identity, device and context, not location.
What is SASE?|Cloud-delivered networking and security in one service|A dedicated private link between an office and a cloud|A protocol for sending storage traffic over Ethernet|A standard for logging devices in to switch ports|It joins SD-WAN with security. SSE is the security half only.
What is infrastructure as code?|Defining infrastructure in files that tools can apply repeatedly|Writing step-by-step guides that engineers follow by hand|Running network devices as software on ordinary servers|Letting developers deploy apps without managing servers|It gives you version control, repeatability and less config drift.
What is configuration drift?|Devices slowly moving away from the approved config|Clients slowly moving from one access point to another|A signal slowly getting weaker along a long cable|Clocks slowly moving out of sync between devices|Automation and golden configs help spot and fix it.
What does dual stack mean?|Running IPv4 and IPv6 side by side|Using two switches as one|Two default gateways|Translating IPv6 to IPv4|It's the simplest way to move over gradually.
What does NAT64 do?|Lets IPv6-only clients reach IPv4 servers|Lets 64 IPv4 clients share one public address|Lets IPv6 packets tunnel through an IPv4 network|Lets one device run IPv4 and IPv6 together|It translates between the two versions.
What is 6to4 or other IPv6 tunnelling for?|Carrying IPv6 packets across an IPv4 network|Giving private addresses to IPv6 hosts|Blocking IPv6|Making IPv4 addresses longer|The IPv6 packet is wrapped inside an IPv4 packet.
Which is a valid short form of 2001:0db8:0000:0000:0000:0000:0000:0001?|2001:db8::1|2001:db8:::1|2001:0db8::0::1|2001:db8:1|Drop leading zeros, and use :: once for one run of zeros.
Why was IPv6 created?|IPv4 addresses were running out|IPv4 can't be routed|IPv4 is slower on fibre|IPv4 doesn't support wireless|128 bits gives a practically endless supply.
`,
"2.1": `
Which routing protocol runs between internet providers?|BGP|OSPF|EIGRP|RIP|BGP joins autonomous systems and picks routes using path information.
What kind of protocol is OSPF?|Link-state, using cost|Distance-vector, using hop count|Path-vector, using AS paths|A static route type|Every OSPF router in an area builds the same map.
A router has routes to 10.0.0.0/8 and 10.1.1.0/24. Which does it use for 10.1.1.5?|10.1.1.0/24|10.0.0.0/8|Both, sharing the load|The default route|The longest prefix match always wins.
Same prefix learned from OSPF and a static route. Which wins by default on Cisco?|The static route|The OSPF route|Both are used|Whichever was learned first|Lower administrative distance wins: static is 1 and OSPF is 110.
Cisco administrative distances for a connected route, static, internal EIGRP and OSPF?|0, 1, 90, 110|1, 0, 110, 90|0, 1, 110, 120|1, 5, 90, 100|Lower is trusted more. RIP is 120 and external BGP is 20.
What is a default route?|Where to send traffic when nothing more specific matches|The path with the lowest metric to a directly connected network|The path a router uses to send updates to its neighbours|The backup path used only when the main router has failed|It's written 0.0.0.0/0 in IPv4 and ::/0 in IPv6.
What does PAT do?|Lets many private hosts share one public IP using ports|Gives each private host its own public IP from a pool|Lets outside hosts reach one server on a fixed public IP|Blocks private hosts from using certain public ports|It's also called NAT overload. Your home router does it.
What does an FHRP such as VRRP or HSRP give you?|A backup default gateway using a virtual IP|A backup DHCP server using a shared scope|A loop-free path between redundant switches|A combined link made from several cables|If the active router dies, the standby takes over the same virtual IP.
What is a subinterface for (router-on-a-stick)?|Routing between VLANs over one physical port|Combining several physical ports into one|Backing up one physical port with another|Managing a router through a separate port|Each subinterface handles one VLAN tag and is that VLAN's gateway.
Downside of static routes?|They don't adapt when a link fails|They use lots of CPU|They need a routing protocol licence|They only work on switches|Great for small or stub networks. Painful at scale.
With the same prefix and administrative distance, how does a router choose?|The lowest metric|The highest metric|The oldest cable|The largest MAC address|Prefix length first, then administrative distance, then metric.
`,
"2.2": `
What does an 802.1Q tag do?|Marks which VLAN a frame belongs to|Encrypts the frame|Sets the frame's destination IP|Marks the frame as a broadcast|Tags are used on trunks between switches.
What is the native VLAN?|The VLAN for untagged frames on a trunk|The VLAN with the most devices|A VLAN that can't be deleted by anyone|The VLAN used for Wi-Fi|It must match at both ends. Avoid leaving it as VLAN 1.
What is an SVI?|A virtual layer 3 interface for a VLAN on a switch|A physical layer 3 port that connects a switch to a router|A virtual trunk that carries VLANs between two switches|A software copy of a switch that runs on a server|It can be the VLAN's gateway on a layer 3 switch, or a management address.
What is a voice VLAN for?|Keeping phone traffic separate so it can be prioritised|Giving phones public addresses so they can call out|Powering phones over the same cable that carries data|Recording phone traffic so it can be reviewed later|A phone and a PC can then share one switch port safely.
What does link aggregation (LACP) do?|Combines several links into one for bandwidth and redundancy|Splits one physical link into several logical networks|Blocks spare links so that switching loops can't form|Copies traffic from one link to another for analysis|The standard is 802.3ad, now 802.1AX.
How does a switch become the STP root bridge?|It has the lowest bridge ID|It has the highest bridge ID|It has the most ports|It was switched on first|Bridge ID is priority then MAC address. Lowest wins.
What frame size do jumbo frames usually allow?|About 9,000 bytes|1,500 bytes|64 bytes|65,535 bytes|1,500 is the standard Ethernet MTU. Every device on the path must agree.
One side is full duplex, the other half. What do you see?|Slow speeds, late collisions and errors|No link light and no traffic at all|Good speed, but in only one direction|The port joining the wrong VLAN|This is a duplex mismatch. Set both to auto, or both the same.
What does RSTP improve over STP?|It recovers from changes much faster|It supports more VLANs|It encrypts frames|It removes the need for a root bridge|RSTP is 802.1w. Classic STP can take 30 to 50 seconds.
A switch gets a frame for a MAC it doesn't know. What does it do?|Floods it out of all other ports in that VLAN|Drops it and sends an error to the sender|Sends it only to the default gateway's port|Holds it until the MAC address is learned|This is an unknown unicast flood. The reply teaches the switch the port.
How do two different VLANs talk to each other?|Through a router or layer 3 switch|Through any layer 2 switch|By sharing an SSID|They never can|Each VLAN is its own broadcast domain and subnet.
`,
"2.3": `
Which 2.4 GHz channels don't overlap (20 MHz)?|1, 6 and 11|1, 5 and 9|2, 7 and 12|1, 3 and 6|Neighbouring access points should use different ones of these.
Best choice for long range through walls?|2.4 GHz|5 GHz|6 GHz|60 GHz|Lower frequencies travel further but are slower and busier.
Which Wi-Fi standard first added 6 GHz?|802.11ax, as Wi-Fi 6E|802.11ac, Wi-Fi 5|802.11n, Wi-Fi 4|802.11g|Wi-Fi 7 (802.11be) uses 6 GHz too.
BSSID vs ESSID?|BSSID is one radio's MAC; ESSID is the name shared by many APs|BSSID is the name shared by many APs; ESSID is one radio's MAC|BSSID is the guest network; ESSID is the staff network|BSSID is the Wi-Fi password; ESSID is the network name|One ESSID lets clients roam between access points.
What is band steering?|Pushing capable clients to the faster 5 or 6 GHz bands|Moving clients to another access point with a stronger signal|Joining two bands together to double a client's speed|Changing channel automatically when radar is detected|It keeps the crowded 2.4 GHz band free for devices that need it.
What does WPA3-Personal use in place of WPA2's PSK handshake?|SAE|TKIP|WEP|EAP-TLS|SAE resists offline password guessing.
WPA2/WPA3 Personal vs Enterprise?|Personal uses a shared password; Enterprise uses 802.1X logins|Personal uses 802.1X; Enterprise uses a shared password|Enterprise has no encryption|Personal only works at home|Enterprise checks each user against a RADIUS server.
Best antenna to link two buildings?|Directional, such as a Yagi or parabolic|Omnidirectional, such as a ceiling AP|Internal, such as one inside a laptop|Dipole, such as those on a home router|Omnidirectional antennas spread signal all round, like a ceiling AP.
What does 802.11h deal with?|Avoiding radar and controlling power on 5 GHz|Speeding up roaming between access points|Joining access points into a wireless mesh|Checking users against a RADIUS server|It covers dynamic frequency selection and transmit power control.
What is a captive portal?|A web page guests must accept or log in to first|A server that checks each laptop for missing updates|A hidden network that only staff can see and join|A web page where admins manage every access point|You've seen one in every hotel and café.
Autonomous vs lightweight access point?|Autonomous runs on its own; lightweight needs a controller|Lightweight runs on its own; autonomous needs a controller|Autonomous is outdoor only|Lightweight has no antenna|Controllers make large sites easier to manage.
What is the trade-off with wider channels, such as 80 MHz?|More speed, but fewer non-overlapping channels|More range, but lower speeds for clients close to the AP|More non-overlapping channels, but less speed|More security, but older clients can't connect|In a busy building, narrow channels often work better.
What is an ad hoc wireless network?|Devices connecting directly with no access point|Access points linking to each other without cables|Devices connecting through one central access point|Guests connecting through a separate web login|Infrastructure mode is the normal one, using an access point.
`,
"2.4": `
MDF vs IDF?|The MDF is the main room where outside lines arrive; IDFs serve floors or areas|The IDF is the main room where outside lines arrive; MDFs serve floors or areas|The MDF holds only power equipment; IDFs hold only network equipment|The MDF is for fibre cabling; IDFs are for copper cabling|Each IDF links back to the MDF.
What does a UPS do?|Keeps equipment running on battery for a short time|Shares mains power between the devices in a rack|Generates power for days during a long outage|Sends power to phones over their network cable|Long enough to shut down safely or for a generator to start.
What does a PDU do?|Distributes power to devices in a rack|Keeps a rack running during a power cut|Sends power to devices over Ethernet|Moves cool air to devices in a rack|Think of a rack-grade power strip, often with monitoring.
Why do port-side intake and exhaust matter?|All kit should move air the same way, cold aisle to hot aisle|They decide which side of the rack the power cables must go|They decide how many devices can be stacked in one rack|They stop dust getting into unused switch ports|Get it wrong and a switch breathes in another device's hot air.
Height of one rack unit (1U)?|1.75 inches|1 inch|2.5 inches|19 inches|19 inches is the standard rack width.
What does a patch panel give you?|A tidy, fixed end point for building cables|Extra switch ports for more devices|A central point for managing VLANs|A battery-backed power feed for a rack|You move short patch leads, not the cables in the walls.
Server room humidity is too low. What's the risk?|Static electricity damaging parts|Condensation forming on parts|Metal contacts slowly corroding|Fibre signals getting weaker|Too high brings condensation and corrosion.
Best fire suppression for a server room?|A clean agent (gas) system|A wet pipe sprinkler system|A foam spray system|A dry powder system|It puts out the fire without wrecking the equipment.
Two power supplies in a server. How should you wire them?|Each to a separate circuit or PDU|Both to the same PDU|One unplugged as a spare|Both to one UPS outlet with a splitter|Otherwise one failure takes out both.
What must you check before adding kit to a rack circuit?|The total power load against the circuit's rating|The number of free IP addresses in the subnet|The speed of the uplink to the core switch|The length of the patch leads in the rack|Stay under the rating. 80% is a common limit for continuous load.
`,
"3.1": `
Physical vs logical network diagram?|Physical shows cables and locations; logical shows IPs, VLANs and data flow|Logical shows cables and locations; physical shows IPs, VLANs and data flow|Physical shows only wireless coverage; logical shows only wired links|Physical shows the current network; logical shows the planned one|Use physical to find the port, logical to understand the path.
What does IPAM manage?|IP address space, and often DNS and DHCP|User accounts, and often their passwords|Software licences, and often renewals|Spare hardware, and often warranties|It replaces the spreadsheet of who has which address.
What is an SLA?|An agreed level of service, such as 99.9% uptime|A list of network assets, with their serial numbers|A plan for recovering systems after a disaster|A record of changes made to a network device|It's a contract between provider and customer.
End of life vs end of support?|EOL: no longer sold. EOS: no more patches or help|EOL: no more patches. EOS: newly released|They both mean the device is broken|EOL applies to software only|Unsupported kit is a security risk, so plan the replacement.
Why have change management?|To review, approve and schedule changes with a way back|To record every fault and how long it took to fix|To keep a list of every device and when support ends|To let engineers make urgent changes without approval|A good request covers risk, impact, timing and rollback.
What is a golden configuration?|The approved standard config that devices are compared with|The config a device is running at this moment, saved or not|The most recent backup taken before a change|The factory config a device has when it's new|It makes drift easy to spot.
What does a wireless heat map show?|Signal strength across a building|Temperature across a server room|Cable routes across a building|Number of logins on each floor|It's how you find dead spots and overlap.
What should happen when you decommission a switch?|Wipe its config and data, then update the inventory|Unplug it and keep it in the rack as a ready spare|Shut all its ports and leave it in the inventory|Save the config on the switch, then sell it on|Configs can hold passwords and network details.
Best thing to do before upgrading firmware?|Back up the config and read the release notes|Reset the device to its factory settings|Turn off logging and close the open ports|Upgrade every device at once to save time|Do it in a maintenance window with a rollback plan.
Which document would help you trace a cable from a socket to a switch port?|A cable map or rack diagram|A logical network diagram|A wireless heat map|An IP address plan|Good labels at both ends help even more.
`,
"3.2": `
What does an SNMP trap do?|Sends an unprompted alert from a device to the manager|Asks a device for its current status every few minutes|Stores the list of values that a device can report|Blocks a manager that uses the wrong community string|Polling is the manager asking. A trap is the device telling.
Why choose SNMPv3?|It adds authentication and encryption|It is the only version with traps|It uses less cable|It needs no setup|v1 and v2c send community strings in plain text.
What is a MIB?|A database of the values a device can report over SNMP|A server that collects log messages from many devices|A password shared between a device and its SNMP manager|A message a device sends when something goes wrong|Each value has its own object ID, or OID.
What does flow data (NetFlow) tell you?|Who talked to whom, on which ports and how much|The full contents of every packet between two hosts|Which physical cables and connectors are failing|Which config changes were made and who made them|It's metadata. For contents you need a packet capture.
What is port mirroring (SPAN) for?|Copying traffic to a port where you can analyse it|Combining two ports to give more bandwidth|Moving traffic to a spare port if one fails|Limiting which devices can use a port|Plug Wireshark or an IDS into the mirror port.
What does a SIEM do?|Collects logs from many sources and links events to find threats|Sits inline on the network and blocks traffic that looks like an attack|Polls devices for CPU, memory and bandwidth figures|Checks each device for updates before it joins the network|It alerts on patterns no single device would notice.
Why record a baseline?|To know what normal looks like so you can spot problems|To have a config you can restore after a failed change|To prove to a customer that the uptime target was met|To keep a full copy of all traffic for later review|Without one, 60% CPU might be fine or might be a crisis.
Which syslog severity is most serious?|0, Emergency|7, Debug|1, Alert|5, Notice|It runs from 0 (worst) to 7 (debug).
Ad hoc vs scheduled network discovery?|Ad hoc runs when you ask; scheduled runs on a timer|Ad hoc runs on a timer; scheduled runs once|Both need a cable tester|Ad hoc is for Wi-Fi only|Scheduled scans catch new or unknown devices.
You need the full contents of a conversation between two hosts. What do you use?|A packet capture|Flow data|An SNMP trap|A syslog message|Encrypted payloads will still be unreadable.
`,
"3.3": `
What is RPO?|How much data you can afford to lose, measured in time|How long you can take to get a service running again|How long a device runs on average before it fails|How long it takes on average to repair a device|An RPO of 1 hour means backups at least every hour.
What is RTO?|The target time to get a service running again|The most data you can afford to lose, measured in time|The average time a device runs between failures|The time covered by a supplier's warranty|RPO looks back at data. RTO looks forward to recovery.
What is MTBF?|The average time a device runs between failures|The average time to repair a device after a failure|The target time to restore a service after a disaster|The longest gap allowed between two backups|Higher is better.
What is MTTR?|The average time to repair or restore something|The average time a device runs between failures|The amount of data you can lose in a failure|The time between one backup and the next|Lower is better.
Which site is quickest to switch to in a disaster?|Hot site|Cold site|Warm site|Off-site storage|It's running with live or near-live data, and costs the most.
What is a cold site?|A space with power and cooling but little or no equipment|A running copy of your systems with live data, ready to take over|A space with equipment installed, but with data that needs restoring|A secure store for backup tapes, with no room for equipment|Cheapest, and slowest to bring up.
Active-active vs active-passive?|Active-active: all nodes work. Active-passive: one waits|Active-active: one waits. Active-passive: all work|Both leave one node switched off|Active-passive is for Wi-Fi only|Active-active also shares the load.
What is a tabletop exercise?|Talking through a disaster scenario as a team|Failing over to the backup site as a team|Restoring a backup to check that it works|Unplugging a live server to see what happens|It finds gaps in the plan with no risk.
You want proof that the failover site really works. What do you do?|Run a validation test that fails over to it|Hold a tabletop exercise with the whole team|Compare the MTBF of the equipment at both sites|Check the uptime promised in the site's SLA|A backup or site that hasn't been tested can't be trusted.
`,
"3.4": `
Order of DHCP messages?|Discover, Offer, Request, Acknowledge|Request, Offer, Discover, Acknowledge|Discover, Request, Offer, Acknowledge|Offer, Discover, Acknowledge, Request|DORA.
Clients are on a different subnet from the DHCP server. What do you need?|A DHCP relay (IP helper)|A second internet line|A CNAME record|A shorter lease|DHCP starts with a broadcast, and routers don't forward broadcasts.
What is a DHCP reservation?|The same IP always given to a certain MAC address|A block of addresses the server never hands out|An address kept for the default gateway only|A second server that holds a copy of the leases|A block that's never handed out is an exclusion.
What is a DHCP scope?|The range of addresses a server can hand out|The length of time a client can keep an address|The list of addresses a server must not hand out|The set of MAC addresses allowed to get an address|Options such as gateway and DNS go with it.
What does SLAAC do?|Lets IPv6 hosts make their own address from the router's prefix|Lets IPv6 hosts get their address and options from a DHCP server|Lets IPv4 hosts pick a 169.254 address when DHCP has failed|Lets IPv6 hosts find the MAC address of another host|Router advertisements supply the /64 prefix.
What does a PTR record do?|Points an IP address back to a name|Points a name to an IPv4 address|Points a name to a mail server|Points one name to another|It's used in reverse lookup zones.
What does a CNAME record do?|Makes one name an alias of another|Maps a name to an IPv6 address|Lists the mail server|Holds free text|For example, www pointing at the main name.
Which record type is often used for SPF and domain verification?|TXT|NS|SOA|PTR|TXT holds any text, so many services use it.
Which record maps a name to an IPv6 address?|AAAA|A|MX|CNAME|IPv6 is four times as long as IPv4, hence four As.
What does DNSSEC add?|Proof that DNS answers are genuine|Encryption of DNS lookups|Faster lookups|Automatic IP addresses|It signs records. DoH and DoT do the encrypting.
DoH vs DoT?|DoH uses HTTPS on 443; DoT uses TLS on 853|DoH uses TLS on 853; DoT uses HTTPS on 443|DoH signs DNS records; DoT encrypts them|DoH is for IPv6 names; DoT is for IPv4 names|DoH blends in with web traffic, so it's harder to block.
Authoritative vs non-authoritative DNS answer?|Authoritative comes from the zone's own server; the other from a cache|Authoritative comes from a cache; the other from the zone's server|Only one is encrypted|Non-authoritative answers are always wrong|nslookup tells you when an answer is non-authoritative.
What is PTP for?|Very precise time sync, down to microseconds or better|Secure time sync, using certificates to prove the server|Direct tunnels between two sites over the internet|Transferring large files between two servers|It beats NTP for things like finance and broadcasting. NTS is NTP made secure.
Split tunnel vs full tunnel VPN?|Split sends only work traffic through the VPN; full sends everything|Full sends only work traffic through the VPN; split sends everything|Split uses two VPN servers at once; full uses only one server|Split encrypts only passwords; full encrypts all of the traffic|Split saves bandwidth. Full gives the company more control.
What is a clientless VPN?|Access through a web browser with no VPN app installed|A permanent tunnel between two routers with no users involved|Access through an installed app with no password needed|Access to a remote network with no encryption applied|It normally uses TLS in the browser.
Which connects two offices permanently over the internet?|Site-to-site VPN|Client-to-site VPN|Clientless VPN|Split DNS|The routers or firewalls run the tunnel, so users notice nothing.
`,
"3.5": `
What is out-of-band management?|Managing devices through a separate path from normal traffic|Managing devices over the same network users are on|Managing devices without a password|Letting vendors manage devices|If the main network dies, you can still get in.
Which connection works when a switch has no IP address?|Console port|SSH|Web GUI|SNMP|A console cable connects you straight to the device.
What is a jump box?|A hardened host you go through to reach protected systems|A device that gives console access when the network is down|A decoy host set up to attract and study attackers|A server that shares user requests between other hosts|One controlled, logged way in to the sensitive network.
Why use SSH, not Telnet?|SSH encrypts the session, including the password|SSH uses UDP, so the session has less delay|SSH works when the device has no IP address|SSH needs no login, so scripts are simpler|Anyone capturing Telnet traffic can read the login.
What is an API useful for in network management?|Letting scripts and tools configure and read devices|Letting engineers connect when a device has no IP|Letting devices send alerts to a syslog server|Letting users log in once for several services|It's the base for automation.
What is in-band management?|Managing a device over the normal production network|Managing a device through a separate cellular modem|Managing a device through its console port only|Managing a device over a dedicated management network|It's simple, but it fails when the network does.
Remote branch router is down and you can't SSH in. What would have helped?|An out-of-band link, such as a cellular modem on the console|An in-band link, such as a management VLAN on the router|A second user account, such as a local admin on the router|A monitoring tool, such as SNMP polling from head office|It gives you a way in that doesn't depend on the failed link.
Which management method is easiest for a beginner but hardest to repeat at scale?|GUI|API|SSH script|Infrastructure as code|Clicking through 100 switches is slow and error-prone.
`,
"4.1": `
What does the CIA triad stand for?|Confidentiality, integrity, availability|Control, identity, access|Certificates, integrity, authentication|Confidentiality, identity, auditing|Keep it secret, keep it correct, keep it running.
Threat, vulnerability, exploit: which is a weakness?|Vulnerability|Threat|Exploit|Risk|A threat uses an exploit against a vulnerability. Risk is likelihood times impact.
Authentication vs authorisation?|Authentication proves who you are; authorisation decides what you can do|Authorisation proves who you are; authentication decides what you can do|They mean the same thing|Authentication is only for Wi-Fi|Passport at the door, then a ticket saying which seat.
RADIUS vs TACACS+?|TACACS+ uses TCP and encrypts the whole body; RADIUS uses UDP and hides only the password|RADIUS uses TCP and encrypts the whole body; TACACS+ uses UDP and hides only the password|RADIUS is mainly for logging in to switches; TACACS+ is mainly for logging in to Wi-Fi|RADIUS is made by Cisco and separates AAA; TACACS+ is an open standard that combines it|TACACS+ suits device admin. RADIUS suits network access.
What does SAML do?|Lets one login work across different web services|Checks a device's health before it joins the network|Issues certificates to web servers and users|Adds a second factor when a user logs in|It passes identity between an identity provider and a service, giving SSO.
What is data at rest?|Data stored on a disk or backup|Data crossing the network|Data being processed in RAM|Data that was deleted|Disk encryption protects it. TLS protects data in transit.
What is a self-signed certificate's weakness?|No trusted authority vouches for it|Its encryption is weaker than normal|It can only be used by one browser|It has no expiry date or public key|Fine for a lab. Browsers will warn visitors.
What is a honeypot?|A decoy system set up to attract and study attackers|A secure system set up to store admin passwords|A hardened host used to reach protected systems|A quarantine network for devices that fail checks|A honeynet is a whole network of them.
What is geofencing?|Allowing or blocking access based on location|Putting a fence round the data centre|Splitting a network by floor|Encrypting GPS data|For example, blocking logins from outside the UK.
Which rules apply to a shop that takes card payments?|PCI DSS|GDPR only|SAML|802.1X|GDPR covers personal data of people in the EU, and the UK has its own version.
Why put IoT devices on their own network segment?|They're often poorly secured, so a break-in stays contained|They use more bandwidth, so they need a faster network|They need fixed addresses, so DHCP can't serve them|They can't use encryption, so firewalls ignore them|The same idea applies to guest, BYOD and industrial kit.
What are SCADA and ICS?|Systems that control industrial equipment|Systems that monitor cloud servers|Systems that manage digital certificates|Systems that collect and link security logs|They're part of operational technology (OT), are often old, and should be isolated.
What is role-based access control?|Permissions given by job role rather than person by person|Permissions set by each file's owner, person by person|Permissions that change with the time of day or location|Permissions given by security labels such as secret|Move someone to a new role and their access changes with it.
`,
"4.2": `
What is VLAN hopping?|Getting traffic onto a VLAN you shouldn't reach|Filling a switch's MAC table so it floods frames|Answering ARP requests with a false MAC address|Copying a real network name to trick Wi-Fi users|It uses switch spoofing or double tagging. Turn off auto trunking and change the native VLAN.
What does MAC flooding do to a switch?|Fills the MAC table so it floods frames everywhere|Makes it the root bridge so traffic passes through it|Uses up its DHCP pool so new clients can't connect|Overloads its power budget so phones turn off|The attacker can then see traffic meant for others. Port security stops it.
What is ARP poisoning used for?|Making traffic for one device go to the attacker|Making a switch run out of space for MAC addresses|Making clients take a false address from DHCP|Making a website name lead to the wrong server|It's a common route to an on-path attack on a LAN.
What is an evil twin?|A fake access point copying a real SSID|An employee's own router plugged in at work|A second DHCP server giving false settings|A stolen login used from another location|Victims connect to it and their traffic can be read.
Evil twin vs rogue access point?|An evil twin copies a real network; a rogue AP is any unauthorised AP|A rogue AP copies a real network; an evil twin is any unauthorised AP|They're both just weak signals|A rogue AP is always run by criminals|A staff member's own router plugged in at work is a rogue AP.
What does a rogue DHCP server let an attacker do?|Give clients a false gateway or DNS server|Fill the switch's MAC address table|Move clients onto a different VLAN|Crack the Wi-Fi password offline|DHCP snooping on switches blocks it.
What is an on-path attack?|The attacker sits between two parties and can read or change traffic|The attacker sends traffic from many hosts to knock a service offline|The attacker follows a member of staff through a secure door|The attacker tries a list of common passwords on many accounts|It used to be called man-in-the-middle.
DoS vs DDoS?|DoS comes from one source; DDoS comes from many|DDoS comes from one source; DoS comes from many|DoS steals data; DDoS encrypts it|DDoS only affects DNS|Botnets are used for DDoS attacks.
What is DNS poisoning?|Putting false records in a DNS cache to redirect users|Flooding a DNS server with requests to take it offline|Registering a name that looks like a real website|Reading a user's DNS lookups as they cross the network|DNSSEC helps by proving that answers are genuine.
Someone looks through bins for printed passwords. What is that?|Dumpster diving|Shoulder surfing|Tailgating|Phishing|Shred documents to stop it.
Someone watches you type your PIN. What is that?|Shoulder surfing|Tailgating|Dumpster diving|Smishing|Privacy screens help.
`,
"4.3": `
What is the first thing to change on a new network device?|The default username and password|The default MTU and port speed|The default routing protocol|The default MAC address table size|Defaults are published online.
What does 802.1X do on a switch port?|Makes a device authenticate before it gets network access|Marks each frame with the VLAN that it belongs to|Limits the port to a fixed number of MAC addresses|Combines the port with another for more bandwidth|The three roles are supplicant, authenticator and authentication server.
In 802.1X, what is the switch or access point called?|Authenticator|Supplicant|Authentication server|Certificate authority|The supplicant is the client. The server is usually RADIUS.
What does port security do?|Limits which or how many MAC addresses can use a port|Makes users log in through RADIUS before using a port|Blocks chosen TCP and UDP ports on an interface|Shuts down a port when it receives STP messages|On a violation it can shut the port down.
Why is MAC filtering weak on its own?|MAC addresses are easy to spoof|It only works on fibre|It slows the network by half|It needs a certificate|An attacker can copy an allowed address.
What is at the end of most ACLs, even if you don't see it?|An implicit deny|An implicit allow|A log server|A default route|Anything not allowed above is blocked, so order matters.
In what order does an ACL check its rules?|Top to bottom, stopping at the first match|Bottom to top|Most specific first, wherever it is|All rules, then an average|Put specific rules above general ones.
What is a screened subnet?|A zone between the internet and the internal network for public servers|A zone where infected or unpatched devices are held until they're fixed|A private zone for management traffic that users can't see|A zone for guest devices that only reaches the internet|It was called a DMZ. Web and mail servers go there.
URL filtering vs content filtering?|URL filtering blocks by address; content filtering looks at what's in the page or file|Content filtering blocks by address; URL filtering looks at what's in the page or file|URL filtering only works on email links; content filtering only works on attachments|URL filtering runs on switches at layer 2; content filtering runs on routers at layer 3|Many firewalls do both.
What should you do with unused switch ports?|Shut them down and put them in an unused VLAN|Set them as trunks so they're ready for new switches|Leave them on in VLAN 1 so they're easy to find|Turn on PoE so any new device gets power|Otherwise anyone can plug in.
What is NAC?|Checking a device's identity and health before letting it on|Copying traffic so a security tool can inspect it|Limiting which IP addresses can pass a firewall|Translating private addresses to a public one|It can move an unpatched laptop to a quarantine network.
`,
"5.1": `
First step of the CompTIA troubleshooting method?|Identify the problem|Establish a theory|Test the theory|Document everything|Gather information, question users, find what changed, and duplicate it if you can.
What comes straight after establishing a theory of probable cause?|Test the theory|Implement the fix|Verify functionality|Document findings|If the theory is wrong, make a new one or escalate.
Your theory is confirmed. What next?|Establish a plan of action|Document the findings|Verify full functionality|Question the users|Think about side effects before you touch anything.
You've applied the fix. What next?|Verify full system functionality and add preventive measures|Document the findings, then close the ticket straight away|Establish a new theory of probable cause and test it|Escalate to a senior engineer so they can approve it|Documenting comes last, after you know it works.
What is the last step?|Document findings, actions, outcomes and lessons learned|Verify full system functionality and add preventive measures|Test the theory and work out the next steps|Establish a plan of action and note possible effects|It saves time the next time it happens.
What does "question the obvious" mean?|Check simple causes first, such as cables and power|Ask the user the same questions more than once|Assume the simple causes were already checked|Start with complex causes, such as firmware bugs|It's part of establishing a theory.
What is the divide-and-conquer approach?|Start in the middle of the OSI model and move up or down|Start at the physical layer and work up to the application|Give each half of the network to a different engineer|Replace half the parts at a time until it works|A successful ping, for example, clears layers 1 to 3.
Several problems are reported at once. What should you do?|Approach each one separately|Fix them all with one change|Pick the easiest and ignore the rest|Reboot everything|One change at a time tells you what worked.
Which question helps most when identifying a problem?|Has anything changed recently?|Which laptop brand do you like?|How old is the building?|Who should we blame?|Most faults follow a change.
Your theory was wrong and you're out of ideas and access. What do you do?|Escalate|Close the ticket|Implement it anyway|Tell the user to wait|Pass on what you've already tried.
`,
"5.2": `
What do CRC errors on an interface usually point to?|A bad cable, connector or interference|A wrong subnet mask or gateway|A full DHCP scope or short lease|A missing route or bad metric|Frames are arriving damaged, so look at layer 1.
What is a runt?|A frame smaller than 64 bytes|A frame bigger than the maximum|A slow router|A broken connector|Giants are oversized. Runts often come from collisions or duplex problems.
What is a giant?|A frame larger than the maximum allowed size|A frame smaller than the 64-byte minimum|A frame that arrives with a wrong checksum|A frame sent to every device in the VLAN|An MTU mismatch is a common cause.
A port shows error-disabled. What happened?|The switch shut it down after a fault or rule violation|An administrator turned it off with the shutdown command|The device at the other end is switched off or unplugged|The switch is waiting for spanning tree to finish|Port security or BPDU guard often causes it. Fix the cause, then re-enable it.
A port shows administratively down. Why?|Someone shut it down in the config|The cable is broken|Port security was triggered|The switch overheated|Use no shutdown to bring it back.
What is attenuation?|Signal getting weaker over distance|Signals leaking between pairs|Two devices sending at once|A cable wired back to front|Shorten the run or add a switch or repeater.
What is crosstalk?|Signal from one wire pair interfering with another|Signal from motors or lights entering the cable|Signal fading as it travels along the cable|Signal bouncing back from a broken wire|Untwisting too much cable at the connector is a classic cause.
A fibre link stays down after new patching. Simple first check?|Whether transmit and receive are swapped|Whether the VLAN is in the database|Whether the MTU matches at both ends|Whether the switch has enough PoE|TX on one end must go to RX on the other.
What happens if you put a multimode transceiver on single-mode fibre?|The link is likely to fail or be unreliable|The link works, but only at half duplex|The link works, and over a longer distance|The link comes up, but only one VLAN passes|Fibre type, wavelength and transceivers must match at both ends.
Several PoE cameras drop out when a new one is added. Likely cause?|The switch's PoE power budget is used up|The cameras share a MAC address|DNS has failed|The subnet mask is wrong|Check power use on the switch and add budget or an injector.
Power at the switch port for 802.3af, 802.3at and 802.3bt Type 4?|15.4 W, 30 W, up to about 90 W|7 W, 15.4 W, up to about 30 W|30 W, 60 W, up to about 120 W|12 W, 25 W, up to about 50 W|af is PoE, at is PoE+, bt is PoE++. Devices get a little less because of cable loss.
A cable runs next to fluorescent lights and drops frames. Best fix?|Move it, or use shielded cable or fibre|Swap it for a longer unshielded cable|Lower the port speed and turn off PoE|Move the switch port to another VLAN|Lights and motors cause electromagnetic interference. Fibre is immune.
Output drops keep rising on an uplink. What does that suggest?|The link is congested|The cable is unplugged|The IP is duplicated|The clock is wrong|There's more traffic than it can send. Add bandwidth or use QoS.
`,
"5.3": `
A PC has 169.254.20.7. What's wrong?|It couldn't reach a DHCP server|It couldn't reach a DNS server|It has the wrong subnet mask|It has the same IP as another PC|Check the link, VLAN, DHCP relay and scope.
New devices can't get an address but old ones work. Likely cause?|The DHCP pool is exhausted|The DNS cache is full|The gateway is wrong|The root bridge moved|Make the scope bigger or shorten the lease.
A PC reaches local devices but nothing else. Check first?|Its default gateway|Its MAC address|The SSID|Its hostname|Local traffic doesn't need the gateway. Everything else does.
Two PCs keep losing connection by turns, with an IP conflict warning. Why?|They have the same IP address|They share a VLAN|They use different DNS servers|One has a static MAC|Often a static address inside the DHCP range. Use an exclusion or reservation.
A PC can reach some hosts in its own subnet but not others. Suspect?|The wrong subnet mask|A failed DNS server|The wrong proxy|A slow disk|With the wrong mask, it misjudges which hosts are local.
The whole network slows to a halt after someone adds a cable between two switches. Cause?|A switching loop|DNS poisoning|A full DHCP scope|Channel overlap|A broadcast storm. Check that STP is on.
A user moved desks and now gets the wrong subnet. Check first?|The VLAN on the new switch port|The lease time on the DHCP server|The speed of the new switch port|The DNS server on the user's PC|VLAN decides which subnet you land in.
A slow old switch has become the STP root bridge. How do you fix it?|Lower the bridge priority on the switch that should be root|Raise the bridge priority on the switch that should be root|Lower the bridge priority on the slow old switch|Turn off STP on the ports between the switches|Lowest bridge ID wins.
Which port role points toward the root bridge?|Root port|Designated port|Blocked port|Trunk port|Each non-root switch has one root port, its cheapest path to the root.
A router drops traffic for an unknown network. What's missing?|A matching route or a default route|A MAC address for the unknown network|A DNS record for the unknown network|A VLAN tag for the unknown network|With no match in the routing table, the packet is dropped.
Users can ping a server but not open its website after a firewall change. Suspect?|An ACL blocking the web port|A missing route to the server|A wrong MAC on the server|A bad cable to the server|Ping is ICMP, so it can pass while TCP 443 is blocked.
`,
"5.4": `
Latency vs jitter?|Latency is delay; jitter is how much the delay varies|Jitter is delay; latency is how much it varies|Both mean lost packets|Latency is for Wi-Fi only|Jitter is what makes voice calls choppy.
Bandwidth vs throughput?|Bandwidth is the maximum; throughput is what you really get|Throughput is the maximum; bandwidth is what you really get|They're the same|Bandwidth is for fibre only|Overhead, errors and congestion all lower throughput.
Voice calls sound choppy when the link is busy. Best fix?|QoS to prioritise voice|A bigger subnet|A new DNS server|A longer DHCP lease|Voice needs little bandwidth but low delay and jitter.
Wi-Fi is slow in an office where nearby APs all use channel 6. Cause?|Co-channel interference|Attenuation|DHCP exhaustion|An on-path attack|Spread them over 1, 6 and 11, or use 5 GHz.
A laptop stays on a distant AP when a closer one is available. What's the problem?|Poor roaming|A captive portal|VLAN hopping|A wrong gateway|These are called sticky clients. Lower the AP power or tune roaming settings.
Wi-Fi is fine except in one meeting room. How do you investigate?|Do a site survey or heat map|Change the DNS server|Replace the core switch|Extend the lease time|It shows whether the room is in a coverage gap.
What is a bottleneck?|One slow point that limits the whole path|One link that is only used as a backup|One device that sends far too many broadcasts|One packet that arrives later than the rest|For example, a 100 Mb/s port in the middle of a gigabit path.
Which household item is known for 2.4 GHz interference?|Microwave oven|Kettle|LED torch|Toaster|Bluetooth and older cordless phones also share the band.
Clients keep being kicked off Wi-Fi at random. Which attack could it be?|Disassociation or deauthentication|VLAN hopping or double tagging|DNS spoofing or cache poisoning|MAC flooding or port scanning|It can also be simple interference or a weak signal.
Too many devices fighting to use the same medium is called what?|Contention|Attenuation|Encapsulation|Convergence|Wi-Fi is shared, so every extra client on a channel adds to it.
Signal strength of -80 dBm is what?|Weak|Excellent|Impossible|Too strong|Closer to 0 is stronger. Around -67 dBm or better suits voice.
`,
"5.5": `
Which tool finds which cable is which in a bundle?|Toner probe|Cable tester|Loopback plug|Wi-Fi analyser|Also called a fox and hound.
Which tool checks a cable's wiring for opens, shorts and miswires?|Cable tester|Toner probe|Visual fault locator|Network tap|It checks each pin from end to end.
Which tool finds a break in a fibre with visible red light?|Visual fault locator|Cable tester|Toner probe|Spectrum analyser|Light leaks out at the break.
What does a network tap do?|Copies traffic passing through a link so you can capture it|Sends a tone down a cable so you can find the other end|Blocks traffic on a link that matches a known attack|Adds power to a link so it can run a camera|It's hardware. Port mirroring does a similar job in software.
Which tool shows nearby SSIDs, channels and signal?|Wi-Fi analyser|Toner probe|nslookup|Protocol analyser|Use it to choose a clear channel.
Which tool captures and decodes packets?|Protocol analyser, such as Wireshark|Port scanner, such as Nmap|Wi-Fi analyser, such as a heat mapper|Cable certifier, such as a Fluke|tcpdump does it on the command line.
Which command shows which port each MAC address is on?|show mac-address-table|show ip interface brief|show running-config|show arp|Handy for finding where a device is plugged in.
Which command shows CRC errors and port status?|show interface|show vlan|show route|show arp|Look at counters, speed and duplex.
Which protocol shows directly connected neighbours on any vendor's kit?|LLDP|CDP|SNMP|ARP|CDP does the same but is Cisco's own.
What does Nmap do?|Finds hosts and open ports|Shows MAC tables|Maps cables|Tests DNS records|Only scan networks you have permission to scan.
Which command shows your PC's current connections and listening ports?|netstat|ping|arp|dig|Add -ano on Windows for process IDs.
Which command shows where the path to a server stops?|traceroute or tracert|nslookup or dig|netstat or ss|ipconfig or ip addr|It lists each router on the way.
Which command shows PoE use on a switch?|show power|show vlan|show config|show route|On Cisco it's show power inline.
`,
};

// Typed commands: [objective, question, template or null, [accepted answers], hint]
// Put exactly ____ in the template where the answer goes. The first accepted answer is the one shown.
const NP_COMMANDS = [
["5.5", "Windows: show full IP settings, including MAC and DNS servers.", null, ["ipconfig /all"], "The IP command, with a switch meaning 'everything'."],
["5.5", "Windows: give up the current DHCP address.", "ipconfig ____", ["/release"], "Let it go."],
["5.5", "Windows: ask DHCP for an address again.", "ipconfig ____", ["/renew"], "What you do with a library book."],
["5.5", "Windows: clear the DNS cache.", null, ["ipconfig /flushdns"], "Same tool, with a switch about flushing."],
["5.5", "Windows: trace the route to 8.8.8.8.", "____ 8.8.8.8", ["tracert"], "Linux says traceroute. Windows shortens it."],
["5.5", "Windows: list connections with numbers and process IDs.", "netstat ____", ["-ano", "/ano", "-aon", "-noa", "-nao", "-oan", "-ona"], "Three letters: all, numeric, owning process."],
["5.5", "Show the ARP table.", "arp ____", ["-a", "/a"], "Short for all."],
["5.5", "Look up mail servers for example.com with nslookup.", "nslookup -type=____ example.com", ["mx"], "The record for mail exchange."],
["5.5", "Linux: look up only the IPv6 address record for example.com.", "dig example.com ____", ["AAAA", "aaaa"], "Four of the same letter."],
["5.5", "Linux: do a reverse lookup on 8.8.8.8 with dig.", "dig ____ 8.8.8.8", ["-x"], "One letter, marks the spot."],
["5.5", "Linux: show this machine's IP addresses.", "ip ____", ["addr", "a", "address", "addr show", "a show", "address show"], "Short for address."],
["2.1", "Linux: show the routing table.", "ip ____", ["route", "r", "route show", "r show"], "The word for a path."],
["5.5", "Linux: capture traffic on eth0 without looking up names.", "tcpdump -n ____ eth0", ["-i"], "One letter for interface."],
["5.5", "Linux: capture only web traffic on port 443.", "tcpdump -i eth0 ____ 443", ["port", "tcp port"], "The word for the number a service listens on."],
["5.5", "Nmap: find live hosts without scanning ports.", "nmap ____ 192.168.1.0/24", ["-sn"], "s for scan, n for no ports."],
["5.5", "Nmap: check what service versions are running.", "nmap ____ 192.168.1.10", ["-sV"], "s for scan, capital V for version."],
["5.5", "Cisco: list interfaces with IPs and status, one per line.", "show ip interface ____", ["brief", "br", "bri"], "Another word for short."],
["5.5", "Cisco: show which MAC is on which port.", "show ____", ["mac address-table", "mac-address-table"], "The table of MAC addresses, literally."],
["5.3", "Cisco: show the routing table.", "show ____", ["ip route"], "Two words: the protocol, then the path."],
["2.2", "Cisco: list VLANs and their ports, one per line.", "show vlan ____", ["brief", "br"], "Another word for short."],
["2.2", "Cisco: make a port carry several VLANs.", "switchport mode ____", ["trunk"], "Trees and elephants have one."],
["2.2", "Cisco: put an access port in VLAN 20.", "switchport ____ vlan 20", ["access"], "The opposite of a trunk port."],
["5.2", "Cisco: bring up a port that's administratively down.", null, ["no shutdown", "no shut"], "Undo a command by putting 'no' in front."],
["2.1", "Cisco: add a default route via 203.0.113.1.", "ip route ____ 203.0.113.1", ["0.0.0.0 0.0.0.0"], "All zeros for the network and all zeros for the mask."],
["3.4", "Cisco: relay DHCP requests to the server at 10.0.0.5.", "ip ____ 10.0.0.5", ["helper-address"], "The address that lends a hand."],
["3.1", "Cisco: save the running config so it survives a reboot.", "copy running-config ____", ["startup-config", "start"], "What it loads when it starts."],
];
