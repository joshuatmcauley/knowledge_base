// Add your own cards: question|right answer|wrong|wrong|wrong
// Topics named "Group: Section" share one home screen tile.
// One card per line. Don't use | or backticks inside the text.
const DECK = {
"A+: Hardware": `
What is the difference between RAM and storage?|RAM is volatile; storage keeps data without power|Storage is volatile; RAM keeps data without power|Both lose data when powered off|RAM is for files; storage is for running programs
What does POST do?|Checks core hardware before the OS loads|Loads device drivers after the OS starts|Updates the BIOS firmware at startup|Checks the hard drive for bad sectors
Which RAM form factor do laptops usually use?|SO-DIMM|DIMM|RIMM|SIMM
What is ECC RAM for?|Detecting and correcting memory errors|Encrypting data held in memory|Increasing memory clock speed|Sharing memory with the graphics card
RAID 0: minimum disks and what it gives?|2 disks, striping with no redundancy|2 disks, mirroring|3 disks, striping with parity|4 disks, striped mirrors
RAID 1: minimum disks and what it gives?|2 disks, mirroring|2 disks, striping with no redundancy|3 disks, mirroring with parity|4 disks, striped mirrors
RAID 5: minimum disks and what it gives?|3 disks, striping with parity|2 disks, striping with parity|3 disks, mirroring|4 disks, double parity
RAID 10: minimum disks and what is it?|4 disks, a stripe across mirrored pairs|3 disks, a stripe with parity|2 disks, a mirror of stripes|5 disks, a stripe with double parity
SATA III maximum line rate?|6 Gb/s|3 Gb/s|6 GB/s|12 Gb/s
What is M.2?|A form factor that can carry SATA or NVMe|A protocol that replaces NVMe|A type of SATA cable|A RAM slot standard
What does a failing CMOS battery typically cause?|Date, time and BIOS settings resetting|Random blue screens under load|The hard drive losing files|The PSU fan stopping
Laser printer steps in order?|Processing, charging, exposing, developing, transferring, fusing, cleaning|Processing, exposing, charging, developing, fusing, transferring, cleaning|Charging, processing, developing, exposing, transferring, cleaning, fusing|Processing, charging, developing, exposing, fusing, transferring, cleaning
Which laser printer part bonds toner to paper?|Fuser|Transfer roller|Imaging drum|Corona wire
Which printer type can print multipart forms?|Impact|Laser|Inkjet|Thermal
Which panel usually has the best viewing angles and colour?|IPS|TN|VA|CCFL
What does a TPM store or protect?|Cryptographic keys|BIOS update files|The boot loader partition|Browser passwords only
`,
"A+: Networking": `
What does DHCP do?|Assigns IP settings to devices automatically|Resolves names to IP addresses|Translates private addresses to public ones|Finds the MAC address for an IP
What does DNS do?|Resolves names to IP addresses|Assigns IP addresses to devices|Routes packets between networks|Encrypts web traffic
What does an address starting 169.254 mean?|No DHCP response, so APIPA was used|DNS is not resolving|It is a loopback address|It is a public address
Which is NOT a private IPv4 range?|172.32.0.0/12|10.0.0.0/8|172.16.0.0/12|192.168.0.0/16
Ports for HTTP and HTTPS?|80 and 443|80 and 8080|443 and 80|21 and 443
Port for RDP?|3389|3306|5900|389
Ports for FTP?|20 and 21|22 and 23|67 and 68|80 and 21
Ports for SSH and Telnet?|SSH 22, Telnet 23|SSH 23, Telnet 22|SSH 21, Telnet 23|SSH 22, Telnet 25
Ports used by SMTP?|25 and 587|110 and 995|143 and 993|23 and 465
Ports for POP3 (plain and secure)?|110 and 995|143 and 993|25 and 587|110 and 993
Port for DNS?|53|67|80|389
Ports for DHCP?|UDP 67 and 68|TCP 67 and 68|UDP 53 and 54|UDP 161 and 162
Port for SMB?|445|443|389|3389
TCP vs UDP?|TCP is reliable; UDP is connectionless|UDP is reliable; TCP is connectionless|Both guarantee delivery|TCP is used only for streaming
Switch vs router?|A switch uses MACs in a network; a router joins networks by IP|A switch uses IPs to join networks; a router uses MACs|A switch only works wirelessly; a router is wired|They do the same job at layer 1
Which 2.4/5/6 GHz Wi-Fi band travels furthest?|2.4 GHz|5 GHz|6 GHz|All travel the same
Non-overlapping 2.4 GHz channels?|1, 6, 11|1, 5, 10|2, 6, 10|1, 7, 14
What is a VLAN?|A logical split of a switched network|An encrypted tunnel over the internet|A wireless version of a LAN|A network spanning multiple cities
What does a default gateway do?|Takes traffic destined for other networks|Resolves hostnames|Hands out IP addresses|Blocks all inbound traffic
What is PoE?|Power and data over one network cable|Ethernet over mains power wiring|A point-to-point encryption protocol|A fibre optic standard
`,
"Network+": `
OSI layers from 1 to 7?|Physical, Data Link, Network, Transport, Session, Presentation, Application|Physical, Network, Data Link, Transport, Session, Presentation, Application|Physical, Data Link, Transport, Network, Session, Presentation, Application|Physical, Data Link, Network, Transport, Presentation, Session, Application
OSI layers for switches and routers (typical)?|Switch 2, router 3|Switch 3, router 2|Switch 1, router 2|Switch 2, router 4
Usable hosts in a /24?|254|256|255|128
Usable hosts in a /26?|62|64|30|126
Subnet mask for /27?|255.255.255.224|255.255.255.192|255.255.255.240|255.255.255.248
What does ARP do?|Finds the MAC address for a local IPv4 address|Finds the IP address for a hostname|Assigns MAC addresses to devices|Reports routing errors
What does NAT do?|Translates between private and public addresses|Translates names to addresses|Tags frames with VLAN IDs|Prevents switching loops
How long is an IPv6 address?|128 bits|64 bits|32 bits|256 bits
An IPv6 link-local address starts with?|fe80|ff00|2001|fc00
Which DNS record points a name to a mail server?|MX|A|CNAME|AAAA
What is a trunk port?|A switch port carrying several tagged VLANs|A port that connects only one PC|A disabled spare port|The router's internet port
What does STP prevent?|Layer 2 switching loops|IP address conflicts|DNS spoofing|Packet fragmentation
`,
"A+: Windows": `
Command to see full IP configuration?|ipconfig /all|ipconfig /renew|netstat -an|ping -a
Commands to release then renew a DHCP lease?|ipconfig /release, ipconfig /renew|ipconfig /flushdns, ipconfig /all|netsh release, netsh renew|ipconfig /reset, ipconfig /start
Command to clear the DNS cache?|ipconfig /flushdns|ipconfig /displaydns|nslookup /clear|ipconfig /registerdns
What does sfc /scannow do?|Checks and repairs protected system files|Scans for malware|Checks the disk for bad sectors|Updates all drivers
What does chkdsk /r do?|Finds bad sectors and recovers readable data|Repairs the Windows registry|Restores deleted files from backup|Defragments the drive
Command to force a Group Policy update?|gpupdate /force|gpresult /r|gpedit /refresh|net policy /update
Command to open Device Manager from Run?|devmgmt.msc|services.msc|diskmgmt.msc|eventvwr.msc
What is msconfig used for?|Startup and boot settings|Managing disk partitions|Editing user accounts|Viewing system logs
Command showing each hop to a destination?|tracert|ping|nslookup|netstat
What does nslookup test?|DNS name resolution|Disk health|Open TCP ports|Network cable continuity
Where do you check live CPU and RAM use?|Task Manager|Event Viewer|Device Manager|Disk Management
NTFS and share permissions over the network: which applies?|The most restrictive combined result|Share permissions only|NTFS permissions only|The least restrictive result
`,
"Active Directory": `
What is Active Directory?|Microsoft's directory service for a domain|A Windows antivirus tool|A file system used by servers|A remote desktop protocol
What is a domain controller?|A server that authenticates users and holds the directory|A router that manages domain names|A PC that has joined a domain|A server that hosts public websites
OU vs security group?|OUs organise and take GPOs; groups grant permissions|OUs grant permissions; groups take GPOs|Both exist only to grant permissions|OUs hold users; groups hold only computers
A user is locked out. What do you do first?|Verify who they are|Reset their password straight away|Delete and recreate the account|Restart the domain controller
Locked vs disabled account?|Locked: bad passwords. Disabled: turned off by an admin|Locked: turned off by an admin. Disabled: bad passwords|Both happen after bad passwords|Disabled accounts unlock themselves after a timer
What should happen first to a leaver's account?|Disable it|Delete it|Rename it|Leave it active for a month
What is a GPO?|Settings applied to users or computers|A group of users sharing a mailbox|A backup of the directory|A type of security certificate
Order Group Policy is applied in?|Local, Site, Domain, OU|Site, Local, Domain, OU|OU, Domain, Site, Local|Local, Domain, Site, OU
`,
"Security": `
What is phishing?|A fake message to steal details or deliver malware|Scanning a network for open ports|Guessing passwords by brute force|Flooding a server with traffic
Which is an example of MFA?|Password plus authenticator code|Password plus security question|Two different passwords|Username plus password
What is least privilege?|Only the access needed for the job|Everyone gets admin when busy|Access based on length of service|No access until a manager is present
What is the 3-2-1 backup rule?|3 copies, 2 media types, 1 off site|3 backups a day, 2 drives, 1 cloud|3 media types, 2 copies, 1 off site|3 sites, 2 copies, 1 media type
What does ransomware do?|Encrypts data and demands payment|Secretly records keystrokes|Shows unwanted adverts|Copies itself without any payload
First thing to do with a suspected infected PC (of these)?|Disconnect it from the network|Reinstall Windows|Run a disk defrag|Email all staff from it
Symmetric vs asymmetric encryption?|Symmetric shares one key; asymmetric uses a key pair|Symmetric uses a key pair; asymmetric shares one key|Both use a single key|Asymmetric uses no keys
What is tailgating?|Following someone through a secure door|Watching someone type a password|Searching bins for information|Phoning while posing as IT
Best Wi-Fi security choice today?|WPA3|WEP|WPA|WPS
`,
"A+: Troubleshooting": `
First step of the CompTIA troubleshooting method?|Identify the problem|Establish a theory of probable cause|Document findings|Plan and implement the fix
Last step of the CompTIA troubleshooting method?|Document findings, actions and outcomes|Verify full functionality|Test the theory|Implement the solution
CompTIA malware removal: what follows verifying symptoms?|Quarantine the system|Disable System Restore|Run a full scan|Educate the user
PC has no power at all. What do you check first?|Wall socket, cable and PSU switch|Motherboard replacement|RAM seating|Boot order in BIOS
PC powers on, beeps and shows nothing. Likely area?|Hardware failing POST|A corrupt user profile|DNS settings|A broken OS update
User can reach 8.8.8.8 but not google.com. Likely cause?|DNS|DHCP|Faulty network cable|Wrong default gateway
Only one user can't reach a shared drive. Check first?|Their access and mapped drive|The file server's power supply|The building's internet line|The DHCP scope size
Repeating marks on laser printouts. Likely cause?|Damaged or dirty drum or roller|Wrong paper tray selected|Low printer memory|Network congestion
A phone battery is swollen. What do you do?|Stop using it and replace it safely|Press it flat and carry on|Charge it fully to reset it|Put it in the freezer
`,
"Linux": `
Command to list all files, including hidden, with details?|ls -la|ls -h|dir /a|cat -a
What does chmod 755 set?|Owner rwx; group and others r-x|Everyone rwx|Owner rw; group and others r|Owner rwx; group and others nothing
Command to search for text inside files?|grep|find|locate|which
Command to see running processes?|ps aux|ls -p|df -h|uname -a
What does sudo do?|Runs a command as another user, root by default|Shuts the system down|Switches off file permissions|Installs updates automatically
Command to see free disk space?|df -h|du -sh|free -h|ls -s
Check a service's status on systemd?|systemctl status name|service list name|journalctl start name|ps status name
Where are most system logs kept?|/var/log|/etc/log|/home/log|/usr/bin
`,
"OverTheWire Bandit": `
How do you log in to Bandit level 0?|ssh bandit0@bandit.labs.overthewire.org -p 2220|ssh bandit.labs.overthewire.org -u bandit0 -P 22|telnet bandit0@bandit.labs.overthewire.org 2220|ssh bandit0@overthewire.org:2220
How do you read a file named - in the current folder?|cat ./-|cat -|cat "-"|cat --
How do you read a file with spaces in its name?|Put the name in quotes|Use cat -s|Replace spaces with commas|It cannot be read directly
Which command shows hidden files?|ls -a|ls -h|ls -r|cat -A
Which command tells you what type of data a file holds?|file|type -f|stat -t|head
Find files of exactly 1033 bytes?|find . -type f -size 1033c|find . -type f -size 1033b|find . -bytes 1033|ls -size 1033
How do you hide "Permission denied" errors from find?|2>/dev/null|1>/dev/null|> errors.off|--quiet
Which finds lines containing a word in a file?|grep word file|find word file|cut word file|locate word file
How do you show lines that appear only once in a file?|sort, then uniq -u|uniq -u file, no sorting needed|sort -u file|grep -once
Which command pulls readable text out of a binary file?|strings|base64|xxd -r|wc
How do you decode a base64 file?|base64 -d file|base64 file|decode64 file|tr -d base64 file
Which command does a ROT13 substitution?|tr|sed -r13|cut|rev13
Which command turns a hex dump back into binary?|xxd -r|xxd|od -c|hexdump -C
How do you unpack a .tar archive?|tar -xf file.tar|tar -cf file.tar|gzip -d file.tar|unzip file.tar
How do you log in with a private SSH key?|ssh -i keyfile user@host|ssh -k keyfile user@host|ssh -p keyfile user@host|scp keyfile user@host
Which tool sends text to a port on localhost?|nc localhost PORT|ping localhost PORT|cat localhost:PORT|ssh localhost PORT
Which tool connects to a port using SSL/TLS?|openssl s_client|ssh -ssl|nc -tls13only|curl --ssh
Which tool scans for open ports?|nmap|netcat -scan-all|ifconfig|traceroute
Which command compares two files line by line?|diff|cmp -words|comm -x|grep -v
Where are scheduled cron job files often found?|/etc/cron.d|/var/cron/logs|/usr/cron|/home/cron
`
};
