// Add your own cards: put a "question|answer" line under any topic.
// New topic? Copy a block and rename it. Don't use backticks inside a card.
const DECK = {
"A+ Hardware": `
What is the difference between RAM and storage?|RAM is volatile working memory, cleared at power off. Storage (SSD/HDD) keeps data without power.
What does POST do?|Power-On Self-Test: checks core hardware before the OS loads.
Which RAM form factor do laptops usually use?|SO-DIMM.
What is ECC RAM for?|Detects and corrects single-bit memory errors. Used in servers and workstations.
RAID 0: how many disks minimum, and what does it give?|2 disks. Striping: speed, no redundancy.
RAID 1: how many disks minimum, and what does it give?|2 disks. Mirroring: survives one disk failing.
RAID 5: how many disks minimum, and what does it give?|3 disks. Striping with parity: survives one disk failing.
RAID 10: how many disks minimum, and what is it?|4 disks. A stripe across mirrored pairs.
SATA III maximum line rate?|6 Gb/s.
What is M.2: a form factor or a protocol?|A form factor. An M.2 drive can use SATA or NVMe (PCIe).
What does a failing CMOS battery typically cause?|Wrong date/time and BIOS settings resetting.
Laser printer process: name the 7 steps in order.|Processing, charging, exposing, developing, transferring, fusing, cleaning.
Which laser printer part bonds toner to paper?|The fuser (heat and pressure).
Which printer type uses an ink ribbon and can print multipart forms?|Impact (dot matrix).
Which display panel usually has the best viewing angles and colour: TN or IPS?|IPS.
What does TPM store or protect?|Cryptographic keys, for example for BitLocker.
`,
"A+ Networking": `
What does DHCP do?|Automatically gives devices an IP address, subnet mask, gateway and DNS server.
What does DNS do?|Resolves names to IP addresses.
What does an address starting 169.254 mean?|APIPA: the device could not get an address from DHCP.
List the three private IPv4 ranges.|10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
Ports for HTTP and HTTPS?|80 and 443.
Port for RDP?|3389.
Ports for FTP?|20 (data) and 21 (control).
Port for SSH, and for Telnet?|SSH 22, Telnet 23.
Ports for SMTP?|25, and 587 for authenticated submission.
Ports for POP3 and IMAP (unencrypted and secure)?|POP3 110 / 995. IMAP 143 / 993.
Port for DNS?|53 (UDP and TCP).
Ports for DHCP?|UDP 67 (server) and 68 (client).
Port for SMB?|445.
TCP vs UDP?|TCP is connection-based and reliable. UDP is connectionless, faster, no delivery guarantee.
Switch vs router?|A switch connects devices within a network using MAC addresses. A router connects networks using IP addresses.
Which Wi-Fi bands and which travels further?|2.4, 5 and 6 GHz. 2.4 GHz travels further.
Non-overlapping 2.4 GHz channels in the UK/US standard plan?|1, 6 and 11.
What is a VLAN?|A logical network that splits one physical switch network into separate broadcast domains.
What does a default gateway do?|Takes traffic destined for other networks. Usually the router.
What is PoE?|Power over Ethernet: power and data down one network cable.
`,
"Network+ Basics": `
Name the 7 OSI layers from 1 to 7.|Physical, Data Link, Network, Transport, Session, Presentation, Application.
Which OSI layer do switches mainly work at? Routers?|Switches layer 2. Routers layer 3.
How many usable hosts in a /24?|254.
How many usable hosts in a /26?|62.
What subnet mask is /27?|255.255.255.224.
What does ARP do?|Finds the MAC address for an IPv4 address on the local network.
What does NAT do?|Translates private addresses to a public address (and back).
How long is an IPv6 address?|128 bits.
What does an IPv6 link-local address start with?|fe80
DNS record types: A, AAAA, CNAME, MX?|A = IPv4, AAAA = IPv6, CNAME = alias, MX = mail server.
What is a trunk port?|A switch port carrying several VLANs, tagged using 802.1Q.
What does STP prevent?|Layer 2 switching loops.
`,
"Windows": `
Command to see full IP configuration?|ipconfig /all
Commands to release and renew a DHCP lease?|ipconfig /release then ipconfig /renew
Command to clear the DNS cache?|ipconfig /flushdns
What does sfc /scannow do?|Checks and repairs protected Windows system files.
What does chkdsk /r do?|Checks the disk, finds bad sectors and recovers readable data.
Command to force a Group Policy update?|gpupdate /force
Open Services, Device Manager and Event Viewer from Run?|services.msc, devmgmt.msc, eventvwr.msc
What does msconfig help with?|Startup and boot settings, such as booting into Safe Mode.
What shows which hop a connection fails at?|tracert
What does nslookup test?|DNS name resolution.
Where do you check what is using CPU and RAM right now?|Task Manager (or Resource Monitor).
NTFS and share permissions both apply over the network. Which wins?|The most restrictive combined result.
`,
"Active Directory": `
What is Active Directory?|Microsoft's directory service for managing users, computers, groups and access in a domain.
What is a domain controller?|A server running AD DS that authenticates users and holds the directory.
OU vs security group?|An OU organises objects and is where GPOs are linked. A security group grants permissions.
A user is locked out. What do you do first?|Verify who they are, then unlock in ADUC and find out why it locked.
Locked vs disabled account?|Locked: too many bad passwords. Disabled: switched off by an admin.
Leaver: disable or delete the account first?|Disable, remove access, move it to a leavers OU. Delete later per policy.
What is a GPO?|Group Policy Object: settings applied to users or computers in a site, domain or OU.
Order Group Policy is applied in?|Local, Site, Domain, OU (LSDOU). Later ones usually win.
`,
"Security": `
What is phishing?|A fake message trying to get credentials, money or a malware click.
What are the MFA factor types?|Something you know, have and are (plus location or behaviour).
What is least privilege?|Give only the access needed for the job.
What is the 3-2-1 backup rule?|3 copies, on 2 types of media, 1 off site.
What does ransomware do?|Encrypts your data and demands payment.
First thing to do with a machine you suspect has malware?|Disconnect it from the network (quarantine), then follow the removal process.
Symmetric vs asymmetric encryption?|Symmetric uses one shared key. Asymmetric uses a public and private key pair.
What is tailgating?|Following an authorised person through a secure door.
Which Wi-Fi security should you pick today?|WPA3, or WPA2-AES if WPA3 is not supported.
`,
"Troubleshooting": `
CompTIA troubleshooting method: the six steps?|1 Identify the problem. 2 Theory of probable cause. 3 Test it. 4 Plan and implement the fix. 5 Verify full functionality and prevent recurrence. 6 Document.
CompTIA malware removal: first three steps?|1 Verify symptoms. 2 Quarantine the system. 3 Disable System Restore (Windows Home).
PC has no power at all. What do you check first?|Wall socket, cable, PSU switch, then the PSU itself.
PC powers on but beeps and shows nothing. Likely area?|A POST hardware fault, often RAM or graphics. Check the board's beep codes.
User can reach 8.8.8.8 but not google.com. Likely cause?|DNS.
Only one user cannot reach a shared drive. Where do you look?|Their group membership, mapped drive and credentials.
Laser printout has repeating marks. Likely cause?|A damaged or dirty drum or roller.
Phone battery is swollen. What do you do?|Stop using and charging it, replace it and dispose of it safely.
`,
"Linux": `
Command to list all files including hidden, with details?|ls -la
What does chmod 755 set?|Owner read/write/execute; group and others read/execute.
Command to search for text inside files?|grep
How do you see running processes?|ps aux, or top.
What does sudo do?|Runs a command with another user's privileges, root by default.
Command to see disk free space?|df -h
How do you check a service's status on a systemd distro?|systemctl status name
Where are most system logs kept?|/var/log (also journalctl).
`
};
