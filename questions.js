// All 60 Network+ Questions with Answers and Explanations
const allQuestions = [
    {
        q: "A network technician is setting up a new switch. By default, which VLAN are all ports assigned to before any configuration takes place?",
        answers: ["VLAN 10", "VLAN 1", "VLAN 0", "VLAN 4094"],
        correct: 1,
        explanation: "All switch ports are placed in VLAN 1 by default until the administrator assigns them to another VLAN."
    },
    {
        q: "A company wants to separate the Guest Wi-Fi traffic from the Internal Staff traffic on the same physical switch. Which technology should the technician use to achieve this logical separation?",
        answers: ["Port Mirroring", "Subnetting", "VLANs", "Spanning Tree"],
        correct: 2,
        explanation: "VLANs logically separate traffic on the same physical switch, which is exactly what's needed to isolate guest and internal users."
    },
    {
        q: "A technician is configuring a link between two switches. This link needs to carry traffic for the HR, Finance, and IT VLANs simultaneously. What type of port should be configured on both ends?",
        answers: ["Console port", "Access port", "Trunk port", "Host port"],
        correct: 2,
        explanation: "A trunk port allows multiple VLANs to traverse a single link between switches using VLAN tagging."
    },
    {
        q: "Which protocol is the industry standard used to 'tag' frames so that switches know which VLAN a piece of data belongs to when it travels across a trunk link?",
        answers: ["802.1Q", "802.11ac", "802.3af", "802.1X"],
        correct: 0,
        explanation: "IEEE 802.1Q is the standard used to tag Ethernet frames so switches know which VLAN they belong to."
    },
    {
        q: "A technician plugs a PC into a switch port. The PC is supposed to be in the Sales department's network (VLAN 10). Which command would the technician use on the switch interface to ensure the PC is in the correct group?",
        answers: ["vlan 10 name Sales", "switchport mode trunk", "ip address 192.168.10.1", "switchport access vlan 10"],
        correct: 3,
        explanation: "This command assigns the switchport to VLAN 10, placing the connected PC into the correct VLAN."
    },
    {
        q: "A user reports that they can communicate with other people in their own department, but they cannot reach anyone in a different department. Both departments are on different VLANs. What is likely missing from the network?",
        answers: ["A Layer 3 device (Router or L3 Switch) to perform inter-VLAN routing", "A Layer 2 Switch", "A crossover cable", "A DNS server"],
        correct: 0,
        explanation: "Devices in different VLANs cannot communicate without routing, which requires a router or Layer 3 switch."
    },
    {
        q: "What is the primary purpose of a 'Native VLAN' on a trunk link?",
        answers: ["To encrypt all data on the trunk", "To provide extra bandwidth for voice calls", "To handle any traffic that arrives without a VLAN tag", "To prevent loops in the network"],
        correct: 2,
        explanation: "The native VLAN receives traffic that arrives without a VLAN tag on a trunk link."
    },
    {
        q: "A technician is using a 'Router-on-a-Stick' configuration. What must be created on the router's physical interface to allow it to route for multiple VLANs?",
        answers: ["Virtual IPs", "Loopback addresses", "Static routes", "Subinterfaces"],
        correct: 3,
        explanation: "Router-on-a-stick requires subinterfaces, each tagged for a specific VLAN and assigned an IP address."
    },
    {
        q: "Which of the following is a major benefit of using VLANs in a large office building?",
        answers: ["It reduces the size of broadcast domains, improving performance", "It increases the number of physical cables needed", "It allows the switch to act as a firewall for the internet", "It eliminates the need for IP addresses"],
        correct: 0,
        explanation: "VLANs limit broadcast traffic to only devices in the same VLAN, improving performance."
    },
    {
        q: "A technician is troubleshooting a trunk link between two switches. Switch A has a native VLAN of 1, and Switch B has a native VLAN of 10. What is the most likely result?",
        answers: ["The switches will automatically fix the mismatch", "The trunk will provide double the bandwidth", "Traffic may be sent to the wrong VLAN or connectivity will be intermittent", "All ports will shut down automatically"],
        correct: 2,
        explanation: "A native VLAN mismatch can cause frames to be placed in the wrong VLAN, leading to connectivity problems."
    },
    {
        q: "A technician is troubleshooting a broken network cable. At which layer of the OSI model is the technician working?",
        answers: ["Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 1 (Physical)", "Layer 4 (Transport)"],
        correct: 2,
        explanation: "Cables, connectors, and link lights are all Physical layer components."
    },
    {
        q: "Which OSI layer is responsible for determining the best path for data to take across different networks using IP addresses?",
        answers: ["Layer 3", "Layer 2", "Layer 4", "Layer 5"],
        correct: 0,
        explanation: "Routing and IP addressing occur at the Network layer."
    },
    {
        q: "A switch makes forwarding decisions based on MAC addresses. At which layer of the OSI model does a standard Layer 2 switch operate?",
        answers: ["Layer 1", "Layer 4", "Layer 3", "Layer 2"],
        correct: 3,
        explanation: "Switches forward frames using MAC addresses, which is Layer 2 behavior."
    },
    {
        q: "Which layer of the OSI model is responsible for 'error recovery' and ensuring that data segments are delivered in the correct order using TCP?",
        answers: ["Transport Layer", "Network Layer", "Session Layer", "Presentation Layer"],
        correct: 0,
        explanation: "TCP handles reliable delivery, sequencing, and error recovery."
    },
    {
        q: "A technician is looking at an Ethernet frame. Which layer of the OSI model handles 'frames' and physical hardware addressing?",
        answers: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"],
        correct: 1,
        explanation: "Ethernet frames and MAC addresses are handled at the Data Link layer."
    },
    {
        q: "When you type a website address into a browser, which OSI layer are you interacting with directly?",
        answers: ["Presentation", "Session", "Application", "Transport"],
        correct: 2,
        explanation: "Web browsers operate at the Application layer, interacting directly with user software."
    },
    {
        q: "Which device operates at Layer 1 and simply repeats electrical signals to all connected ports, often causing collisions?",
        answers: ["Switch", "Hub", "Router", "Bridge"],
        correct: 1,
        explanation: "Hubs are Layer 1 devices that repeat signals to all ports, causing collisions."
    },
    {
        q: "A 'Packet' is the Protocol Data Unit (PDU) for which OSI layer?",
        answers: ["Layer 3", "Layer 2", "Layer 4", "Layer 7"],
        correct: 0,
        explanation: "Packets are the PDU used at the Network layer."
    },
    {
        q: "Which layer is responsible for converting data into a format that the application can understand, such as encryption or compression?",
        answers: ["Application", "Session", "Transport", "Presentation"],
        correct: 3,
        explanation: "Encryption, compression, and formatting are Presentation layer functions."
    },
    {
        q: "A technician is troubleshooting a 'No Link Light' issue on a workstation. Which layer should they investigate first?",
        answers: ["Layer 1", "Layer 3", "Layer 4", "Layer 7"],
        correct: 0,
        explanation: "'No link light' almost always indicates a physical issue."
    },
    {
        q: "A computer has an IP address of 169.254.5.10. The user cannot access the internet. What does this address indicate?",
        answers: ["The computer has a static IP", "The computer failed to reach a DHCP server and assigned itself an APIPA address", "The computer is connected to a high-speed fiber network", "The DNS server is down"],
        correct: 1,
        explanation: "169.254.x.x means the device could not reach a DHCP server."
    },
    {
        q: "Which of the following is a valid 'Private' IPv4 address used for internal networks?",
        answers: ["8.8.8.8", "204.15.20.1", "192.168.1.50", "13.1.1.1"],
        correct: 2,
        explanation: "This falls within the private IPv4 address range."
    },
    {
        q: "What is the purpose of a 'Default Gateway' on a computer?",
        answers: ["To allow the computer to communicate with devices on different networks (like the internet)", "To provide the computer with a MAC address", "To speed up local file transfers", "To assign an IP address to the computer automatically"],
        correct: 0,
        explanation: "The default gateway allows traffic to leave the local subnet."
    },
    {
        q: "How many bits are in an IPv6 address?",
        answers: ["32 bits", "128 bits", "48 bits", "64 bits"],
        correct: 1,
        explanation: "IPv6 addresses are 128 bits long, compared to 32-bit IPv4."
    },
    {
        q: "A technician sees an IPv6 address of fe80::1. What type of address is this?",
        answers: ["Link-Local", "Global Unicast", "Multicast", "Loopback"],
        correct: 0,
        explanation: "fe80:: addresses are link-local, used for local network communication only."
    },
    {
        q: "Which protocol is used to automatically assign IP addresses to devices when they join a network?",
        answers: ["DNS", "ARP", "DHCP", "HTTP"],
        correct: 2,
        explanation: "DHCP automatically assigns IP addresses to devices."
    },
    {
        q: "Which protocol is responsible for turning a website name (like google.com) into an IP address?",
        answers: ["DNS", "DHCP", "FTP", "SNMP"],
        correct: 0,
        explanation: "DNS resolves hostnames to IP addresses."
    },
    {
        q: "A technician is using the ping command to test connectivity. Which protocol is ping using?",
        answers: ["TCP", "ICMP", "UDP", "IGMP"],
        correct: 1,
        explanation: "The ping command uses ICMP to test connectivity."
    },
    {
        q: "What is the decimal equivalent of a /24 subnet mask?",
        answers: ["255.0.0.0", "255.255.0.0", "255.255.255.255", "255.255.255.0"],
        correct: 3,
        explanation: "A /24 subnet mask equals 255.255.255.0."
    },
    {
        q: "Which of the following is the 'Loopback' address for IPv4, used to test a computer's own network stack?",
        answers: ["127.0.0.1", "0.0.0.0", "169.254.0.1", "192.168.1.1"],
        correct: 0,
        explanation: "The IPv4 loopback address tests the local TCP/IP stack."
    },
    {
        q: "A technician wants to connect two switches together using a high-speed fiber optic connection. Which type of transceiver would they most likely plug into the switch's SFP port?",
        answers: ["RJ-45", "DB-9", "SFP or SFP+", "BNC"],
        correct: 2,
        explanation: "SFP modules are used for fiber connections between switches."
    },
    {
        q: "Which type of cable is most commonly used to connect a PC to a wall jack in a modern office?",
        answers: ["Cat6 (Twisted Pair)", "Coaxial", "Fiber Optic", "Serial"],
        correct: 0,
        explanation: "Twisted-pair Cat6 cables are standard for PCs in modern offices."
    },
    {
        q: "A technician is experiencing 'Crosstalk' on a network cable. What is the most likely cause?",
        answers: ["The cable is too short", "The wires inside the twisted pair cable are not twisted enough or are damaged", "The cable is fiber optic", "The computer is turned off"],
        correct: 1,
        explanation: "Crosstalk occurs when twisted pairs are damaged or improperly terminated."
    },
    {
        q: "Which tool would a technician use to 'punch down' wires into a patch panel in a wiring closet?",
        answers: ["Crimper", "Multimeter", "Loopback plug", "Punchdown tool"],
        correct: 3,
        explanation: "Used to terminate wires into patch panels and keystone jacks."
    },
    {
        q: "A technician needs to see the MAC address of a Windows computer. Which command should they run?",
        answers: ["ipconfig /all", "ipconfig", "ping localhost", "nslookup"],
        correct: 0,
        explanation: "This command displays the MAC address and full network details."
    },
    {
        q: "What is the maximum distance for a standard Category 6 (Cat6) Ethernet cable run at 1 Gbps?",
        answers: ["10 meters", "100 meters", "50 meters", "500 meters"],
        correct: 1,
        explanation: "The maximum Ethernet cable length is 100 meters."
    },
    {
        q: "A technician wants to ensure that only one specific laptop can plug into a specific switch port. Which feature should they enable?",
        answers: ["Spanning Tree", "VLAN Trunking", "Port Security", "DHCP Snooping"],
        correct: 2,
        explanation: "Port security limits which devices can connect to a switchport."
    },
    {
        q: "Which of the following is a 'Full Duplex' connection?",
        answers: ["A walkie-talkie where only one person can talk at a time", "A TV broadcast where you can only listen", "A phone call where both people can talk and listen at the same time", "A hub-based network"],
        correct: 2,
        explanation: "Full-duplex allows simultaneous sending and receiving."
    },
    {
        q: "A technician is troubleshooting a 'Duplex Mismatch.' What is a common symptom of this issue?",
        answers: ["The connection works but is extremely slow with many errors", "The link light is red", "The computer will explode", "The internet works but local files do not"],
        correct: 0,
        explanation: "Duplex mismatches cause collisions, CRC errors, and poor performance."
    },
    {
        q: "Which device is used to connect multiple different networks together and makes decisions based on IP addresses?",
        answers: ["Hub", "Switch", "Router", "Access Point"],
        correct: 2,
        explanation: "Routers connect multiple networks and route using IP addresses."
    },
    {
        q: "A user can ping an IP address (8.8.8.8) but cannot open 'google.com' in their browser. What is the most likely problem?",
        answers: ["The network cable is unplugged", "The DNS server setting is wrong or the DNS server is down", "The computer has no IP address", "The router is turned off"],
        correct: 1,
        explanation: "If IP works but names don't, the problem is almost always DNS."
    },
    {
        q: "Which command-line tool shows you every 'hop' (router) a packet takes to get to its destination?",
        answers: ["tracert (or traceroute)", "ping", "ipconfig", "netstat"],
        correct: 0,
        explanation: "This shows every hop between source and destination."
    },
    {
        q: "A technician wants to check if a specific port (like Port 80 for Web) is open on a server. Which tool could they use?",
        answers: ["ping", "ipconfig", "arp -a", "telnet or a port scanner"],
        correct: 3,
        explanation: "Used to test whether a specific port is open."
    },
    {
        q: "You are troubleshooting a network issue and find that a loop was created because two switches were connected with two cables. Which protocol should have prevented this loop?",
        answers: ["DHCP", "OSPF", "STP (Spanning Tree Protocol)", "BGP"],
        correct: 2,
        explanation: "Spanning Tree Protocol prevents Layer 2 loops."
    },
    {
        q: "A technician is using a 'Tone Generator and Probe.' What are they trying to do?",
        answers: ["Locate a specific cable in a messy wiring closet", "Test the speed of the internet", "Assign an IP address", "Encrypt a file"],
        correct: 0,
        explanation: "Tone and probe tools help identify cables in a wiring closet."
    },
    {
        q: "Which of the following is the first step in the standard CompTIA troubleshooting methodology?",
        answers: ["Establish a theory of probable cause", "Test the theory", "Identify the problem", "Document findings"],
        correct: 2,
        explanation: "Always the first step in CompTIA troubleshooting."
    },
    {
        q: "A user's VoIP phone call is 'choppy' and words are being dropped. The technician notices the 'Jitter' is very high. What does Jitter measure?",
        answers: ["The total speed of the link", "The variation in the delay of packets arriving", "The color of the cable", "The number of users on the Wi-Fi"],
        correct: 1,
        explanation: "Jitter measures inconsistent packet arrival times, harming VoIP quality."
    },
    {
        q: "Which command would you use on a switch to see which MAC addresses are associated with which physical ports?",
        answers: ["show ip route", "show running-config", "show vlan", "show mac address-table"],
        correct: 3,
        explanation: "This shows which MAC addresses are on which switch ports."
    },
    {
        q: "A technician finds that a port on a switch is 'Err-Disabled.' What is a common reason for this?",
        answers: ["A security violation (like too many MAC addresses) or a loop was detected", "The switch is out of power", "The cable is too long", "The user is watching too many videos"],
        correct: 0,
        explanation: "Err-disabled often results from port security or BPDU Guard."
    },
    {
        q: "What does 'PoE' (Power over Ethernet) allow a switch to do?",
        answers: ["Send internet signals over power lines", "Provide electrical power to devices like IP phones and Cameras through the Ethernet cable", "Increase the speed of the network to 100 Gbps", "Reset the password of a connected PC"],
        correct: 1,
        explanation: "PoE powers devices like IP phones and cameras."
    },
    {
        q: "A school has a lab with 30 computers. They all need to be on the same network to share files. Which device is the best choice to connect these 30 computers together in the same room?",
        answers: ["A Router", "A Firewall", "A Switch", "A Modem"],
        correct: 2,
        explanation: "Switches efficiently connect many devices on the same LAN."
    },
    {
        q: "An administrator wants to group all the security cameras into their own isolated network for security. What is the best way to do this without buying new hardware?",
        answers: ["Create a Camera VLAN on the existing switches", "Use a different color cable for cameras", "Turn off the cameras at night", "Use a longer password on the cameras"],
        correct: 0,
        explanation: "VLANs logically isolate devices without new hardware."
    },
    {
        q: "A technician is installing a 'Patch Cable.' What is this cable typically used for?",
        answers: ["Connecting a building to the internet provider", "Running through the walls for long distances", "Powering a server", "Connecting a PC to a wall jack or a switch to a patch panel"],
        correct: 3,
        explanation: "Patch cables connect PCs to jacks or switches to patch panels."
    },
    {
        q: "Which of the following is a 'Layer 3 Switch' capable of doing that a 'Layer 2 Switch' cannot?",
        answers: ["Connecting PCs together", "Using MAC addresses", "Routing traffic between different VLANs", "Having 24 ports"],
        correct: 2,
        explanation: "Layer 3 switches can route between VLANs."
    },
    {
        q: "A technician sees a 'Collision' light blinking on an old device. Which device is most likely being used?",
        answers: ["A Switch", "A Router", "A Hub", "A Fiber Converter"],
        correct: 2,
        explanation: "Collisions indicate an old hub-based network."
    },
    {
        q: "Which IPv6 address is the equivalent of the IPv4 'Private' address (used for internal routing)?",
        answers: ["Global Unicast (2000::)", "Unique Local (fc00::)", "Link-Local (fe80::)", "Multicast (ff00::)"],
        correct: 1,
        explanation: "fc00:: is IPv6's equivalent of private addressing."
    },
    {
        q: "A technician is told to 'Hardcode' the speed of a server's NIC to 1000 Mbps. Where would they do this?",
        answers: ["In the NIC properties or Switch Port settings", "In the DNS settings", "In the browser settings", "In the router's routing table"],
        correct: 0,
        explanation: "Speed and duplex are configured on the NIC or switchport."
    },
    {
        q: "What is the purpose of an 'ARP Table'?",
        answers: ["To map website names to IP addresses", "To map IP addresses to MAC addresses", "To store passwords", "To list all the VLANs on a switch"],
        correct: 1,
        explanation: "ARP resolves IP addresses to MAC addresses."
    },
    {
        q: "A technician is troubleshooting a 'Limited Connectivity' message on a laptop. They run ipconfig and see an address of 169.254.20.30. What should they check first?",
        answers: ["The DNS server", "The internet service provider", "The laptop's battery", "The DHCP server or the network cable"],
        correct: 3,
        explanation: "APIPA means the device can't reach DHCP."
    },
    {
        q: "Which of the following is the most secure way to remotely manage a switch or router?",
        answers: ["Telnet", "SSH", "HTTP", "FTP"],
        correct: 1,
        explanation: "SSH is encrypted and is the most secure remote management option."
    }
];