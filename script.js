
const DEFAULT_QUESTIONS = {
  im: [
    {
      q: "What does SQL stand for?",
      opts: ["Structured Query Language", "Sequential Query Loop", "Standard Queue List", "System Query Logic"],
      ans: 0,
      exp: "SQL stands for Structured Query Language. It is the international standard language used to communicate with relational database management systems.",
      why: "It is the formal declarative language for relational databases. Other options are completely made-up terms."
    },
    {
      q: "Which SQL constraint ensures all values in a column are unique?",
      opts: ["NOT NULL", "CHECK", "UNIQUE", "PRIMARY KEY"],
      ans: 2,
      exp: "The UNIQUE constraint ensures that all values in a column are distinct from one another. Note that a PRIMARY KEY also enforces uniqueness but has different rules regarding nulls.",
      why: "NOT NULL prevents empty cells. CHECK verifies range values. UNIQUE explicitly enforces distinct values without enforcing a primary identifier role."
    },
    {
      q: "What is a primary key?",
      opts: ["A key that allows duplicate values", "A unique identifier for a record in a table", "A key used for encryption", "A link to another table"],
      ans: 1,
      exp: "A primary key uniquely identifies each row in a database table. It cannot contain NULL values and must be completely unique.",
      why: "Option D describes a foreign key. Encryption keys are security assets. Primary keys serve solely as unique table identifiers."
    },
    {
      q: "What is a foreign key?",
      opts: ["A key that connects two tables based on matching columns", "A key from another database engine", "An encryption passcode", "A primary identifier"],
      ans: 0,
      exp: "A foreign key is a column or group of columns in one table that references the primary key of another table, establishing a clear link between them.",
      why: "Foreign keys enforce referential integrity across tabular relationships. They do not originate from external servers."
    },
    {
      q: "Which command removes all rows from a table without logging individual row deletions?",
      opts: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
      ans: 2,
      exp: "TRUNCATE is a DDL operation that empties a table quickly by deallocating the data pages, bypassing individual row logging.",
      why: "DELETE is a DML operation that logs every single row. DROP removes the entire table structure from the database catalog entirely."
    },
    {
      q: "What is data normalization?",
      opts: ["The process of organizing data to reduce redundancy and improve integrity", "Converting text data to uppercase", "Backing up databases regularly", "Encrypting database connections"],
      ans: 0,
      exp: "Normalization systematically splits tables to eliminate redundant data fields and minimize anomalous data mutations.",
      why: "It structures data schemas into Normal Forms (1NF, 2NF, 3NF). It has nothing to do with letter case mutations or server backup routines."
    },
    {
      q: "What is the difference between INNER JOIN and LEFT JOIN?",
      opts: ["INNER JOIN returns matching rows; LEFT JOIN returns all matching rows plus all rows from the left table", "They are exactly the same", "LEFT JOIN is faster", "INNER JOIN includes unlinked right entries"],
      ans: 0,
      exp: "INNER JOIN yields rows only when keys match on both sides. LEFT JOIN preserves all rows from the left table, padding unmatched right sides with NULLs.",
      why: "They act fundamentally differently on outer unmatched structures. Performance variations depend entirely on indices, not explicit syntax names."
    },
    {
      q: "What does ACID stand for in database transactions?",
      opts: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Control, Integration, Data", "Access, Concurrency, Indexing, Distribution", "Algorithm, Code, Interface, Design"],
      ans: 0,
      exp: "ACID describes the standard safety traits of transactions: Atomicity (all or nothing), Consistency, Isolation (independent execution), and Durability (permanence).",
      why: "These parameters prevent database corruption during sudden runtime failures. All other choices are fictional acronym configurations."
    },
    {
      q: "What is an index in a database?",
      opts: ["A structural pointer file that accelerates data retrieval speeds", "A duplicate storage layout copy", "An array counter tracking loops", "A security permissions validation token"],
      ans: 0,
      exp: "An index creates quick lookup pointers (often using B-Trees), avoiding slow, performance-heavy full-table scans during queries.",
      why: "Indexes trade storage space and write performance to achieve lightning-fast reading speeds. They are not duplicate data sets."
    },
    {
      q: "What is a data warehouse?",
      opts: ["A physical building full of hard drives", "A centralized repository optimized for analytical queries and reporting", "A local transactional database copy", "A file system folder structure"],
      ans: 1,
      exp: "Data warehouses aggregate historical records from multiple operational sources to facilitate heavy business intelligence (OLAP) processing.",
      why: "They are architectural data configurations optimized for analytics rather than day-to-day transactional updates (OLTP)."
    },
    {
      q: "What is the 3rd Normal Form (3NF) requirement?",
      opts: ["It must be in 2NF and eliminate transitive dependencies", "It must have no composite keys", "It must contain zero null values", "It must separate numerical structures from text definitions"],
      ans: 0,
      exp: "To reach 3NF, a table must satisfy 2NF, and non-prime attributes must depend solely on the primary key, removing chain dependencies.",
      why: "3NF focuses on non-key elements depending strictly on the key. Composite keys are perfectly acceptable in 3NF setups."
    },
    {
      q: "What is a database deadlock?",
      opts: ["A crash caused by hard drive failure", "A state where two transactions block each other, waiting indefinitely for released locks", "An deleted table reference error", "An expired admin password lockout"],
      ans: 1,
      exp: "Deadlocks happen when Transaction A locks Row 1 and wants Row 2, while Transaction B simultaneously locks Row 2 and waits for Row 1.",
      why: "It is a cyclical resource contention deadlock. Database engines resolve this by automatically rolling back one of the blocked operations."
    },
    {
      q: "What is NoSQL?",
      opts: ["A database that strictly forbids SQL syntax forms", "A non-relational database architecture built for dynamic schemas and high horizontal scaling", "An old database standard from the 1980s", "A database without indexing options"],
      ans: 1,
      exp: "NoSQL stands for 'Not Only SQL'. It supports document, key-value, graph, or wide-column layouts instead of fixed tables.",
      why: "NoSQL models trade tabular constraints for massive distributed scalability. Many modern engines actually support SQL-like hybrid queries."
    },
    {
      q: "What is a database view?",
      opts: ["The graphical UI software dashboard layout", "A saved virtual table defined by an underlying SQL query execution statement", "An active data mirror file backup", "A read-only physical sector partition"],
      ans: 1,
      exp: "A view acts like a dynamic virtual table. It doesn't store data physically; it runs its pre-saved query on demand.",
      why: "Views simplify complex join queries and enhance data security by restricting user access to specific columns."
    },
    {
      q: "What is referential integrity?",
      opts: ["Enforcing accurate, uncorrupted connections between foreign and primary keys", "Backing up transactional write-ahead logs", "Hashing plain passwords", "Validating numeric formatting constraints"],
      ans: 0,
      exp: "Referential integrity guarantees that a foreign key value must always link to a valid primary key row, preventing orphaned records.",
      why: "It ensures row matching across associations. Password security handles cryptography, while data typing dictates format restrictions."
    }
  ],
  networking: [
    {
      q: "What does IP stand for?",
      opts: ["Internet Protocol", "Internal Process", "Interconnected Port", "Information Path"],
      ans: 0,
      exp: "IP stands for Internet Protocol. It provides network layer routing rules and address matching structures across the global web.",
      why: "It is the fundamental rule framework of global connectivity. Alternative expansions are incorrect."
    },
    {
      q: "Which layer of the OSI model handles physical routing and IP mapping?",
      opts: ["Layer 1 — Physical", "Layer 2 — Data Link", "Layer 3 — Network", "Layer 4 — Transport"],
      ans: 2,
      exp: "The Network Layer (Layer 3) handles end-to-end packet routing, logical addressing, and path determination using IP protocols.",
      why: "Layer 1 uses bit streams. Layer 2 maps physical MAC addresses. Layer 4 manages segment tracking protocols like TCP and UDP."
    },
    {
      q: "What is the primary function of a router?",
      opts: ["To forward data packets across separate network boundaries", "To link local computers to printers via USB", "To filter spam emails dynamically", "To assign web domain names"],
      ans: 0,
      exp: "Routers forward packets between distinct networks by inspecting destination IP addresses and calculating optimal paths.",
      why: "They route data between networks. Printers utilize switches or local ports, while domain naming is handled by DNS servers."
    },
    {
      q: "What is the difference between TCP and UDP?",
      opts: ["TCP is connection-oriented and reliable; UDP is connectionless and prioritizing speed", "UDP corrects broken data automatically", "TCP is purely wireless", "They are identical in speed profiles"],
      ans: 0,
      exp: "TCP uses handshakes to guarantee data arrival. UDP streams packets immediately without verification, ideal for gaming or live video.",
      why: "TCP ensures structural completeness via handshakes. UDP skips verification to achieve maximum transmission speeds."
    },
    {
      q: "What is the purpose of a DNS server?",
      opts: ["To store user website files", "To translate human-readable domain names into machine-readable IP addresses", "To block malware distributions", "To amplify localized Wi-Fi signals"],
      ans: 1,
      exp: "DNS (Domain Name System) acts like the internet's phone book, resolving friendly URLs like 'google.com' into numeric IPs.",
      why: "It serves as a translation directory. Hosting servers store files, firewalls block malware, and extenders boost Wi-Fi signals."
    },
    {
      q: "What is a MAC address?",
      opts: ["A software network passcode", "A unique physical identifier burned directly into a device's network card by the factory", "An automated address assigned by routers", "A web address standard formatting tool"],
      ans: 1,
      exp: "A MAC (Media Access Control) address is a hardcoded, 48-bit physical ID assigned to a network interface at the factory level.",
      why: "It represents a immutable hardware identity. Software addresses like IPs are assigned dynamically during network configuration."
    },
    {
      q: "What is a subnet mask used for?",
      opts: ["To hide computer identity keys", "To divide an IP address into separate network and host identity zones", "To accelerate download bandwidth caps", "To securely encrypt payload packages"],
      ans: 1,
      exp: "Subnet masks reveal which part of an IP address points to the broader network routing cluster and which part points to the individual node.",
      why: "It serves as a bitmask partition for routing configurations. It does not handle identity stealth or encryption."
    },
    {
      q: "What is the function of DHCP?",
      opts: ["To encrypt browser communication pipelines", "To automatically assign dynamic IP addresses to devices connecting to the network", "To monitor local employee email logs", "To host website layouts"],
      ans: 1,
      exp: "DHCP (Dynamic Host Configuration Protocol) lets routers assign IP settings to newly connected devices instantly, preventing address conflicts.",
      why: "It automates IP setup. Other options describe completely different protocols and functions unrelated to IP address assignment."
    },
    {
      q: "How does a switch differ from a hub?",
      opts: ["They are identical", "A hub broadcasts to all; a switch sends only to the intended device", "A switch broadcasts to all; a hub sends only to target", "A hub is faster"],
      ans: 1,
      exp: "A hub (Layer 1) broadcasts to every device. A switch (Layer 2) uses MAC address tables to send frames only to the correct port.",
      why: "They are very different. Option C reverses them. Switches are faster than hubs because they eliminate unnecessary broadcasts."
    },
    {
      q: "What is a VLAN?",
      opts: ["A physical network extension cable", "A virtual local area network that groups devices logically, regardless of their physical location", "A type of fast fiber-optic wire connection", "A security software brand"],
      ans: 1,
      exp: "VLANs partition a physical switch into distinct logical networks, boosting security and controlling traffic without changing wires.",
      why: "It is a logical, switch-level software partition. It does not refer to physical wires or external application brands."
    },
    {
      q: "What is the loopback IP address for a local computer?",
      opts: ["192.168.1.1", "127.0.0.1", "10.0.0.1", "255.255.255.255"],
      ans: 1,
      exp: "127.0.0.1 is the standard IPv4 loopback address. It routes traffic right back to the local host machine for offline testing.",
      why: "It points directly back to the self-interface card. 192.168.1.1 is typically a default router gateway address."
    },
    {
      q: "What port number is used by default for unencrypted HTTP traffic?",
      opts: ["Port 21", "Port 80", "Port 443", "Port 8080"],
      ans: 1,
      exp: "HTTP utilizes Port 80. Secure, encrypted HTTPS uses Port 443 by default.",
      why: "Port 21 handles FTP. Port 443 is for HTTPS. Port 80 is the global web standard for unencrypted HTTP traffic."
    },
    {
      q: "What is the difference between IPv4 and IPv6?",
      opts: ["IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses to provide vastly more unique combinations", "IPv4 is wireless; IPv6 is strictly wired", "IPv6 was built to be slower than IPv4", "IPv4 can support infinite combinations"],
      ans: 0,
      exp: "IPv4 ran out of unique configurations. IPv6 introduces 128-bit addresses, offering an astronomical pool of unique combinations.",
      why: "It addresses the global exhaustion of IP addresses. Both run across all physical media and network configurations."
    },
    {
      q: "What does NAT stand for and what does it do?",
      opts: ["Network Address Translation; it maps multiple local private IPs to a single public IP", "Network Access Tracking; it logs web traffic history", "Node Allocation Timing; it schedules packet speeds", "Network Security Shielding; it encrypts data"],
      ans: 0,
      exp: "NAT (Network Address Translation) allows entire home networks to share a single public IP address, saving valuable public IPv4 address space.",
      why: "It acts as an address translator at the router level. It does not log traffic histories or encrypt data payloads."
    },
    {
      q: "What is an ICMP packet primarily used for?",
      opts: ["Transferring large video files", "Network diagnostics, error reporting, and commands like PING", "Hosting relational databases", "Streaming live audio signals"],
      ans: 1,
      exp: "ICMP (Internet Control Message Protocol) handles operational feedback, sending error messages and diagnostic status updates like PING.",
      why: "It is built for network diagnostics and testing, not heavy file transfers or media streaming."
    }
  ],
  dsa: [
    {
      q: "What is an array?",
      opts: ["A dynamic, multi-directional pointer tree", "A linear data structure storing elements in contiguous memory locations", "A random collection of text files", "A database table relationship map"],
      ans: 1,
      exp: "An array stores a fixed-size, sequential collection of elements of the same type in contiguous memory blocks.",
      why: "Elements sit back-to-back in memory, allowing quick lookups via indexes. It is not a random database layout."
    },
    {
      q: "What is the Big O time complexity to access an element in an array by its index?",
      opts: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
      ans: 0,
      exp: "Array access is O(1) (constant time) because the exact memory address can be calculated instantly using the base index pointer.",
      why: "Since elements are stored sequentially, access takes constant time regardless of the array's size."
    },
    {
      q: "What is a Stack data structure?",
      opts: ["First-In, First-Out (FIFO)", "Last-In, First-Out (LIFO)", "A sorted binary tree layout", "A random access list"],
      ans: 1,
      exp: "A stack follows Last-In, First-Out (LIFO). Elements are added (pushed) and removed (popped) from the same end, like a stack of plates.",
      why: "The last item added is always the first one out. FIFO describes a Queue layout."
    },
    {
      q: "What is a Queue data structure?",
      opts: ["First-In, First-Out (FIFO)", "Last-In, First-Out (LIFO)", "A hash map index tracker", "A connected graph network"],
      ans: 0,
      exp: "A queue operates on a First-In, First-Out (FIFO) basis, much like a line of customers waiting at a counter.",
      why: "The first element added is the first one removed. LIFO applies to stacks."
    },
    {
      q: "How does a linked list differ from an array?",
      opts: ["Linked lists use index numbers directly", "Linked list elements are stored anywhere in memory, linked together by pointers", "Arrays are always slower to read", "Linked lists use more contiguous memory blocks"],
      ans: 1,
      exp: "Linked list nodes are scattered across memory. Each node holds its data and a pointer link to the next node in line.",
      why: "This allows for dynamic sizing and fast insertions, though it requires traversing the list from the beginning to find an item."
    },
    {
      q: "What is a binary search tree (BST)?",
      opts: ["A tree where each node has up to two children; left is smaller, right is larger than the parent node", "A flat array structure", "A graph where all nodes link to each other", "A list with two index pointers"],
      ans: 0,
      exp: "A BST organizes data so the left subtree contains values less than the parent, and the right subtree contains values greater.",
      why: "This structured layout allows for quick searching, insertion, and deletion operations in O(log n) time."
    },
    {
      q: "What is the time complexity of a Binary Search algorithm on a sorted array?",
      opts: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
      ans: 2,
      exp: "Binary search cuts the search area in half with each step, achieving a highly efficient O(log n) logarithmic time complexity.",
      why: "It continually divides the remaining options in half. However, it requires the array to be sorted beforehand."
    },
    {
      q: "What is a hash function used for in a Hash Map?",
      opts: ["To compress data into tiny zip archives", "To convert an input key into a specific numeric array index location", "To sort arrays alphabetically", "To encrypt user network transmissions"],
      ans: 1,
      exp: "A hash function maps a key to a specific index in an array, allowing for near-instant lookups and insertions.",
      why: "It assigns keys directly to array buckets. It is optimized for speed, not secure data encryption."
    },
    {
      q: "What is graph data structure?",
      opts: ["A chart showing revenue trends", "A collection of nodes (vertices) connected by reference pathways (edges)", "A table sorting database elements", "A stack layout variant"],
      ans: 1,
      exp: "A graph is a non-linear data structure made of vertices (nodes) linked together by edges, ideal for mapping networks or maps.",
      why: "It models complex network interconnections. It is completely different from a financial line graph."
    },
    {
      q: "What is the difference between DFS and BFS graph traversals?",
      opts: ["DFS goes deep down a branch before backtracking; BFS explores neighbors layer by layer", "They are identical routines", "BFS uses a Stack framework; DFS uses a Queue", "DFS is always much faster"],
      ans: 0,
      exp: "DFS (Depth-First Search) dives deep down a single path before exploring others. BFS (Breadth-First Search) checks neighboring nodes layer by layer.",
      why: "DFS uses a Stack (or recursion) to explore deeply, whereas BFS uses a Queue to explore broadly."
    },
    {
      q: "Which sorting algorithm carries a worst-case time complexity of O(n^2)?",
      opts: ["Merge Sort", "Quick Sort", "Bubble Sort", "Heap Sort"],
      ans: 2,
      exp: "Bubble Sort compares and swaps adjacent elements repeatedly using nested loops, leading to an inefficient O(n^2) runtime.",
      why: "Its nested loops make it slow for large datasets. Merge Sort performs at O(n log n) even in its worst case."
    },
    {
      q: "What is recursion?",
      opts: ["A function that calls itself to break a problem down into smaller parts", "A loop that never terminates", "An array initialization technique", "A memory cleanup process"],
      ans: 0,
      exp: "Recursion is a programming technique where a function calls itself, resolving small sub-problems until hitting a defined base case.",
      why: "It breaks problems down step-by-step. Without a proper base case, it will cause a stack overflow crash."
    },
    {
      q: "What is a stack overflow error?",
      opts: ["Running out of hard drive space", "Exceeding the allocated call stack memory, often due to infinite recursion", "An array index bounds error", "A database lock timeout"],
      ans: 1,
      exp: "A stack overflow happens when too many function calls stack up in memory without returning, exhausting the call stack space.",
      why: "This is usually caused by infinite recursion loops filling up memory, completely distinct from hard drive storage limitations."
    },
    {
      q: "What is a priority queue?",
      opts: ["A standard FIFO queue line", "A queue where elements are served based on their priority level rather than just arrival order", "A stack variant", "A data structure that automatically deletes items"],
      ans: 1,
      exp: "In a priority queue, items with higher priority are popped before lower priority items, regardless of when they arrived.",
      why: "It serves elements by priority rather than arrival order, often implemented efficiently using a binary heap structure."
    },
    {
      q: "Why is Quick Sort generally preferred over Bubble Sort?",
      opts: ["Bubble Sort uses more memory allocation spaces", "Quick Sort operates at an efficient O(n log n) average time complexity, outperforming Bubble Sort's O(n^2)", "Quick Sort is much easier to write", "Bubble Sort only handles text data arrays"],
      ans: 1,
      exp: "Quick Sort utilizes a divide-and-conquer strategy, achieving an efficient O(n log n) average runtime that leaves Bubble Sort far behind.",
      why: "Divide-and-conquer minimizes comparison operations, whereas Bubble Sort scales terribly with large datasets."
    }
  ],
  multimedia: [
    {
      q: "What does RGB stand for?",
      opts: ["Red, Green, Blue", "Ratio, Gain, Brightness", "Raster, Graphic, Bitrate", "Resolution, Gamma, Blend"],
      ans: 0,
      exp: "RGB stands for Red, Green, and Blue. It is the primary additive color model used for rendering graphics on electronic displays.",
      why: "Displays mix these three primary light colors to generate full-color images. The other terms are incorrect."
    },
    {
      q: "What is the main difference between lossy and lossless compression?",
      opts: ["Lossy compression drops data to reduce file size; lossless shrinks files without losing any quality", "Lossless permanently discards color details", "Lossy makes files larger", "They use identical algorithms"],
      ans: 0,
      exp: "Lossy compression (like JPEG) permanently removes less noticeable data to maximize space savings. Lossless (like PNG) shrinks files without losing a single pixel.",
      why: "Lossy trades a bit of quality for significantly smaller file sizes. Lossless ensures a perfect, pixel-for-pixel match."
    },
    {
      q: "What is a vector graphic?",
      opts: ["An image built from a grid of colored pixels", "An image defined by mathematical formulas (points, lines, curves) that scales smoothly without blurring", "A video file format", "A high-fidelity audio waveform track"],
      ans: 1,
      exp: "Vector graphics use mathematical formulas instead of pixels, allowing them to scale to any size without losing sharpness.",
      why: "This math-based scaling makes vectors perfect for logos. Pixel grids define raster images instead."
    },
    {
      q: "What does FPS stand for in video production?",
      opts: ["Frames Per Second", "Files Processed Sequentially", "Filter Precision Scale", "Frequency Peak Selector"],
      ans: 0,
      exp: "FPS stands for Frames Per Second. It measures how many individual static images roll by each second to create the illusion of smooth motion.",
      why: "Higher frame rates mean smoother playback. The alternate options are incorrect."
    },
    {
      q: "What color model is the standard for physical commercial printing layouts?",
      opts: ["RGB", "CMYK", "HSV", "YUV"],
      ans: 1,
      exp: "CMYK stands for Cyan, Magenta, Yellow, and Key (Black). It is the subtractive color mixing standard for ink printing.",
      why: "Printers mix physical inks using CMYK. RGB is used for screen displays."
    },
    {
      q: "What is data sampling rate in digital audio formats?",
      opts: ["The volume height threshold level", "The number of audio snapshots taken per second to convert an analog wave into digital data", "The audio file compression ratio", "The total stereo channel count"],
      ans: 1,
      exp: "The sampling rate (like 44.1 kHz) defines how many audio snapshots are captured each second to accurately reconstruct an analog sound wave digitally.",
      why: "More snapshots per second capture higher frequencies, capturing the sound wave with greater accuracy."
    },
    {
      q: "What is a raster image?",
      opts: ["An image built from mathematical coordinate paths", "An image made of a fixed grid of colored pixels (like a JPEG or PNG)", "A 3D mesh model outline", "An old audio track layout schema"],
      ans: 1,
      exp: "Raster graphics map colors onto a grid of tiny pixels. Stretching them too much reveals these blocks, making the image look pixelated.",
      why: "They are resolution-dependent pixel configurations, unlike infinitely scalable vector graphics."
    },
    {
      q: "What is the primary difference between MP3 and WAV audio formats?",
      opts: ["MP3 is compressed and lossy; WAV is uncompressed PCM offering peak fidelity at larger sizes", "WAV is strictly for vocal recordings", "MP3 preserves perfect quality over WAV", "They are identical files"],
      ans: 0,
      exp: "MP3 strips out hard-to-hear audio frequencies to save space. WAV files preserve the raw, uncompressed audio wave for pristine quality.",
      why: "MP3 uses lossy compression to keep files small, while WAV stays uncompressed to preserve peak audio quality."
    },
    {
      q: "What is chroma subsampling in video?",
      opts: ["Adding color to black-and-white video", "Reducing color info while preserving luminance to decrease file size", "Increasing frame rate", "Adjusting brightness"],
      ans: 1,
      exp: "Chroma subsampling reduces color (chrominance) data while keeping brightness (luminance) data, exploiting human visual sensitivity. Common: 4:4:4, 4:2:2, 4:2:0.",
      why: "Colorization adds color to B&W video. Frame interpolation increases FPS. Brightness adjustment affects luminance. Chroma subsampling specifically reduces color data."
    },
    {
      q: "What is the purpose of keyframes in video compression?",
      opts: ["Define start/end of video", "Full frames at intervals; other frames store only changes, reducing file size", "Mark scenes for editing", "Synchronize audio and video"],
      ans: 1,
      exp: "Keyframes (I-frames) are complete images stored at intervals. Between them, only differences (P-frames, B-frames) are stored, drastically reducing file size.",
      why: "Start/end markers are metadata. Keyframes in compression are about data efficiency, not editing. Audio-video sync uses timestamps."
    },
    {
      q: "What is the difference between PPI and DPI?",
      opts: ["They are identical", "PPI measures pixels per inch on digital displays; DPI measures ink dots per inch in print", "PPI is for printing; DPI for screens", "DPI is always higher than PPI"],
      ans: 1,
      exp: "PPI (Pixels Per Inch) = pixel density on screens. DPI (Dots Per Inch) = ink dots per inch in print output. Related but measure different media.",
      why: "PPI and DPI are not identical. Option C reverses them. DPI is not always higher — they measure completely different things."
    },
    {
      q: "What is HDR and how does it differ from SDR?",
      opts: ["HDR adds more FPS; SDR does not", "HDR captures a wider range of luminance and color, preserving detail in highlights and shadows better than SDR", "HDR reduces file size; SDR increases it", "HDR is only for audio"],
      ans: 1,
      exp: "HDR (High Dynamic Range) displays a much wider luminance and color range than SDR (Standard Dynamic Range), preserving detail in very bright and very dark areas simultaneously.",
      why: "HDR has nothing to do with frame rate. HDR increases file size (more data). Both HDR and SDR are video/image technologies, not audio."
    },
    {
      q: "What is aspect ratio?",
      opts: ["The file loading speed profile", "The proportional relationship between an image or screen's width and height", "The total count of colors displayed", "The volume compression balance scale"],
      ans: 1,
      exp: "Aspect ratio represents width divided by height (e.g., widescreen 16:9 or traditional square-ish 4:3 format architectures).",
      why: "It defines visual framing proportions. It does not measure file transfer rates, color counts, or audio volume mixes."
    },
    {
      q: "What does bit depth measure in digital images?",
      opts: ["The file loading latency speed", "The number of bits used to indicate the color of a single pixel, determining total color variety", "The physical printing size limitations", "The layer counts inside a graphic file"],
      ans: 1,
      exp: "Bit depth decides how much color data each pixel holds. An 8-bit image offers 256 color variations per channel, while 24-bit delivers millions.",
      why: "It determines color variance depth. Higher bit depths enable smoother gradients and eliminate color banding."
    },
    {
      q: "What is anti-aliasing?",
      opts: ["A file backup duplication method", "A technique that smooths out jagged edges in digital graphics by blending surrounding pixel colors", "An audio filtering process", "A tool that deletes unused fonts"],
      ans: 1,
      exp: "Anti-aliasing smooths out stair-step pixel edges ('jaggies') by adding slightly blended color blocks around the borders.",
      why: "It softens sharp, pixelated edges to make digital objects look cleaner and more natural to the eye."
    }
  ]
};


let playerName = '', selectedCat = '';
let currentQ = 0, score = 0, correct = 0, wrong = 0;
let questions = [], timerInterval = null, timeLeft = 30;
let answered = false, totalTimeUsed = 0, quizLog = [];
let currentUser = null, isGuest = false, lbFilter = 'all';

const DIFF_TIME = { easy: 30, medium: 20, hard: 10 };
const DIFF_MULT = { easy: 10, medium: 15, hard: 25 };
const DIFF_COLOR = { easy: '#00e676', medium: '#ff9100', hard: '#ff1744' };
const CAT_COLORS = { im: '#00e5ff', networking: '#00e676', dsa: '#ff9100', multimedia: '#7b2fff' };
const CAT_ICONS = { im: '🗄️', networking: '🌐', dsa: '🧠', multimedia: '🎬' };
const CAT_LABELS = {
  im: 'Information Management',
  networking: 'Networking',
  dsa: 'Data Structure & Algorithm',
  multimedia: 'Multimedia'
};


const ADMIN_USER = 'admin', ADMIN_PASS = 'plvadmin2026';


function getQBank() {
  return JSON.parse(localStorage.getItem('mm_qbank') || 'null') || JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
}
function saveQBank(qb) { localStorage.setItem('mm_qbank', JSON.stringify(qb)); }
function getScoreboard() { return JSON.parse(localStorage.getItem('mm_sb') || '[]'); }
function saveScoreboard(sb) { localStorage.setItem('mm_sb', JSON.stringify(sb)); }
function getUserProgress(uname) { return JSON.parse(localStorage.getItem('mm_prog_' + uname) || '{}'); }
function saveUserProgress(uname, prog) { localStorage.setItem('mm_prog_' + uname, JSON.stringify(prog)); }
function getUserHistory(uname) { return JSON.parse(localStorage.getItem('mm_hist_' + uname) || '[]'); }
function saveUserHistory(uname, hist) { localStorage.setItem('mm_hist_' + uname, JSON.stringify(hist)); }
function getUsers() { return JSON.parse(localStorage.getItem('mm_users') || '{}'); }
function saveUsers(u) { localStorage.setItem('mm_users', JSON.stringify(u)); }


(() => {
  const el = document.getElementById('starsEl');
  if (!el) return;
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2.5 + .5;
    s.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-duration:${(Math.random() * 3 + 1).toFixed(1)}s;animation-delay:${(Math.random() * 3).toFixed(1)}s`;
    el.appendChild(s);
  }
})();


function goTo(screenId) {
  
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  
  
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('anav'));
  document.querySelectorAll(`.nav-btn[onclick="goTo('${screenId}')"]`).forEach(b => b.classList.add('anav'));

  const target = document.getElementById('screen-' + screenId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }

 
  if (screenId === 'category') renderCategoryCounts();
  if (screenId === 'leaderboard') renderLeaderboard();
  if (screenId === 'profile') renderProfileDashboard();
  if (screenId === 'admin') renderAdminPanel();
}

function updateNavState() {
  const loginBtns = ['hn-login', 'cn-login', 'ln-login'];
  const logoutBtns = ['hn-logout', 'cn-logout', 'ln-logout'];
  const profileBtns = ['hn-profile', 'cn-profile', 'ln-profile'];

  if (currentUser) {
    loginBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
    logoutBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'inline-block'; });
    
    if (currentUser === ADMIN_USER) {
      profileBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
    } else {
      profileBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'inline-block'; });
    }
    
    
    const dl = document.getElementById('dn-login'); if (dl) dl.style.display = 'none';
    const doL = document.getElementById('dn-logout'); if (doL) doL.style.display = 'block';
    const dp = document.getElementById('dn-profile'); if (dp) dp.style.display = (currentUser === ADMIN_USER) ? 'none' : 'block';
  } else {
    loginBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'inline-block'; });
    logoutBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
    profileBtns.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
    
    const dl = document.getElementById('dn-login'); if (dl) dl.style.display = 'block';
    const doL = document.getElementById('dn-logout'); if (doL) doL.style.display = 'none';
    const dp = document.getElementById('dn-profile'); if (dp) dp.style.display = 'none';
  }
}


function openDrawer() {
  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('mobileDrawer').classList.add('open');
}
function closeDrawer() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('mobileDrawer').classList.remove('open');
}
function drawerGo(screen) {
  closeDrawer();
  goTo(screen);
}
function drawerLogout() {
  closeDrawer();
  doLogout();
}


let localGateMode = 'guest';

function openGateModal() {
  if (currentUser) {
    goTo('category');
    return;
  }
  document.getElementById('modal-gate').classList.add('open');
  gateSelectMode('guest');
}

function gateSelectMode(mode) {
  localGateMode = mode;
  const lCard = document.getElementById('gc-login');
  const gCard = document.getElementById('gc-guest');
  const cBtn = document.getElementById('btn-gate-confirm');

  if (mode === 'login') {
    lCard.classList.add('selected');
    gCard.classList.remove('selected');
    cBtn.textContent = 'Proceed to Login 🔑';
    cBtn.className = 'btn-gold';
  } else {
    gCard.classList.add('selected');
    lCard.classList.remove('selected');
    cBtn.textContent = 'Play as Guest 👤';
    cBtn.className = 'btn-success';
  }
}

function gateConfirm() {
  closeModal('modal-gate');
  if (localGateMode === 'login') {
    goTo('login');
  } else {
    isGuest = true;
    currentUser = null;
    playerName = 'Guest Player';
    updateNavState();
    goTo('category');
  }
}


function switchLoginTab(tab) {
  document.getElementById('lform-login').classList.toggle('active', tab === 'login');
  document.getElementById('lform-register').classList.toggle('active', tab === 'register');
  document.getElementById('tab-login-btn').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register-btn').classList.toggle('active', tab === 'register');
}

function pageDoLogin() {
  const u = document.getElementById('l-user').value.trim();
  const p = document.getElementById('l-pass').value;
  const fb = document.getElementById('l-fb');

  if (!u || !p) { showFb(fb, 'error', 'Please fill in all fields.'); return; }
  
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    currentUser = ADMIN_USER;
    isGuest = false;
    playerName = 'Admin';
    showFb(fb, 'success', 'Admin login successful!');
    setTimeout(() => {
      updateNavState();
      goTo('admin');
    }, 900);
    return;
  }

  const users = getUsers();
  if (users[u] && users[u].pass === p) {
    currentUser = u;
    isGuest = false;
    playerName = users[u].name || u;
    showFb(fb, 'success', 'Welcome back, ' + playerName + '!');
    setTimeout(() => {
      updateNavState();
      goTo('profile');
    }, 900);
  } else {
    showFb(fb, 'error', 'Invalid username or password.');
  }
}

function pageDoRegister() {
  const n = document.getElementById('r-name').value.trim();
  const u = document.getElementById('r-user').value.trim();
  const p = document.getElementById('r-pass').value;
  const fb = document.getElementById('r-fb');

  if (!n || !u || !p) { showFb(fb, 'error', 'Please fill in all fields.'); return; }
  if (p.length < 4) { showFb(fb, 'error', 'Password must be at least 4 characters.'); return; }
  if (u === ADMIN_USER) { showFb(fb, 'error', 'Username not available.'); return; }

  const users = getUsers();
  if (users[u]) { showFb(fb, 'error', 'Username already taken.'); return; }

  users[u] = { pass: p, name: n, joined: new Date().toLocaleDateString() };
  saveUsers(users);
  
  currentUser = u;
  isGuest = false;
  playerName = n;
  showFb(fb, 'success', 'Account created!');
  setTimeout(() => {
    updateNavState();
    goTo('profile');
  }, 900);
}

function doLogout() {
  currentUser = null;
  isGuest = false;
  playerName = '';
  updateNavState();
  goTo('home');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}


function getDiffForQ(i) {
  if (i < 5) return 'easy';
  if (i < 10) return 'medium';
  return 'hard';
}

function getCurrentDiff() {
  return getDiffForQ(currentQ);
}

function renderCategoryCounts() {
  const qb = getQBank();
  document.getElementById('cnt-im').textContent = (qb.im || []).length + " Questions";
  document.getElementById('cnt-networking').textContent = (qb.networking || []).length + " Questions";
  document.getElementById('cnt-dsa').textContent = (qb.dsa || []).length + " Questions";
  document.getElementById('cnt-multimedia').textContent = (qb.multimedia || []).length + " Questions";
  
  const greeting = document.getElementById('cat-greeting');
  if (greeting) {
    greeting.textContent = currentUser ? `Welcome, ${playerName}! Choose a Subject` : "Choose a Subject";
  }
}

function startQuiz(cat) {
  selectedCat = cat;
  const qb = getQBank();
  questions = [...(qb[cat] || [])].slice(0, 15);
  if (!questions.length) {
    alert('No questions available for this subject.');
    return;
  }

  currentQ = 0; score = 0; correct = 0; wrong = 0;
  totalTimeUsed = 0; quizLog = []; answered = false;

  
  const titles = { im: 'Information Management', networking: 'Networking Tech', dsa: 'Data Structures & Algorithms', multimedia: 'Multimedia Systems' };
  const icons = { im: '🗄️', networking: '🌐', dsa: '🧠', multimedia: '🎬' };
  
  const defaultReviews = {
    im: '• Relational databases store data in tables linked by key pairs.\n• SQL commands are divided into DDL (Data Definition) and DML (Data Manipulation).\n• Primary keys uniquely isolate single lines; foreign keys connect associative blocks.\n• Normalization balances patterns to eradicate structural anomalies.',
    networking: '• The OSI framework contains 7 separate functional transmission sheets.\n• Layer 3 executes logical sorting routes over IP mapping fields.\n• TCP guarantees payload delivery via connections; UDP transfers data dynamically without handshakes.\n• DNS maps friendly domain strings into computer-accessible IP addresses.',
    dsa: '• Arrays preserve items within immediate back-to-back blocks in memory.\n• Stacks execute sequential operations via Last-In, First-Out (LIFO) tracking lines.\n• Queues handle entries through structured First-In, First-Out (FIFO) access loops.\n• Binary Search scales linearly at logarithmic speeds O(log n) over ordered fields.',
    multimedia: '• Multimedia systems integrate text, audio, images, and streaming video layouts.\n• Lossy reduction processes slice redundant components away to yield minimal file sizes.\n• Lossless architectures maintain original pixel values with high structural accuracy.\n• CMYK drives physical printing frameworks; display screens rely on RGB color matching.'
  };

  document.getElementById('reviewer-icon').textContent = icons[cat] || '📚';
  document.getElementById('reviewer-title').textContent = titles[cat] || cat;
  
  const content = defaultReviews[cat] || 'Review the key concepts of this subject before starting.';
  const lines = content.split('\n').filter(l => l.trim());
  document.getElementById('reviewer-body').innerHTML = lines.map(line => `<div style="margin-bottom:10px;padding-left:4px">${line.trim()}</div>`).join('');
  
  goTo('reviewer');
}

function beginQuizAfterReview() {
  document.getElementById('q-player').textContent = playerName || 'Guest';
  document.getElementById('q-total').textContent = questions.length;
  document.getElementById('q-cat-label').textContent = CAT_LABELS[selectedCat] || selectedCat.toUpperCase();
  goTo('quiz');
  renderQuestion();
}

function renderQuestion() {
  if (currentQ >= questions.length) {
    endQuiz();
    return;
  }
  answered = false;
  const q = questions[currentQ];
  const diff = getCurrentDiff();

  document.getElementById('q-num').textContent = currentQ + 1;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('q-score').textContent = score;
  document.getElementById('q-score-big').textContent = score + ' pts';
  document.getElementById('q-progress').style.width = ((currentQ / questions.length) * 100) + '%';

  const dlEl = document.getElementById('diff-label');
  const labels = { easy: '🟢 Easy — Q1–5', medium: '🟡 Medium — Q6–10', hard: '🔴 Hard — Q11–15' };
  dlEl.textContent = labels[diff];
  dlEl.style.color = DIFF_COLOR[diff];

  
  if (currentQ === 5) showPhasePopup('🟡 MEDIUM PHASE!');
  if (currentQ === 10) showPhasePopup('🔴 HARD PHASE!');

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  ['A', 'B', 'C', 'D'].forEach((ltr, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${ltr}</span>${q.opts[i]}`;
    btn.onclick = () => pickAnswer(i, btn);
    grid.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  const diff = getCurrentDiff();
  timeLeft = DIFF_TIME[diff];
  updateTimerUI();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoSkip();
    }
  }, 1000);
}

function updateTimerUI() {
  const diff = getCurrentDiff();
  const tEl = document.getElementById('timer-num');
  tEl.textContent = timeLeft;
  tEl.style.color = timeLeft <= 5 ? '#ff1744' : timeLeft <= 10 ? '#ff9100' : DIFF_COLOR[diff];
}

function autoSkip() {
  if (answered) return;
  answered = true;
  wrong++;
  
  const maxTime = DIFF_TIME[getCurrentDiff()];
  totalTimeUsed += maxTime;

  const q = questions[currentQ];
  quizLog.push({
    q: q.q, opts: q.opts, ans: q.ans, chosen: -1,
    wasCorrect: false, exp: q.exp, dynamicDiff: getCurrentDiff()
  });

  
  document.querySelectorAll('.option-btn').forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.ans) btn.classList.add('correct');
  });

  triggerPopup(false, "TIME UP!");
  setTimeout(() => { currentQ++; renderQuestion(); }, 1400);
}

function pickAnswer(idx, clickedBtn) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const q = questions[currentQ];
  const diff = getCurrentDiff();
  const maxTime = DIFF_TIME[diff];
  const used = maxTime - timeLeft;
  totalTimeUsed += used;

  const isCorrect = (idx === q.ans);
  if (isCorrect) {
    correct++;
    score += DIFF_MULT[diff];
    clickedBtn.classList.add('correct');
    triggerPopup(true, `CORRECT! +${DIFF_MULT[diff]}`);
  } else {
    wrong++;
    clickedBtn.classList.add('wrong');
    triggerPopup(false, "INCORRECT");
    document.querySelectorAll('.option-btn').forEach((btn, i) => {
      if (i === q.ans) btn.classList.add('correct');
    });
  }

  quizLog.push({
    q: q.q, opts: q.opts, ans: q.ans, chosen: idx,
    wasCorrect: isCorrect, exp: q.exp, dynamicDiff: diff
  });

  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
  setTimeout(() => { currentQ++; renderQuestion(); }, 1400);
}

function triggerPopup(isCorrect, msg) {
  const p = document.getElementById('ans-popup');
  p.className = 'ans-popup ' + (isCorrect ? 'correct-pop' : 'wrong-pop');
  p.textContent = msg;
  p.classList.add('show');
  setTimeout(() => p.classList.remove('show'), 1200);
}

function showPhasePopup(text) {
  const p = document.getElementById('ans-popup');
  p.className = 'ans-popup';
  p.style.cssText = 'background:#12123a;color:#f0c040;border:2px solid #f0c040;font-size:1.5rem';
  p.textContent = text;
  p.classList.add('show');
  setTimeout(() => {
    p.classList.remove('show');
    p.style.cssText = ''; 
  }, 1300);
}


function endQuiz() {
  clearInterval(timerInterval);
  const pct = Math.round((correct / questions.length) * 100);
  const avgTime = Math.round(totalTimeUsed / questions.length);

  document.getElementById('result-score').textContent = score;
  document.getElementById('res-correct').textContent = correct;
  document.getElementById('res-wrong').textContent = wrong;
  document.getElementById('res-pct').textContent = pct + '%';
  document.getElementById('res-time').textContent = avgTime + 's';

  
  let grade = "Novice", trophy = "📁", msg = "Keep studying to sharpen your IT core fundamentals.";
  if (pct >= 90) { grade = "Mastermind!"; trophy = "🏆"; msg = "Outstanding! You possess deep structural mastery."; }
  else if (pct >= 70) { grade = "Expert Scholar", trophy = "🥈", msg = "Impressive processing performance. Very solid analytical skills."; }
  else if (pct >= 50) { grade = "Competent Node", trophy = "🥉", msg = "Acceptable capability threshold. Keep reviewing details."; }

  document.getElementById('result-grade').textContent = grade;
  document.getElementById('result-trophy').textContent = trophy;
  document.getElementById('result-msg').textContent = msg;

  const notif = document.getElementById('lb-notif');
  if (currentUser) {
    const sb = getScoreboard();
    sb.push({ name: playerName, uname: currentUser, cat: selectedCat, score, pct, date: new Date().toLocaleDateString() });
    sb.sort((a, b) => b.score - a.score);
    saveScoreboard(sb.slice(0, 100));

    const prog = getUserProgress(currentUser);
    if (!prog[selectedCat] || score > (prog[selectedCat].best || 0)) {
      prog[selectedCat] = { best: score, pct, date: new Date().toLocaleDateString(), correct, wrong, total: questions.length };
      saveUserProgress(currentUser, prog);
    }

    const hist = getUserHistory(currentUser);
    hist.unshift({ cat: selectedCat, score, pct, correct, wrong, total: questions.length, avgTime, date: new Date().toLocaleDateString() });
    saveUserHistory(currentUser, hist.slice(0, 30));

    notif.style.display = 'block';
    notif.style.cssText = 'display:block;padding:10px 16px;border-radius:8px;font-size:0.82rem;font-weight:bold;letter-spacing:1px;margin-top:4px;background-color:rgba(0,230,118,0.1);color:#00e676;border:1px solid rgba(0,230,118,0.3)';
    notif.textContent = '🎉 Score saved to your Profile and Scoreboard!';
  } else {
    notif.style.display = 'block';
    notif.style.cssText = 'display:block;padding:10px 16px;border-radius:8px;font-size:0.82rem;font-weight:bold;letter-spacing:1px;margin-top:4px;background-color:rgba(255,145,0,0.08);color:#ff9100;border:1px solid rgba(255,145,0,0.25)';
    notif.textContent = '👤 Guest mode — score not saved. Login to track progress!';
  }
  goTo('result');
}


function showReview() {
  const letters = ['A', 'B', 'C', 'D'];
  const dLabel = { easy: '🟢 Easy', medium: '🟡 Medium', hard: '🔴 Hard' };
  document.getElementById('review-sub').textContent = CAT_LABELS[selectedCat] + ' · ' + correct + ' correct, ' + wrong + ' wrong of ' + questions.length;
  
  const body = document.getElementById('review-body');
  body.innerHTML = quizLog.map((log, i) => {
    const sc = log.wasCorrect ? 'correct' : log.chosen === -1 ? 'timeout' : 'wrong';
    const si = log.wasCorrect ? '✅' : log.chosen === -1 ? '⏰' : '❌';
    const sl = log.wasCorrect ? 'Correct' : log.chosen === -1 ? 'Time Up' : 'Wrong';

    const opts = log.opts.map((opt, oi) => {
      let cls = 'neutral';
      if (oi === log.ans) cls = 'correct';
      else if (oi === log.chosen && !log.wasCorrect) cls = 'wrong';
      return `<div class="review-opt ${cls}"><span class="opt-letter" style="background-color:rgba(255,255,255,0.08);width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.65rem;flex-shrink:0">${letters[oi]}</span>${opt}${oi === log.ans ? ' ✓' : ''}${oi === log.chosen && !log.wasCorrect ? ' ✗' : ''}</div>`;
    }).join('');

    const expBlock = `<div class="review-explain correct-exp"><div class="review-exp-label" style="color:#00e5ff">✅ Rational Evaluation Breakdown</div><div class="review-exp-text">${log.exp || 'This concept directly verifies standard core domain metrics.'}</div></div>`;

    return `
      <div class="review-card ${sc}" style="background-color:rgba(26,26,62,0.4);margin-bottom:16px;border:1px solid #333355;padding:16px;border-radius:10px">
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;font-size:0.75rem;font-weight:bold;color:#8888aa">
          <span>QUESTION ${i + 1} &nbsp;·&nbsp; ${dLabel[log.dynamicDiff]} Phase</span>
          <span class="${sc}">${si} ${sl}</span>
        </div>
        <p style="font-size:1rem;font-weight:bold;margin-bottom:12px;line-height:1.4">${log.q}</p>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">${opts}</div>
        ${expBlock}
      </div>
    `;
  }).join('');
  goTo('review');
}



function filterLeaderboard(cat, btn) {
  lbFilter = cat;
  document.querySelectorAll('.lb-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderLeaderboard();
}

function renderLeaderboard() {
  const sb = getScoreboard();
  const tbody = document.getElementById('lb-tbody');
  
  const filtered = sb.filter(e => lbFilter === 'all' || e.cat === lbFilter);
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="lb-empty">No performances tracked for this category yet. Be the first to trace an entry!</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((e, idx) => `
    <tr>
      <td><span class="lb-rank rank-${idx + 1}">#${idx + 1}</span></td>
      <td>${e.name || e.uname}</td>
      <td><span style="color:${CAT_COLORS[e.cat] || '#fff'}">${CAT_ICONS[e.cat] || ''} ${CAT_LABELS[e.cat] || e.cat}</span></td>
      <td><span class="lb-score">${e.score}</span></td>
      <td><span style="color:#8888aa">${e.pct}%</span></td>
      <td style="color:#8888aa;font-size:0.75rem">${e.date || '—'}</td>
    </tr>
  `).join('');
}


function renderProfileDashboard() {
  if (!currentUser || currentUser === ADMIN_USER) { goTo('home'); return; }

  document.getElementById('prof-name').textContent = playerName;
  document.getElementById('prof-user').textContent = '@' + currentUser;
  document.getElementById('prof-avatar').textContent = playerName.slice(0, 2).toUpperCase();

  const prog = getUserProgress(currentUser);
  const hist = getUserHistory(currentUser);

  
  const total = Object.values(prog).reduce((sum, entry) => sum + (entry.best || 0), 0);
  document.getElementById('prof-total-pts').textContent = total;

  document.getElementById('pstat-im').textContent = (prog.im ? prog.im.best : 0) + ' pts';
  document.getElementById('pstat-net').textContent = (prog.networking ? prog.networking.best : 0) + ' pts';
  document.getElementById('pstat-dsa').textContent = (prog.dsa ? prog.dsa.best : 0) + ' pts';
  document.getElementById('pstat-mm').textContent = (prog.multimedia ? prog.multimedia.best : 0) + ' pts';

  if (!hist.length) {
    document.getElementById('prof-history').innerHTML = `<div class="lb-empty" style="padding:30px;background:#1a1a3e;border-radius:12px;border:1px solid #333355">Play your first quiz to generate data history tracking records!</div>`;
  } else {
    document.getElementById('prof-history').innerHTML = `
      <div class="hist-table-wrap">
        <table class="hist-table">
          <thead>
            <tr><th>Subject</th><th>Score</th><th>Result</th><th>Avg Time</th><th>Date</th></tr>
          </thead>
          <tbody>
            ${hist.map(h => `
              <tr>
                <td>${CAT_ICONS[h.cat] || ''} ${CAT_LABELS[h.cat] || h.cat}</td>
                <td style="color:#f0c040">${h.score}</td>
                <td style="color:#8888aa">${h.correct}/${h.total} · ${h.pct}%</td>
                <td style="color:#8888aa">${h.avgTime || '?'}s</td>
                <td style="color:#8888aa;font-size:0.78rem">${h.date}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;
  }
}


function switchAdminTab(tab, btn) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  
  btn.classList.add('active');
  document.getElementById('atab-' + tab).classList.add('active');

  if (tab === 'questions') renderAdminQuestions();
  if (tab === 'users') renderAdminUsers();
  if (tab === 'scores') renderAdminScores();
}

function renderAdminPanel() {
  if (currentUser !== ADMIN_USER) { goTo('home'); return; }

  document.getElementById('admin-welcome').textContent = 'Welcome, Admin! Manage system configurations here.';
  
  const qb = getQBank();
  const totalQs = Object.values(qb).reduce((s, a) => s + a.length, 0);
  const users = getUsers();
  const sb = getScoreboard();

  document.getElementById('admin-stat-cards').innerHTML = `
    <div class="admin-stat"><div class="admin-stat-num">${totalQs}</div><div class="admin-stat-label">Total Questions</div></div>
    <div class="admin-stat"><div class="admin-stat-num">${Object.keys(users).length}</div><div class="admin-stat-label">Users Registered</div></div>
    <div class="admin-stat"><div class="admin-stat-num">${sb.length}</div><div class="admin-stat-label">Total Match Logged</div></div>
  `;
  renderAdminQuestions();
}

function renderAdminQuestions() {
  const qb = getQBank();
  const tbody = document.getElementById('admin-questions-tbody');
  const filterCat = document.getElementById('admin-filter-cat').value;
  
  let html = '';
  Object.keys(qb).forEach(cat => {
    if (filterCat !== 'all' && filterCat !== cat) return;
    
    qb[cat].forEach((q, idx) => {
      html += `
        <tr>
          <td><span class="cat-pill" style="background:${CAT_COLORS[cat]}22;color:${CAT_COLORS[cat]}">${cat.toUpperCase()}</span></td>
          <td><span class="diff-pill" style="color:${DIFF_COLOR[getDiffForQ(idx)] || '#fff'}">${getDiffForQ(idx).toUpperCase()}</span></td>
          <td><div class="q-preview" title="${q.q}">${q.q}</div></td>
          <td style="text-align:center"><button class="btn-danger" style="padding:4px 8px;font-size:0.72rem" onclick="adminDeleteQuestion('${cat}',${idx})">Delete</button></td>
        </tr>`;
    });
  });
  
  tbody.innerHTML = html || `<tr><td colspan="4" style="text-align:center;color:#8888aa;padding:20px">No matching questions in pool.</td></tr>`;
}

function adminDeleteQuestion(cat, idx) {
  if (!confirm(`Delete question #${idx + 1} from ${cat.toUpperCase()} pool?`)) return;
  const qb = getQBank();
  qb[cat].splice(idx, 1);
  saveQBank(qb);
  showAdminNotif('Question removed from storage cluster.', 'success');
  renderAdminPanel();
}

function adminAddQuestion() {
  const cat = document.getElementById('aq-cat').value;
  const diff = document.getElementById('aq-diff').value;
  const qText = document.getElementById('aq-q').value.trim();
  const o0 = document.getElementById('aq-o0').value.trim();
  const o1 = document.getElementById('aq-o1').value.trim();
  const o2 = document.getElementById('aq-o2').value.trim();
  const o3 = document.getElementById('aq-o3').value.trim();
  const ans = parseInt(document.getElementById('aq-ans').value);
  const exp = document.getElementById('aq-exp').value.trim();

  if (!qText || !o0 || !o1 || !o2 || !o3) { alert('Please fill in all mandatory question parameters.'); return; }

  const qb = getQBank();
  const newQ = { q: qText, opts: [o0, o1, o2, o3], ans: ans, exp: exp };

  
  if (diff === 'easy') qb[cat].unshift(newQ);
  else if (diff === 'medium') qb[cat].splice(5, 0, newQ);
  else qb[cat].push(newQ);

  saveQBank(qb);
  showAdminNotif('New question parameter initialized into system registry!', 'success');
  
  
  document.getElementById('aq-q').value = '';
  document.getElementById('aq-o0').value = ''; document.getElementById('aq-o1').value = '';
  document.getElementById('aq-o2').value = ''; document.getElementById('aq-o3').value = '';
  document.getElementById('aq-exp').value = '';
  
  renderAdminPanel();
}

function adminResetQBank() {
  if (!confirm('This resets pool questions back to original deployment data defaults. Proceed?')) return;
  localStorage.removeItem('mm_qbank');
  showAdminNotif('Question matrix restored to hardcoded profiles.', 'success');
  renderAdminPanel();
}

function renderAdminUsers() {
  const users = getUsers();
  const tbody = document.getElementById('admin-users-tbody');
  
  const keys = Object.keys(users);
  if (!keys.length) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:20px;color:#8888aa">No user nodes registered.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = keys.map(k => `
    <tr>
      <td style="font-weight:bold;color:#00e5ff">@${k}</td>
      <td>${users[k].name || '—'}</td>
      <td style="font-family:monospace;color:#aaaacc">${users[k].pass}</td>
      <td style="color:#8888aa;font-size:0.8rem">${users[k].joined || '—'}</td>
    </tr>`).join('');
}

function renderAdminScores() {
  const sb = getScoreboard();
  const tbody = document.getElementById('admin-scores-tbody');
  if (!sb.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:30px;color:#8888aa">No scores recorded yet.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = sb.slice(0, 50).map(e => `
    <tr>
      <td style="font-weight:bold">${e.name} <span style="font-size:0.75rem;color:#8888aa">(@${e.uname})</span></td>
      <td><span style="color:#00e5ff">${CAT_LABELS[e.cat] || e.cat}</span></td>
      <td style="color:#f0c040;font-weight:bold">${e.score}</td>
      <td style="color:#8888aa">${e.pct}%</td>
      <td style="color:#8888aa;font-size:0.78rem">${e.date || '—'}</td>
    </tr>`).join('');
}

function adminClearAllScores() {
  if (!confirm('Clear ALL scores? This cannot be undone.')) return;
  saveScoreboard([]);
  showAdminNotif('All scores cleared.', 'success');
  renderAdminScores();
  renderAdminPanel();
}

function showAdminNotif(msg, type) {
  const el = document.getElementById('admin-notif');
  if (!el) return;
  el.className = 'notif-box ' + type;
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 3500);
}


function showFb(el, type, msg) {
  if (!el) return;
  el.className = 'feedback show ' + type;
  el.textContent = msg;
  setTimeout(() => el.className = 'feedback', 4000);
}