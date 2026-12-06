import { SubjectRoadmap } from './types';

export const SUBJECTS_DATA: SubjectRoadmap[] = [
  {
    id: 'coa',
    code: 'BCS302',
    shortName: 'COA',
    title: 'Computer Organization & Architecture',
    subtitle: 'High-Yield PYQ Strategy & Formula Reference',
    creditsLine: '4 Credits · 30 Sessional + 70 ESE · 40 Lectures',
    accentHex: '#312E81',
    darkAccentHex: '#818CF8',
    pdfPath: '/assets/aistudio/COA__BCS302__80_20_Study_Roadmap_3047ea68.pdf',
    pdfFileName: 'COA_BCS302_80_20_Study_Roadmap.pdf',
    executiveSummary:
      'Mastering roughly 15 recurring numericals and block diagrams across Units II, III, and IV—paired with DMA and Addressing Modes from Units V and I—covers about 20–25% of syllabus effort while unlocking 75–80% of the 70-mark End Semester Examination.',
    scoringPrincipleTitle: 'Core Scoring Principle: Diagrams + Step-Marked Numericals',
    scoringPrincipleBody:
      'Unlike pure theory subjects, COA rewards structured visual and mathematical answers. A neat, labeled block diagram (DMA Controller, Daisy Chaining, or Cache Mapping) or a clean register-trace table (Booth’s/Division) secures 50–100% of a long question’s marks with minimal prose.',
    stages: [
      {
        key: 'P1',
        label: 'Priority 1 · Backbone',
        timeShare: '35% Time',
        focusArea: 'Unit III (Control Unit) & Unit II (ALU Numericals)',
        summary: 'Lock in the highest-scoring guaranteed long questions and full-mark numerical traces first.',
        topics: [
          {
            id: 'coa-p1-hardwired',
            title: 'Hardwired vs. Microprogrammed Control',
            unit: 'Unit III',
            detail: 'Memorize 5-point comparison table and block diagrams for both control unit designs.',
            examNote: 'Most repeated COA long question across AKTU papers.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-microprog',
            title: 'Horizontal vs. Vertical Microprogramming',
            unit: 'Unit III',
            detail: 'Compare control word format, parallelism, speed, and decoder overhead.',
            examNote: 'Frequently paired with Control Unit architecture.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-formats',
            title: 'Instruction Formats (3-, 2-, 1-, 0-Address)',
            unit: 'Unit III',
            detail: 'Evaluate expressions like X = (A + B) × (C + D) across all four instruction address formats.',
            examNote: 'Predictable step-by-step register/stack trace.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-cycle-pipe',
            title: 'Instruction Cycle Flowchart & Pipelining',
            unit: 'Unit III',
            detail: 'Single-bus control sequence, pipeline stages, 3 hazard types (structural, data, control), and speedup numericals.',
            examNote: 'S = (n·tn) / ((k + n − 1)·tp); approaches k as n → ∞.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-booth',
            title: "Booth's Signed Multiplication",
            unit: 'Unit II',
            detail: 'Solve 3 traces (pos×neg, neg×neg) e.g. (−7) × (+3) and (+15) × (−13) with flowchart and AC|Q|Q−1|Op|SC table.',
            examNote: 'Pure numerical with full-mark potential.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-division',
            title: 'Restoring & Non-Restoring Division',
            unit: 'Unit II',
            detail: 'Practice 2 full register traces (e.g., 13 ÷ 3) showing shift, subtract/add, and quotient bit setting.',
            examNote: 'Always declare bit-width and 2’s complement up front.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-ieee754',
            title: 'IEEE-754 Floating-Point Standard',
            unit: 'Unit II',
            detail: 'Convert 32-bit Single (Bias 127) and 64-bit Double (Bias 1023) values such as −12.625.',
            examNote: 'Show Sign, Biased Exponent, and 23-bit Mantissa clearly.',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p1-cla',
            title: 'Carry Look-Ahead Adder (CLA)',
            unit: 'Unit II',
            detail: 'Derive Propagate (Pi = Ai ⊕ Bi), Generate (Gi = Ai · Bi), Carry-out equations, and circuit.',
            examNote: 'Show Ci+1 expansion cleanly for 4-bit CLA.',
            yieldLabel: 'Very High',
          },
        ],
      },
      {
        key: 'P2',
        label: 'Priority 2 · High ROI',
        timeShare: '30% Time',
        focusArea: 'Unit IV (Memory) & Unit V (Input / Output)',
        summary: 'Predictable diagram-and-formula questions covering memory hierarchy and I/O interfaces.',
        topics: [
          {
            id: 'coa-p2-cache-map',
            title: 'Cache Mapping & Bit-Split Numericals',
            unit: 'Unit IV',
            detail: 'Direct, Associative, and Set-Associative mapping diagrams plus Tag / Line (Index) / Word Offset bit math.',
            examNote: 'Write powers of 2 explicitly (e.g., 64 KB = 2^16 bytes).',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p2-cache-aat',
            title: 'Average Access Time & Write Policies',
            unit: 'Unit IV',
            detail: 'Compute 1-level & 2-level cache Tavg using Hit Ratio H, and compare Write-Through vs. Write-Back.',
            examNote: 'Tavg = H·Tc + (1 − H)·(Tc + Tm).',
            yieldLabel: 'Very High',
          },
          {
            id: 'coa-p2-ram',
            title: '2D vs. 2½D RAM & Chip Expansion',
            unit: 'Unit IV',
            detail: 'Draw 2D vs. 2½D memory cell organizations and solve RAM chip expansion numericals.',
            examNote: 'High-yield comparison + block diagram.',
            yieldLabel: 'High',
          },
          {
            id: 'coa-p2-virtual',
            title: 'Virtual Memory, TLB & FIFO/LRU Paging',
            unit: 'Unit IV',
            detail: 'Explain paging with TLB and trace FIFO / LRU page-replacement fault counts.',
            examNote: 'Show frame table at every reference step.',
            yieldLabel: 'High',
          },
          {
            id: 'coa-p2-dma',
            title: 'DMA Controller & Modes of Data Transfer',
            unit: 'Unit V',
            detail: 'Rehearse DMA Controller block diagram, burst vs. cycle stealing, and compare Programmed vs. Interrupt vs. DMA.',
            examNote: 'Compact unit with guaranteed diagram marks.',
            yieldLabel: 'High ROI',
          },
          {
            id: 'coa-p2-async',
            title: 'Asynchronous Data Transfer & Interrupts',
            unit: 'Unit V',
            detail: 'Draw Strobe control vs. Handshaking timing diagrams; review Interrupts/Exceptions and I/O Interface needs.',
            examNote: 'Include source-initiated and destination-initiated waveforms.',
            yieldLabel: 'High ROI',
          },
        ],
      },
      {
        key: 'P3',
        label: 'Priority 3 · Easy Wins',
        timeShare: '20% Time',
        focusArea: 'Unit I (Architecture & Bus)',
        summary: 'Fastest unit to finish—focus on effective address calculations and bus diagrams.',
        topics: [
          {
            id: 'coa-p3-addressing',
            title: 'Addressing Modes & Effective Address',
            unit: 'Unit I',
            detail: 'Practice Immediate, Direct, Indirect, Register, Register Indirect, Indexed, and Relative EA numericals.',
            examNote: 'State the Effective Address formula for each mode.',
            yieldLabel: 'High',
          },
          {
            id: 'coa-p3-arbitration',
            title: 'Bus Arbitration Schemes',
            unit: 'Unit I',
            detail: 'Draw and compare Daisy Chaining, Polling, and Independent Request arbitration circuits.',
            examNote: 'Label Bus Request, Bus Grant, and Bus Busy lines.',
            yieldLabel: 'High',
          },
          {
            id: 'coa-p3-commonbus',
            title: '4-Register Common Bus & Stack Organization',
            unit: 'Unit I',
            detail: 'Draw Common Bus using 4×1 MUX vs. Tri-state buffers; review Register vs. Memory stack (SP, FULL, EMTY).',
            examNote: 'Write PUSH and POP micro-operation sequences.',
            yieldLabel: 'High',
          },
        ],
      },
      {
        key: 'P4',
        label: 'Priority 4 · Section A',
        timeShare: '15% Time',
        focusArea: '2-Mark Rapid Fire (All 5 Units)',
        summary: 'Crisp 3-line definitions and comparisons for quick Section A scoring.',
        topics: [
          {
            id: 'coa-p4-mem-defs',
            title: 'SRAM vs. DRAM, ROM Types & Locality',
            unit: 'Unit IV',
            detail: 'Memorize SRAM vs. DRAM, PROM/EPROM/EEPROM, Temporal & Spatial Locality, and Hit Ratio.',
            examNote: '2-mark Section A staples.',
            yieldLabel: 'Section A',
          },
          {
            id: 'coa-p4-arch-defs',
            title: 'Guard Bits, RISC vs. CISC & RTL',
            unit: 'Units I–III',
            detail: 'Review Guard Bits in floating-point, RISC vs. CISC distinctions, and RTL syntax (R2 ← M[AR]).',
            examNote: 'Concise 3-line exam definitions.',
            yieldLabel: 'Section A',
          },
          {
            id: 'coa-p4-io-defs',
            title: 'Magnetic/Optical Disks & Serial Comms',
            unit: 'Units IV–V',
            detail: 'Skim auxiliary memory basics and Synchronous vs. Asynchronous serial communication.',
            examNote: 'Short comparison bullets only.',
            yieldLabel: 'Section A',
          },
        ],
      },
    ],
    lowYield: [
      { unit: 'Unit I', topics: 'Generic functional unit essays and basic Register Transfer Language (RTL) syntax definitions.' },
      { unit: 'Unit II', topics: 'Full gate-level Array Multiplier schematics and obscure ALU combinational logic edge cases.' },
      { unit: 'Unit III', topics: 'Internal micro-program sequencer gate-level diagrams and lengthy RISC vs. CISC descriptive essays.' },
      { unit: 'Unit IV', topics: 'Mechanical details of magnetic disks, magnetic tapes, optical disks, and deep ROM taxonomy.' },
      { unit: 'Unit V', topics: 'Peripheral device catalogs, serial interface pinout specifications, and detailed I/O channel architectures.' },
    ],
    pyqMatrix: [
      {
        unit: 'Unit III · Control Unit',
        lectures: '08 Lectures',
        syllabusScope: 'Instruction types/formats, instruction cycles, micro-operations, complete instruction execution, RISC, pipelining, hardwired & microprogrammed control, horizontal & vertical microprogramming.',
        archetypes: [
          'Hardwired vs. Microprogrammed Control (comparison table + block diagrams).',
          'Horizontal vs. Vertical Microprogramming.',
          'Evaluate X = (A + B) × (C + D) using 3-, 2-, 1-, and 0-address formats.',
          'Instruction Cycle flowchart & single-bus control sequence.',
          'Pipelining, hazards (structural/data/control), and speedup numericals.',
        ],
        examYield: 'Very High · Guaranteed long questions',
      },
      {
        unit: 'Unit II · ALU',
        lectures: '08 Lectures',
        syllabusScope: "Carry look-ahead adders, signed operand multiplication, Booth's algorithm, array multiplier, division & logic ops, floating-point arithmetic, ALU design, IEEE-754 standard.",
        archetypes: [
          "Booth's Multiplication step-by-step table + flowchart (e.g., (−7) × (+3) or (+15) × (−13)).",
          'IEEE-754 32-bit Single & 64-bit Double precision conversion.',
          'Restoring & Non-Restoring Division trace (e.g., 13 ÷ 3).',
          'Carry Look-Ahead Adder (CLA) propagate/generate equations & circuit.',
        ],
        examYield: 'Very High · Full-mark numericals',
      },
      {
        unit: 'Unit IV · Memory',
        lectures: '08 Lectures',
        syllabusScope: 'Hierarchy, semiconductor RAM, 2D & 2½D organization, ROM, Cache (design, performance, mapping, replacement), auxiliary memory, Virtual memory.',
        archetypes: [
          'Cache Address Mapping (Direct, Associative, Set-Associative) + Tag / Index / Offset bits.',
          'Average Access Time using hit ratio (1-level and 2-level cache).',
          '2D vs. 2½D RAM organization & RAM chip expansion numericals.',
          'Virtual Memory (paging, TLB) + FIFO / LRU page-fault numericals.',
        ],
        examYield: 'Very High · Guaranteed 1–2 long Qs',
      },
      {
        unit: 'Unit V · Input / Output',
        lectures: '08 Lectures',
        syllabusScope: 'Peripherals, I/O interface/ports, interrupts & exceptions, Programmed I/O, Interrupt-initiated I/O, DMA, I/O channels/processors, synchronous & asynchronous serial comms.',
        archetypes: [
          'DMA Controller block diagram, working (burst vs. cycle stealing), and advantages.',
          'Modes of Data Transfer comparison (Programmed vs. Interrupt-Initiated vs. DMA).',
          'Asynchronous Data Transfer: Strobe control vs. Handshaking timing diagrams.',
          'Need for I/O Interface & Interrupt Hardware / Priority Interrupts.',
        ],
        examYield: 'High ROI · Compact, fixed diagrams',
      },
      {
        unit: 'Unit I · Introduction',
        lectures: '08 Lectures',
        syllabusScope: 'Functional units, bus architecture/types/arbitration, register/bus/memory transfer, general register & stack organization, addressing modes.',
        archetypes: [
          'Addressing Modes (Immediate, Direct, Indirect, Register, Indexed, Relative) + EA numericals.',
          'Bus Arbitration (Daisy Chaining, Polling, Independent Request) with diagrams.',
          'Common Bus System using Multiplexers vs. Tri-state buffers.',
          'Stack Organization: Register stack vs. Memory stack (PUSH / POP micro-operations).',
        ],
        examYield: 'High · Fastest unit to complete',
      },
    ],
    formulas: [
      {
        topic: 'Carry Look-Ahead Adder (CLA)',
        unit: 'Unit II',
        lines: [
          'Generate: Gi = Ai · Bi   |   Propagate: Pi = Ai ⊕ Bi',
          'Carry out: Ci+1 = Gi + Pi · Ci   |   Sum: Si = Pi ⊕ Ci',
        ],
      },
      {
        topic: 'IEEE-754 Floating-Point Standard',
        unit: 'Unit II (32-bit / 64-bit)',
        lines: [
          'Single (32-bit): Sign (1 bit) | Biased Exponent E (8 bits, Bias = 127) | Mantissa M (23 bits)',
          'Value: (−1)^S × 1.M × 2^(E − 127)   (Double 64-bit: 1 Sign, 11 Exp Bias 1023, 52 Mantissa)',
        ],
      },
      {
        topic: "Booth's Multiplication Trace",
        unit: 'Unit II',
        lines: [
          'Standard trace columns: AC | Q | Q−1 | Operation | SC',
          'Check (Q0, Q−1): 10 ⇒ AC ← AC − M;  01 ⇒ AC ← AC + M;  00/11 ⇒ no add/sub; then ASHR & SC ← SC − 1.',
        ],
      },
      {
        topic: 'Pipeline Speedup',
        unit: 'Unit III',
        lines: [
          'S = (n · tn) / ((k + n − 1) · tp)',
          'k = stages, n = tasks, tn = non-pipelined time, tp = pipeline clock cycle. Max speedup → k as n → ∞.',
        ],
      },
      {
        topic: 'Cache Performance & Address Split',
        unit: 'Unit IV',
        lines: [
          'Average Access Time (Hierarchical): Tavg = H · Tc + (1 − H) · (Tc + Tm)',
          'Direct Mapping Address Split: Tag | Line (Index) | Word Offset, where Total Bits = log2(Main Memory Size).',
        ],
      },
    ],
    referenceTables: [],
    codeTemplates: [],
    examTactics: [
      {
        title: 'Lead with block diagrams and flowcharts',
        body: "Neat labeled diagrams (DMA Controller, Daisy Chaining, Booth's Flowchart, Instruction Cycle, Cache Mapping) earn half the marks immediately before the evaluator reads your prose.",
      },
      {
        title: 'Standardize register-trace tables',
        body: "For Booth's and Division numericals, always state bit-width and 2's complement binary representations at the top, then use fixed columns (AC | Q | Q−1 | Operation | SC).",
      },
      {
        title: 'Write powers of 2 explicitly in memory math',
        body: 'For Cache Mapping and RAM-chip expansion, show every conversion step (e.g., 64 KB = 2^16 bytes ⇒ 16-bit address) so step-marking protects your score.',
      },
      {
        title: 'Use 5-point comparison tables',
        body: 'Answer Hardwired vs. Microprogrammed, Horizontal vs. Vertical, 2D vs. 2½D RAM, and Programmed vs. Interrupt vs. DMA with a structured 5-point table plus a small diagram.',
      },
    ],
    courseOutcomes: [
      { code: 'CO1', level: 'K1, K2', description: 'Study of the basic structure and operation of a digital computer system.' },
      { code: 'CO2', level: 'K2, K4', description: 'Analysis of the design of arithmetic & logic unit and understanding of fixed-point and floating-point arithmetic operations.' },
      { code: 'CO3', level: 'K3', description: 'Implementation of control unit techniques and the concept of Pipelining.' },
      { code: 'CO4', level: 'K2', description: 'Understanding the hierarchical memory system, cache memories, and virtual memory.' },
      { code: 'CO5', level: 'K2, K4', description: 'Understanding the different ways of communicating with I/O devices and standard I/O interfaces.' },
    ],
    textbooks: [
      'M. Mano, Computer System Architecture',
      'Carl Hamacher, Zvonko Vranesic, Safwat Zaky, Computer Organization, 5th Ed., McGraw-Hill',
      'John P. Hayes, Computer Architecture and Organization, 3rd Ed., Tata McGraw-Hill',
      'William Stallings, Computer Organization and Architecture, 7th Ed., Pearson',
      'David A. Patterson & John L. Hennessy, Computer Architecture—A Quantitative Approach, 5th Ed., Elsevier',
    ],
  },
  {
    id: 'ds',
    code: 'BCS301',
    shortName: 'Data Structure',
    title: 'Data Structure',
    subtitle: 'High-Yield PYQ Strategy, Formulas & C Templates',
    creditsLine: '4 Credits · 30 Sessional + 70 ESE · 40 Lectures',
    accentHex: '#065F46',
    darkAccentHex: '#34D399',
    pdfPath: '/assets/aistudio/Data_Structure__BCS301__80_20_Study_Roadmap_3f383f98.pdf',
    pdfFileName: 'Data_Structure_BCS301_80_20_Study_Roadmap.pdf',
    executiveSummary:
      'Mastering roughly 15 recurring trace-based algorithms and reusable C-code templates across Units IV, V, and III—paired with Array Address Math, Linked-List Polynomials, and Stack Expression Conversion from Units I and II—covers 20–25% of syllabus effort while unlocking 75–80% of ESE marks.',
    scoringPrincipleTitle: 'Core Scoring Principle: Intermediate Trace States',
    scoringPrincipleBody:
      "In BCS301, evaluators award step marks primarily on intermediate states. Showing every tree snapshot after an AVL rotation, every partition pass in Quick Sort, every distance row in Dijkstra's table, or every stack state in Infix-to-Postfix guarantees near-full marks even if a minor arithmetic slip occurs.",
    stages: [
      {
        key: 'P1',
        label: 'Priority 1 · Guaranteed',
        timeShare: '35% Time',
        focusArea: 'Unit V (Graphs) & Unit IV (Trees)',
        summary: 'Lock in the most predictable, full-mark deterministic trace problems first.',
        topics: [
          {
            id: 'ds-p1-dijkstra',
            title: "Dijkstra's Shortest Path Table",
            unit: 'Unit V',
            detail: 'Drill 2 full source-to-all-nodes distance relaxation tables with visited set tracking.',
            examNote: 'Show every relaxation row cleanly.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p1-mst',
            title: "Prim's & Kruskal's MST Construction",
            unit: 'Unit V',
            detail: 'Practice 2 full traces each building Minimum Cost Spanning Trees and total edge cost.',
            examNote: 'State edge selection order and cycle check.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p1-bfs-dfs',
            title: 'BFS vs. DFS & Graph Representations',
            unit: 'Unit V',
            detail: 'Revise BFS (Queue) vs. DFS (Stack) traversal trees, Adjacency Matrix vs. List, and indegree/outdegree C snippet.',
            examNote: 'Shortest unit with highest ROI.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p1-bt-construct',
            title: 'Binary Tree Construction (Traversals)',
            unit: 'Unit IV',
            detail: 'Reconstruct a unique Binary Tree from given Inorder + Preorder or Inorder + Postorder sequences.',
            examNote: 'Show recursive root-splitting steps.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p1-avl',
            title: 'AVL Tree Rotations (LL, RR, LR, RL)',
            unit: 'Unit IV',
            detail: 'Insert 8–10 keys into an AVL Tree displaying balance factors and separate tree snapshots after each rotation.',
            examNote: 'Guaranteed long question candidate.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p1-btree',
            title: 'B-Tree Insertion (Order 5) & BST Deletion',
            unit: 'Unit IV',
            detail: 'Build an order-5 B-Tree showing median splits and revise all 3 cases of BST deletion.',
            examNote: 'Verify max/min keys per node.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p1-huffman',
            title: 'Huffman Coding Tree & Average Length',
            unit: 'Unit IV',
            detail: 'Construct optimal prefix code tree from character frequencies and compute average code length.',
            examNote: 'Always write final codeword table.',
            yieldLabel: 'Very High',
          },
        ],
      },
      {
        key: 'P2',
        label: 'Priority 2 · Traces & Code',
        timeShare: '30% Time',
        focusArea: 'Unit III (Sorting/Hashing) & Unit II (Stacks/Queues)',
        summary: 'Almost certain sorting pass + hashing question paired with stack traces and short C functions.',
        topics: [
          {
            id: 'ds-p2-sorts',
            title: 'Quick Sort, Merge Sort & Heap Sort Traces',
            unit: 'Unit III',
            detail: 'Trace Quick Sort partition, Merge Sort divide/merge tree, and Heap Sort heapify + extract-max.',
            examNote: 'Append a Complexity & Stability Box to every Unit III answer.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p2-basic-sorts',
            title: 'Insertion/Selection Sort & Binary Search C Code',
            unit: 'Unit III',
            detail: 'Memorize full Sorting Complexity & Stability table plus iterative and recursive Binary Search C code.',
            examNote: 'Know Best, Average, Worst, Aux Space, and Stability.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p2-hashing',
            title: 'Hashing & Collision Resolution',
            unit: 'Unit III',
            detail: 'Division method plus Separate Chaining, Linear Probing, Quadratic Probing, and Double Hashing.',
            examNote: 'Show probe sequence explicitly when collisions occur.',
            yieldLabel: 'Very High',
          },
          {
            id: 'ds-p2-infix',
            title: 'Infix-to-Postfix & Postfix Evaluation',
            unit: 'Unit II',
            detail: 'Trace stack table for expressions like A + (B * C - (D / E ^ F) * G) * H and evaluate postfix expressions.',
            examNote: 'Remember ^ is right-associative.',
            yieldLabel: 'High',
          },
          {
            id: 'ds-p2-cqueue',
            title: 'Circular Queue & Linked-List Stack C Code',
            unit: 'Unit II',
            detail: 'Memorize empty/full conditions ((rear + 1) % max == front) and C functions for enqueue/dequeue.',
            examNote: 'Reuse universal struct Node across SLL, Stack, and Queue.',
            yieldLabel: 'High',
          },
          {
            id: 'ds-p2-recursion',
            title: 'Tower of Hanoi Recursion & Deque/Priority Queue',
            unit: 'Unit II',
            detail: 'Draw recursion tree for Tower of Hanoi (2^n − 1 moves), Tail Recursion, and Deque/Priority Queue ops.',
            examNote: 'State base case clearly.',
            yieldLabel: 'High',
          },
        ],
      },
      {
        key: 'P3',
        label: 'Priority 3 · Math & Pointers',
        timeShare: '20% Time',
        focusArea: 'Unit I (Arrays & Linked Lists)',
        summary: 'Heavy weight in Section A + B via exact memory address math and pointer manipulations.',
        topics: [
          {
            id: 'ds-p3-array-addr',
            title: '2D & 3D Array Address Calculation',
            unit: 'Unit I',
            detail: 'Master Row Major and Column Major address formulas with custom lower and upper bounds.',
            examNote: 'Double-check M = UB1 − LB1 + 1 and N = UB2 − LB2 + 1.',
            yieldLabel: 'High',
          },
          {
            id: 'ds-p3-ll-ops',
            title: 'SLL & DLL Insert, Delete & Polynomial Addition',
            unit: 'Unit I',
            detail: 'Memorize struct Node, insertion after a node, deletion, concatenation, and Linked-List Polynomial Addition.',
            examNote: 'Draw 2-step prev/curr/next box-and-arrow diagrams beside code.',
            yieldLabel: 'High',
          },
          {
            id: 'ds-p3-asymptotic',
            title: 'Asymptotic Notations (O, Θ, Ω) & Sparse Matrix',
            unit: 'Unit I',
            detail: 'Draw growth graphs for Big-O, Theta, Omega, explain ADT & Time-Space Trade-off, and 3-tuple Sparse Matrix.',
            examNote: 'Show formal c and n0 definitions with neat graphs.',
            yieldLabel: 'High',
          },
        ],
      },
      {
        key: 'P4',
        label: 'Priority 4 · Section A',
        timeShare: '15% Time',
        focusArea: '2-Mark Rapid Fire (All 5 Units)',
        summary: 'Crisp 3-line definitions and tree/graph formulas for Section A.',
        topics: [
          {
            id: 'ds-p4-core-defs',
            title: 'Tail Recursion, ADT, Time-Space & Array vs. LL',
            unit: 'Units I–III',
            detail: 'Revise crisp definitions of Tail Recursion, ADT, Time-Space Trade-off, Array vs. Linked List, Internal vs. External Sorting.',
            examNote: 'Keep answers under 3–4 sharp bullet lines.',
            yieldLabel: 'Section A',
          },
          {
            id: 'ds-p4-tree-graph-defs',
            title: 'Expression/Threaded Trees, Height & Warshall',
            unit: 'Units IV–V',
            detail: 'Complete Binary Tree height ⌊log2 n⌋, External vs. Internal path length (E = I + 2n), BST vs. Heap, and Warshall transitive closure.',
            examNote: 'High-frequency Section A formulas.',
            yieldLabel: 'Section A',
          },
        ],
      },
    ],
    lowYield: [
      { unit: 'Unit I', topics: 'Built-in C data type descriptions, 2-variable polynomial multiplication, and array-based linked list implementation.' },
      { unit: 'Unit II', topics: 'Deque array-mapping edge cases and formal manual recursion-removal proofs.' },
      { unit: 'Unit III', topics: 'Index Sequential Search theory and lengthy Bubble/Radix Sort C implementations.' },
      { unit: 'Unit IV', topics: 'Extended binary tree proofs and full Threaded Binary Tree insertion C code.' },
      { unit: 'Unit V', topics: "Connected component formal proofs and long Warshall's C implementations." },
    ],
    pyqMatrix: [
      {
        unit: 'Unit IV · Trees',
        lectures: '08 Lectures',
        syllabusScope: 'Binary trees, array/pointer representation, BST ops, strictly/complete/extended trees, traversals, tree construction, threaded trees, Huffman coding, AVL, B-Tree, Binary Heaps.',
        archetypes: [
          'Construct Binary Tree from given Inorder + Postorder/Preorder traversals.',
          'AVL Tree insertion showing LL, RR, LR, RL rotations and balance factors.',
          'B-Tree insertion (e.g., order 5 key sequence) and structural properties.',
          'Huffman Coding tree construction + average code length calculation.',
          'Section A staples: BST vs. Heap, complete binary tree height, Threaded Binary Tree.',
        ],
        examYield: 'Very High · Guaranteed 1–2 long Qs',
      },
      {
        unit: 'Unit V · Graphs',
        lectures: '08 Lectures',
        syllabusScope: "Terminology, Adjacency Matrix & List, DFS & BFS, connected components, spanning trees, MST (Prim's & Kruskal's), Warshall & Dijkstra algorithms.",
        archetypes: [
          "Dijkstra's Shortest Path table from a source vertex to all nodes.",
          "Prim's or Kruskal's algorithm to construct Minimum Cost Spanning Tree (MST).",
          'BFS vs. DFS comparison, algorithms, and traversal tree construction.',
          'Graph representations in memory + C snippet for vertex indegree/outdegree.',
        ],
        examYield: 'Very High · Shortest unit, highest ROI',
      },
      {
        unit: 'Unit III · Searching & Sorting',
        lectures: '08 Lectures',
        syllabusScope: 'Sequential, Index Sequential, Binary Search; Hashing & collision resolution; Insertion, Selection, Bubble, Quick, Merge, Heap & Radix Sort.',
        archetypes: [
          'Trace Quick Sort, Merge Sort, or Heap Sort on an array + complexity & stability.',
          'Trace & write C code for Insertion / Selection Sort and Binary Search.',
          'Hashing: division method + Collision Resolution (Chaining, Linear/Quadratic Probing, Double Hashing).',
        ],
        examYield: 'Very High · Almost certain 1 Sort + 1 Hashing Q',
      },
      {
        unit: 'Unit I · Intro, Arrays & Linked Lists',
        lectures: '08 Lectures',
        syllabusScope: 'Complexity, Big-O/Θ/Ω, time-space trade-off, ADT; 1D–nD Row/Column Major formulae, Sparse Matrices; SLL, DLL, CLL ops & Polynomial arithmetic.',
        archetypes: [
          '2D/3D Array Address Calculation (Row Major & Column Major with custom bounds).',
          'Polynomial representation & C function to add two polynomials using Linked List.',
          'Singly / Doubly Linked List insertion, deletion, concatenation C functions.',
          'Asymptotic Notations (with graphs), ADT, Time-Space Trade-off & Sparse Matrix triplet.',
        ],
        examYield: 'High · Heavy weight in Section A + B',
      },
      {
        unit: 'Unit II · Stacks & Queues',
        lectures: '08 Lectures',
        syllabusScope: 'Stack ADT, Push/Pop, array & linked C code, Prefix/Postfix conversion & evaluation, Recursion (tail, Tower of Hanoi, Fibonacci, Binary Search); Queues, Circular Queue, Deque, Priority Queue.',
        archetypes: [
          'Infix to Postfix conversion algorithm + stack trace (e.g., A + (B * C - (D / E ^ F) * G) * H).',
          'Postfix expression evaluation using stack.',
          'Circular Queue: empty/full conditions + C functions for enqueue / dequeue.',
          'Deque / Priority Queue operations, Tail Recursion, and Tower of Hanoi (2^n − 1 moves).',
        ],
        examYield: 'High · Predictable stack traces + short C code',
      },
    ],
    formulas: [
      {
        topic: '2D Array Address Formulas (Row & Column Major)',
        unit: 'Unit I',
        lines: [
          'Array A[LB1..UB1][LB2..UB2], element size W, rows M = UB1 − LB1 + 1, cols N = UB2 − LB2 + 1',
          'Row Major:    LOC(A[i][j]) = Base + W × [(i − LB1) × N + (j − LB2)]',
          'Column Major: LOC(A[i][j]) = Base + W × [(j − LB2) × M + (i − LB1)]',
        ],
      },
      {
        topic: 'Trees & Recursion Quick Formulas',
        unit: 'Units II & IV',
        lines: [
          'Tower of Hanoi moves = 2^n − 1',
          'Complete Binary Tree height = ⌊log2 n⌋   |   External vs. Internal path length: E = I + 2n',
        ],
      },
    ],
    referenceTables: [
      {
        title: 'Sorting Algorithms Complexity & Stability Summary (Unit III)',
        headers: ['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Aux. Space', 'Stable?'],
        rows: [
          ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
          ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No'],
          ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'No'],
          ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
          ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No'],
        ],
      },
    ],
    codeTemplates: [
      {
        title: 'Universal Linked-List Node & Circular Queue Enqueue',
        unit: 'Units I & II',
        language: 'c',
        code: `/* Universal Linked-List Node (Reuse for SLL, Stack, Queue) */
struct Node {
    int data;
    struct Node *next;
};

/* Circular Queue Enqueue & Full Condition */
void enqueue(int q[], int *front, int *rear, int max, int val) {
    if ((*rear + 1) % max == *front) {
        printf("Queue Overflow\\n");
        return;
    }
    if (*front == -1) *front = 0;
    *rear = (*rear + 1) % max;
    q[*rear] = val;
}`,
      },
    ],
    examTactics: [
      {
        title: 'Always show intermediate states in traces',
        body: 'Draw a clean step-by-step table or separate tree snapshot after every AVL rotation, Quick Sort partition, Dijkstra relaxation, or Infix-to-Postfix scan.',
      },
      {
        title: 'Append a Complexity Box to every Unit III answer',
        body: 'Whenever you write or trace a sorting or searching algorithm, add a 3-line summary listing Best/Average/Worst Time Complexity, Auxiliary Space, and Stability.',
      },
      {
        title: 'Pair C pointer code with box-and-arrow diagrams',
        body: 'Beside any Linked List insertion, deletion, or reversal function, draw a 2-step pointer diagram showing prev, curr, and next links so evaluators verify your logic instantly.',
      },
    ],
    courseOutcomes: [
      { code: 'CO1', level: 'K1, K2', description: 'Describe how arrays, linked lists, stacks, queues, trees, and graphs are represented in memory, used by algorithms, and their common applications.' },
      { code: 'CO2', level: 'K2', description: 'Discuss the computational efficiency of sorting and searching algorithms.' },
      { code: 'CO3', level: 'K3', description: 'Implementation of Trees and Graphs and perform various operations on these data structures.' },
      { code: 'CO4', level: 'K4', description: 'Understanding the concept of recursion, application of recursion, and its implementation and removal of recursion.' },
      { code: 'CO5', level: 'K5, K6', description: 'Identify alternative implementations of data structures with respect to performance to solve a real-world problem.' },
    ],
    textbooks: [
      'Tenenbaum, Langsam & Augenstein, Data Structures Using C and C++, PHI',
      'Horowitz & Sahni, Fundamentals of Data Structures, Galgotia',
      "Lipschutz, Data Structures, Schaum's Outline Series, TMH",
      'Reema Thareja, Data Structure Using C, Oxford',
      'A.K. Sharma, Data Structure Using C, Pearson',
    ],
  },
  {
    id: 'de',
    code: 'BOE310',
    shortName: 'Digital Electronics',
    title: 'Digital Electronics',
    subtitle: 'High-Yield PYQ Strategy, Excitation Tables & Logic Family Reference',
    creditsLine: 'Open Elective · Semester III · 70 ESE',
    accentHex: '#0369A1',
    darkAccentHex: '#38BDF8',
    pdfPath: '/assets/aistudio/Digital_Electronics__BOE310__80_20_Study_Roadmap_bb32b8cb.pdf',
    pdfFileName: 'Digital_Electronics_BOE310_80_20_Study_Roadmap.pdf',
    executiveSummary:
      'Mastering roughly 15 recurring design procedures, simplification methods, and logic-family comparisons across Units I, V, II, and III—paired with Race-Free State Assignment and Hazards from Unit IV—covers 20–25% of syllabus effort while unlocking 75–80% of the 70-mark ESE.',
    scoringPrincipleTitle: 'Core Scoring Principle: The 4-Step Design Pipeline',
    scoringPrincipleBody:
      'Every design question in Units I–IV follows one universal pipeline: Truth/Excitation Table → K-Map with Circled Groups → Minimized Boolean Equation → Neat Gate Diagram. Showing all four steps clearly guarantees 5–7 marks via step marking even if a minor gate-drawing slip occurs.',
    stages: [
      {
        key: 'P1',
        label: 'Priority 1 · Backbone',
        timeShare: '35% Time',
        focusArea: 'Unit I (Simplification) & Unit V (Logic Families & PLDs)',
        summary: 'Units I and V consistently anchor the highest repeat count across AKTU BOE310 papers.',
        topics: [
          {
            id: 'de-p1-kmap',
            title: "4-Variable K-Map (SOP/POS with Don't Care)",
            unit: 'Unit I',
            detail: 'Simplify Σm(...) + d(...) and ΠM(...) expressions and draw the minimized gate circuit.',
            examNote: 'Circle octets → quads → pairs cleanly.',
            yieldLabel: 'Very High',
          },
          {
            id: 'de-p1-bases',
            title: "Fractional Base Conversions & 1's/2's Complement",
            unit: 'Unit I',
            detail: 'Drill binary/decimal/octal/hex fractional conversions and signed 2’s complement subtraction.',
            examNote: 'Show carry discard vs. negative re-complement rules.',
            yieldLabel: 'Very High',
          },
          {
            id: 'de-p1-nand-codes',
            title: 'NAND/NOR Universal Gates & Code Converters',
            unit: 'Unit I',
            detail: 'Realize Boolean functions and XOR using NAND/NOR only; design Excess-3 ↔ BCD and Binary ↔ Gray converters.',
            examNote: 'Follow the 4-step pipeline for code converters.',
            yieldLabel: 'Very High',
          },
          {
            id: 'de-p1-qm',
            title: 'Quine-McCluskey (Tabular Method)',
            unit: 'Unit I',
            detail: 'Complete 1 full tabular minimization problem with minterm grouping and prime implicant chart.',
            examNote: 'Highlight essential prime implicants clearly.',
            yieldLabel: 'Very High',
          },
          {
            id: 'de-p1-logic-fam',
            title: 'Digital Logic Families (TTL vs. CMOS vs. ECL)',
            unit: 'Unit V',
            detail: 'Define Fan-in, Fan-out, Noise Margin, Propagation Delay; memorize comparison table + CMOS NAND/NOR & TTL totem-pole.',
            examNote: '#1 most repeated topic cluster in BOE310.',
            yieldLabel: 'Very High',
          },
          {
            id: 'de-p1-pld',
            title: 'PLA, PAL & ROM Fuse-Map Implementation',
            unit: 'Unit V',
            detail: 'Compare ROM vs. PLA vs. PAL architectures and implement two 3-variable functions on PLA and PAL fuse grids.',
            examNote: 'Mark fixed dots (•) and programmable fuses (×) with legend.',
            yieldLabel: 'Very High',
          },
          {
            id: 'de-p1-interfacing',
            title: 'TTL–CMOS Interfacing & SRAM vs. DRAM',
            unit: 'Unit V',
            detail: 'Review TTL-to-CMOS pull-up resistor interfacing, CMOS-to-TTL current sinking, and SRAM vs. DRAM.',
            examNote: 'Include voltage-level compatibility notes.',
            yieldLabel: 'Very High',
          },
        ],
      },
      {
        key: 'P2',
        label: 'Priority 2 · Core Design',
        timeShare: '30% Time',
        focusArea: 'Unit II (Combinational) & Unit III (Sequential)',
        summary: 'Exact same combinational and counter-design templates repeat every year.',
        topics: [
          {
            id: 'de-p2-bcd-adder',
            title: 'BCD Adder (+6 / 0110 Correction Logic)',
            unit: 'Unit II',
            detail: 'Rehearse 4-bit parallel adder block diagram with K = Cout + S3·S2 + S3·S1 correction circuit.',
            examNote: 'Explain why binary sums > 9 need +6 added.',
            yieldLabel: 'High',
          },
          {
            id: 'de-p2-adders-comp',
            title: 'Full Adder/Subtractor & Magnitude Comparator',
            unit: 'Unit II',
            detail: 'Truth table, NAND-only Full Adder, 2-bit/4-bit Magnitude Comparator, and Serial vs. Parallel Adder.',
            examNote: 'Show A>B, A=B, A<B Boolean outputs cleanly.',
            yieldLabel: 'High',
          },
          {
            id: 'de-p2-mux',
            title: 'MUX Design, Cascading & Function Realization',
            unit: 'Unit II',
            detail: 'Design 4:1 MUX, cascade MUXs (e.g., 64:1 using 4:1 = 21 MUXs), and implement Boolean functions using 8:1 MUX.',
            examNote: 'Show implementation table for MUX inputs.',
            yieldLabel: 'High',
          },
          {
            id: 'de-p2-ff-conv',
            title: 'Flip-Flop Excitation Tables & Conversions',
            unit: 'Unit III',
            detail: 'Memorize SR, JK, D, T excitation tables & characteristic equations; drill JK → D, JK → T, SR → JK.',
            examNote: 'Write the 4-row excitation table in rough space first.',
            yieldLabel: 'High',
          },
          {
            id: 'de-p2-counters',
            title: '4-Bit Synchronous & Mod-N Ripple Counters',
            unit: 'Unit III',
            detail: 'Design 4-bit Synchronous Up/Down Counter, Mod-N Ripple Counter, and compute fmax = 1 / (N × tpd).',
            examNote: 'Show state table + K-maps for flip-flop inputs.',
            yieldLabel: 'High',
          },
          {
            id: 'de-p2-registers',
            title: 'Shift Registers & Ring vs. Johnson Counters',
            unit: 'Unit III',
            detail: 'Draw SISO, SIPO, PISO, PIPO shift registers and compare Ring (N states) vs. Johnson (2N states) waveforms.',
            examNote: 'Include timing/state sequence table.',
            yieldLabel: 'High',
          },
        ],
      },
      {
        key: 'P3',
        label: 'Priority 3 · High ROI',
        timeShare: '20% Time',
        focusArea: 'Unit IV (Sync/Async FSM & Hazards)',
        summary: 'Best tackled via the top 3 recurring Unit IV archetypes.',
        topics: [
          {
            id: 'de-p3-fsm',
            title: 'Clocked FSM State Reduction & Design',
            unit: 'Unit IV',
            detail: 'Practice row elimination / implication table and full flow: State Diagram → State Table → Excitation → K-Map → Circuit.',
            examNote: 'Minimum flip-flops for M states: N = ⌈log2 M⌉.',
            yieldLabel: 'High ROI',
          },
          {
            id: 'de-p3-races',
            title: 'Race Conditions & Race-Free State Assignment',
            unit: 'Unit IV',
            detail: 'Distinguish Critical vs. Non-Critical races and explain why race-free assignment is required in async circuits.',
            examNote: 'Show adjacent single-bit state transitions.',
            yieldLabel: 'High ROI',
          },
          {
            id: 'de-p3-hazards',
            title: 'Hazards (Static-0, Static-1, Dynamic, Essential)',
            unit: 'Unit IV',
            detail: 'Define all four hazard types and eliminate Static-1 / Static-0 hazards using redundant K-map consensus loops.',
            examNote: 'Highlight the bridging consensus loop on the K-map.',
            yieldLabel: 'High ROI',
          },
        ],
      },
      {
        key: 'P4',
        label: 'Priority 4 · Section A',
        timeShare: '15% Time',
        focusArea: '2-Mark Rapid Fire (All 5 Units)',
        summary: 'Quick 2–3 line definitions and 1-step numericals for Section A.',
        topics: [
          {
            id: 'de-p4-sectiona-1',
            title: 'SOP vs. POS, Universal Gates & MUX Cascading',
            unit: 'Units I–II',
            detail: 'Drill SOP vs. POS, Universal Gates, Gray/BCD/Excess-3 conversions, Multiplexed Display basics, and 64:1 using 4:1 MUX math.',
            examNote: '64:1 using 4:1 requires 16 + 4 + 1 = 21 MUXs.',
            yieldLabel: 'Section A',
          },
          {
            id: 'de-p4-sectiona-2',
            title: 'Ripple Delay, Min Flip-Flops & Fastest/Lowest-Power Family',
            unit: 'Units III–V',
            detail: 'Review Ripple Counter max delay, N = ⌈log2 M⌉, SRAM vs. DRAM, lowest power family (CMOS), and fastest family (ECL).',
            examNote: 'Guaranteed 2-mark quick hits.',
            yieldLabel: 'Section A',
          },
        ],
      },
    ],
    lowYield: [
      { unit: 'Unit I', topics: '5-variable K-map edge cases and lengthy Boolean axiom derivations.' },
      { unit: 'Unit II', topics: 'Deep internal multiplexed 7-segment display wiring and obscure priority encoder variations.' },
      { unit: 'Unit III', topics: 'Gate-level master-slave timing edge cases.' },
      { unit: 'Unit IV', topics: 'Exhaustive asynchronous flow-table merger graphs and complex latch synthesis.' },
      { unit: 'Unit V', topics: 'Legacy DTL/DCTL transistor-level biasing derivations.' },
    ],
    pyqMatrix: [
      {
        unit: 'Unit I · Digital Systems & Simplification',
        lectures: 'Core Unit',
        syllabusScope: "Number systems & signed arithmetic, binary codes & conversion, Boolean algebra, De Morgan's, SOP/POS, K-maps (up to 5-var) with don't care, NAND/NOR, Quine-McCluskey.",
        archetypes: [
          "4-Variable K-Map with Don't Care (Σm(...) + d(...)) + simplified gate circuit.",
          "Base Conversions (fractional binary/decimal/octal/hex) & 1's/2's Complement Subtraction.",
          'Universal Gate (NAND/NOR) realization of Boolean functions or XOR gate.',
          'Quine-McCluskey (Tabular Method) minimization & Excess-3 / BCD / Gray converters.',
        ],
        examYield: 'Very High · Highest repeat volume',
      },
      {
        unit: 'Unit V · Memory & Programmable Logic',
        lectures: 'Core Unit',
        syllabusScope: 'DTL, DCTL, TTL, ECL & CMOS, Fan-out, Fan-in, Noise Margin; RAM, ROM, PLA, PAL; Logic family circuits & interfacing; ROM/PLA/PAL implementation.',
        archetypes: [
          'Digital Logic Families: Fan-in, Fan-out, Noise Margin, Propagation Delay & TTL vs. CMOS vs. ECL.',
          'PLA & PAL: internal architecture, ROM vs. PLA vs. PAL comparison, implementing 2 Boolean functions.',
          'TTL-to-CMOS / CMOS-to-TTL Interfacing & SRAM vs. DRAM.',
        ],
        examYield: 'Very High · #1 most repeated cluster',
      },
      {
        unit: 'Unit II · Combinational Logic',
        lectures: 'Core Unit',
        syllabusScope: 'Magnitude comparator, MUX, DEMUX, Decoders, Encoders, Multiplexed display, Half/Full Adders & Subtractors, Serial & Parallel Adders, BCD Adder.',
        archetypes: [
          'BCD Adder design using 4-bit parallel adder (with +6 / 0110 correction logic).',
          'Full Adder / Half Subtractor truth table, circuit, and NAND-only realization.',
          '2-bit / 4-bit Magnitude Comparator & Serial vs. Parallel Adder comparison.',
          'MUX Design: 4:1 MUX, cascading MUXs (64:1 using 4:1), implementing Boolean functions via 8:1 MUX.',
        ],
        examYield: 'High · Guaranteed 1–2 standard designs',
      },
      {
        unit: 'Unit III · Sequential Logic',
        lectures: 'Core Unit',
        syllabusScope: 'Latches & Flip-Flops, Characteristic Equations, Flip-Flop Conversion, Shift Registers, Ripple & Synchronous Counters, Johnson & Ring Counters.',
        archetypes: [
          'Flip-Flop Conversion (JK → D, JK → T, SR → JK) using excitation tables.',
          '4-bit Synchronous Counter & Mod-N Ripple Counter design + propagation delay numericals.',
          'Shift Registers (SISO, SIPO, PISO, PIPO) & Ring vs. Johnson Counter (state count & waveforms).',
        ],
        examYield: 'High · Predictable design procedure',
      },
      {
        unit: 'Unit IV · Sync & Async Sequential Circuits',
        lectures: 'Core Unit',
        syllabusScope: 'Clocked sequential analysis & FSM design, state reduction & assignment; Async analysis, latches, flow table reduction, race-free state assignment, hazards.',
        archetypes: [
          'Race-Free State Assignment (critical vs. non-critical races & why required in async circuits).',
          'Hazards: Static-0, Static-1, Dynamic, Essential Hazards + elimination via redundant K-map loops.',
          'Clocked FSM Analysis / Design (state table, state diagram, state reduction) & min flip-flops.',
        ],
        examYield: 'Medium–High · Best via top 3 repeats',
      },
    ],
    formulas: [
      {
        topic: 'High-Frequency Digital Electronics Formulas',
        unit: 'Units II–V',
        lines: [
          'BCD Adder Correction (Unit II): Add 0110 (+6) whenever K = Cout + S3·S2 + S3·S1 = 1',
          'Ripple Counter Max Clock Frequency (Unit III): fmax = 1 / (N × tpd)',
          'Ring vs. Johnson Counter States (Unit III): N-bit Ring = N states; N-bit Johnson = 2N states',
          'Minimum Flip-Flops for M-State FSM (Unit IV): N = ⌈log2 M⌉',
          'PLD Comparison (Unit V): ROM = Fixed AND / Prog OR; PAL = Prog AND / Fixed OR; PLA = Both Programmable',
        ],
      },
    ],
    referenceTables: [
      {
        title: 'Universal Flip-Flop Excitation Table (Units III & IV)',
        headers: ['Present Qn', 'Next Qn+1', 'SR (S, R)', 'JK (J, K)', 'D', 'T'],
        rows: [
          ['0', '0', '0, X', '0, X', '0', '0'],
          ['0', '1', '1, 0', '1, X', '1', '1'],
          ['1', '0', '0, 1', 'X, 1', '0', '1'],
          ['1', '1', 'X, 0', 'X, 0', '1', '0'],
        ],
        footnote: "Characteristic Equations: SR: Qn+1 = S + R'Qn | JK: Qn+1 = JQn' + K'Qn | D: Qn+1 = D | T: Qn+1 = T ⊕ Qn",
      },
      {
        title: 'Digital Logic Families Comparison (Unit V)',
        headers: ['Parameter', 'TTL (Standard)', 'CMOS', 'ECL'],
        rows: [
          ['Basic Gate', 'NAND', 'NAND / NOR', 'OR / NOR'],
          ['Fan-Out', '10 (Moderate)', '> 50 (Highest)', '25 (High)'],
          ['Noise Margin', '0.4 V (Moderate)', 'High (30–45% of VDD)', '0.2 V (Lowest)'],
          ['Power Dissipation', '~10 mW (Moderate)', '~0.01 mW (Lowest)', '~40–55 mW (Highest)'],
          ['Speed (Prop. Delay)', '~10 ns (Fast)', '~25–50 ns (Moderate)', '~1–2 ns (Fastest)'],
        ],
      },
    ],
    codeTemplates: [],
    examTactics: [
      {
        title: 'Write the Flip-Flop Excitation Table in rough space first',
        body: "Every Unit III conversion, Synchronous Counter, and Unit IV FSM design relies on the exact same 4-row table—keeping it visible prevents sign and don't-care (X) errors.",
      },
      {
        title: 'Always show the K-Map alongside every circuit',
        body: 'In Units I–IV (code converters, comparators, counters, hazards), present the full chain: Truth/Excitation Table → K-Map with circled groups → Minimized Equation → Gate Diagram.',
      },
      {
        title: 'Use fuse-dot grids cleanly in Unit V',
        body: 'When drawing ROM, PLA, or PAL implementations, mark fixed connections with solid dots (•) and programmable fuses with crosses (×), and include a 2-line legend.',
      },
    ],
    courseOutcomes: [
      { code: 'CO1', level: 'Unit I', description: 'Apply number systems, Boolean algebra, K-maps, and Quine-McCluskey minimization to digital logic.' },
      { code: 'CO2', level: 'Unit II', description: 'Design combinational circuits including adders, BCD adders, comparators, multiplexers, and decoders.' },
      { code: 'CO3', level: 'Unit III', description: 'Analyze and design sequential circuits using flip-flops, shift registers, and synchronous/ripple counters.' },
      { code: 'CO4', level: 'Unit IV', description: 'Design synchronous and asynchronous FSMs with state reduction, race-free assignment, and hazard elimination.' },
      { code: 'CO5', level: 'Unit V', description: 'Compare digital logic families (TTL, CMOS, ECL) and implement functions using ROM, PLA, and PAL.' },
    ],
    textbooks: [
      'M. Morris Mano, Digital Design, Pearson Education',
      'R.P. Jain, Modern Digital Electronics, Tata McGraw-Hill',
      'A. Anand Kumar, Fundamentals of Digital Circuits, PHI',
    ],
  },
  {
    id: 'dstl',
    code: 'BCS303',
    shortName: 'Discrete Structures',
    title: 'Discrete Structures & Theory of Logic',
    subtitle: 'High-Yield PYQ Strategy & Formula Reference',
    creditsLine: '3 Credits · 30 Sessional + 70 ESE · 40 Lectures',
    accentHex: '#6B21A8',
    darkAccentHex: '#C084FC',
    pdfPath: '/assets/aistudio/Discrete_Structures__BCS303__80_20_Study_Roadmap_69468133.pdf',
    pdfFileName: 'Discrete_Structures_BCS303_80_20_Study_Roadmap.pdf',
    executiveSummary:
      "Mastering roughly 15 recurring problem types and core proofs across Units II, I, III, and V—paired with Lagrange's Theorem, Cyclic Groups, and Rings/Fields from Unit IV—covers 20–25% of syllabus effort while unlocking 75–80% of the 70-mark ESE.",
    scoringPrincipleTitle: 'Core Scoring Principle: Rule Citations & Mechanical Steps',
    scoringPrincipleBody:
      "In DSTL, evaluators grade Logic and Algebra proofs strictly on step-by-step justifications. Writing the exact rule name on the right margin (e.g., [De Morgan's Law], [Modus Tollens, 2, 3], [Associativity]) and showing clean K-Map groupings or Hasse diagrams turns abstract proofs into guaranteed full-mark answers.",
    stages: [
      {
        key: 'P1',
        label: 'Priority 1 · Guaranteed',
        timeShare: '35% Time',
        focusArea: 'Unit II (Boolean/Functions) & Unit I (Relations/Lattices)',
        summary: 'Highest repeat frequency across past AKTU BCS303/KCS303 papers.',
        topics: [
          {
            id: 'dstl-p1-kmap',
            title: "4-Variable K-Map Simplification (SOP, POS & Don't Care)",
            unit: 'Unit II',
            detail: 'Drill 5 four-variable K-Map problems with minterms Σm, maxterms ΠM, and Don’t Care d conditions.',
            examNote: 'Asked almost every single year.',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p1-boolean',
            title: 'Complete SOP/POS Forms & Boolean Algebra Proofs',
            unit: 'Unit II',
            detail: 'Convert expressions into Complete SOP/POS forms and prove a divisibility poset (D6 or D30) forms a Boolean Algebra.',
            examNote: 'Verify bounded, complemented, and distributive laws.',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p1-functions',
            title: 'Bijective, Composite & Inverse Function Proofs',
            unit: 'Unit II',
            detail: 'Prove g ∘ f is bijective and prove (g ∘ f)^−1 = f^−1 ∘ g^−1 cleanly.',
            examNote: 'Show both injective (one-to-one) and surjective (onto).',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p1-equiv',
            title: 'Equivalence Relations, Classes & Composition',
            unit: 'Unit I',
            detail: 'Master Reflexive/Symmetric/Antisymmetric/Transitive checks, Equivalence Classes/partitions, R ∘ S, and Transitive Closure.',
            examNote: 'Use Boolean matrix multiplication for R ∘ S.',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p1-hasse',
            title: 'Hasse Diagrams for Divisibility POSETs',
            unit: 'Unit I',
            detail: 'Draw Hasse Diagrams for D12, D24, D30, D36 and find LUB, GLB, maximal, and minimal elements.',
            examNote: 'Remove self-loops and transitive edges.',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p1-lattices',
            title: 'Bounded, Complemented, Distributive & Modular Lattices',
            unit: 'Unit I',
            detail: 'Test/prove lattice properties using M3 (diamond) and N5 (pentagon) sublattice shortcuts.',
            examNote: 'Highlighting M3 or N5 saves half a page of brute force.',
            yieldLabel: 'Very High',
          },
        ],
      },
      {
        key: 'P2',
        label: 'Priority 2 · Fast Marks',
        timeShare: '30% Time',
        focusArea: 'Unit III (Logic) & Unit V (Graphs/Counting)',
        summary: 'Mechanical, visual, error-proof full-mark questions.',
        topics: [
          {
            id: 'dstl-p2-prop',
            title: 'Truth Tables & Algebra of Propositions',
            unit: 'Unit III',
            detail: 'Prove tautology, contradiction, or logical equivalence via Truth Table and the 10 Propositional Equivalence Laws.',
            examNote: 'Memorize Implication P → Q ≡ ¬P ∨ Q & De Morgan’s.',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p2-inference',
            title: 'Propositional Rules of Inference Proofs',
            unit: 'Unit III',
            detail: 'Practice 4 argument validity proofs using Modus Ponens, Modus Tollens, and Hypothetical Syllogism.',
            examNote: 'Cite the rule name and line numbers on the right margin.',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p2-predicate',
            title: 'Predicate Logic Quantifiers (UI, UG, EI, EG)',
            unit: 'Unit III',
            detail: 'Symbolize statements using ∀ and ∃ and practice 3 quantifier validity proofs.',
            examNote: 'Instantiate existentials (EI) before universals (UI).',
            yieldLabel: 'Very High',
          },
          {
            id: 'dstl-p2-planar',
            title: "Planar Graphs, Euler's Formula & Non-Planarity",
            unit: 'Unit V',
            detail: 'Verify V − E + R = 2 and prove K5 (via E ≤ 3V − 6) and K3,3 (via E ≤ 2V − 4) are non-planar.',
            examNote: 'State triangle-free condition for K3,3.',
            yieldLabel: 'High ROI',
          },
          {
            id: 'dstl-p2-coloring-euler',
            title: 'Graph Coloring, Euler vs. Hamiltonian & Isomorphism',
            unit: 'Unit V',
            detail: 'Find chromatic number χ(G) with Welch-Powell, compare Euler vs. Hamiltonian criteria, and verify 4 isomorphism invariants.',
            examNote: 'Check vertices → edges → sorted degree sequence → cycles.',
            yieldLabel: 'High ROI',
          },
          {
            id: 'dstl-p2-pigeonhole',
            title: 'Pigeonhole Principle & Counting Techniques',
            unit: 'Unit V',
            detail: 'Solve 4 classic word problems using the Generalized Pigeonhole Principle ⌈N / k⌉.',
            examNote: 'Clearly label objects N and boxes k.',
            yieldLabel: 'High ROI',
          },
        ],
      },
      {
        key: 'P3',
        label: 'Priority 3 · Core Proofs',
        timeShare: '20% Time',
        focusArea: 'Unit IV (Groups, Rings & Fields)',
        summary: 'Fixed pool of 4–5 core abstract algebra theorems.',
        topics: [
          {
            id: 'dstl-p3-abelian',
            title: 'Group & Abelian Group Axiom Verification',
            unit: 'Unit IV',
            detail: 'Verify Closure, Associativity, Identity, Inverse, and Commutativity on custom operations (e.g., a * b = a + b − ab) and Zn tables.',
            examNote: 'Check all 5 axioms systematically.',
            yieldLabel: 'High',
          },
          {
            id: 'dstl-p3-cyclic-lagrange',
            title: "Cyclic Groups, Cosets & Lagrange's Theorem",
            unit: 'Unit IV',
            detail: "Memorize verbatim proofs: Every cyclic group is Abelian and Lagrange's Theorem (|H| divides |G|); compute Left/Right Cosets & generators.",
            examNote: 'Highest-frequency Unit IV theorem.',
            yieldLabel: 'High',
          },
          {
            id: 'dstl-p3-subgroups-rings',
            title: 'Subgroup/Normal Subgroup Tests, Rings & Fields',
            unit: 'Unit IV',
            detail: 'Memorize a·b^−1 ∈ H and gHg^−1 = H criteria plus crisp definitions & examples of Homomorphism, Rings, Integral Domains, and Fields.',
            examNote: 'Always provide a standard example (e.g., (Z, +, ·) or (R, +, ·)).',
            yieldLabel: 'High',
          },
        ],
      },
      {
        key: 'P4',
        label: 'Priority 4 · Section A',
        timeShare: '15% Time',
        focusArea: '2-Mark Rapid Fire (All 5 Units)',
        summary: 'Short cardinality formulas and logic/graph/algebra distinctions.',
        topics: [
          {
            id: 'dstl-p4-defs-1',
            title: 'Power Set, Total Relations, Duality & Tautology',
            unit: 'Units I–III',
            detail: 'Power set 2^n, total relations 2^(|A|·|B|), Duality Principle, and Tautology vs. Satisfiability vs. Contradiction.',
            examNote: 'Memorize reflexive 2^(n(n−1)) and symmetric 2^(n(n+1)/2).',
            yieldLabel: 'Section A',
          },
          {
            id: 'dstl-p4-defs-2',
            title: 'Semigroup/Monoid/Group, Handshaking Lemma & Km,n',
            unit: 'Units IV–V',
            detail: 'Hierarchy from Semigroup → Monoid → Group, Handshaking Lemma (Σ deg(v) = 2E), Bipartite Km,n, and P(n,r) / C(n,r).',
            examNote: 'Quick 2-mark formulas.',
            yieldLabel: 'Section A',
          },
        ],
      },
    ],
    lowYield: [
      { unit: 'Unit I', topics: 'Recursive definitions of relations and abstract order-of-relations theory.' },
      { unit: 'Unit II', topics: 'Growth of functions (overlaps with Data Structures) and lengthy Boolean axiom derivations.' },
      { unit: 'Unit III', topics: 'Deep Well-Formed Formula (WFF) syntax trees and obscure normal-form edge cases.' },
      { unit: 'Unit IV', topics: 'Heavy Permutation/Symmetric group cycle algebra and lengthy Group Homomorphism proofs.' },
      { unit: 'Unit V', topics: 'Multigraph catalogs, Homeomorphism edge-subdivision proofs, and obscure counting variants.' },
    ],
    pyqMatrix: [
      {
        unit: 'Unit II · Functions & Boolean Algebra',
        lectures: '08 Lectures',
        syllabusScope: 'Function classification, operations, growth of functions; Boolean axioms/theorems, algebraic manipulation, simplification, Karnaugh maps.',
        archetypes: [
          "4-Variable K-Map Simplification (SOP & POS, including Don't Care conditions).",
          'Convert Boolean expressions into Complete SOP / POS forms & prove Boolean identities.',
          'Prove a divisibility poset (e.g., D6 or D30) forms a Boolean Algebra.',
          'Functions: prove g ∘ f is bijective and (g ∘ f)^−1 = f^−1 ∘ g^−1.',
        ],
        examYield: 'Very High · Guaranteed 1–2 long Qs',
      },
      {
        unit: 'Unit I · Sets, Relations & Lattices',
        lectures: '08 Lectures',
        syllabusScope: 'Set combinations; relation ops, properties, composition, equality, recursive/order; Hasse diagrams, POSET, Bounded, Complemented, Distributive, Modular & Complete lattices.',
        archetypes: [
          'Verify Equivalence Relation and find Equivalence Classes / partitions.',
          'Draw Hasse Diagram for divisibility POSETs (D12, D24, D30, D36) & find LUB, GLB, maximal/minimal.',
          'Lattices: test/prove Bounded, Complemented, Distributive, and Modular properties.',
          'Composition of Relations (R ∘ S, Boolean matrix product) & Transitive Closure.',
        ],
        examYield: 'Very High · Most frequent in B & C',
      },
      {
        unit: 'Unit III · Theory of Logics',
        lectures: '08 Lectures',
        syllabusScope: 'Propositions, truth tables, tautology, satisfiability, contradiction, algebra of propositions, inference; First-order predicate, WFF, quantifiers, predicate inference.',
        archetypes: [
          'Prove tautology / logical equivalence via Truth Table or Algebra of Propositions.',
          'Rules of Inference validity proofs (Modus Ponens, Modus Tollens, Hypothetical Syllogism).',
          'Predicate Logic: symbolize statements using ∀, ∃ and prove validity via UI, UG, EI, EG.',
        ],
        examYield: 'Very High · Easy mechanical marks',
      },
      {
        unit: 'Unit IV · Algebraic Structures',
        lectures: '08 Lectures',
        syllabusScope: "Groups, subgroups & order, cyclic groups, cosets, Lagrange's theorem, normal subgroups, permutation & symmetric groups, group homomorphisms, Rings & Fields.",
        archetypes: [
          'Prove a set with operation * (e.g., a * b = a + b − ab or Zn under +n) is an Abelian Group.',
          'Prove every cyclic group is Abelian; find generators & order of elements.',
          "State & prove Lagrange's Theorem + compute Left/Right Cosets.",
          'Subgroup & Normal Subgroup tests + definitions/examples of Rings, Integral Domains & Fields.',
        ],
        examYield: 'High · Fixed pool of 4–5 theorems',
      },
      {
        unit: 'Unit V · Graphs & Combinatorics',
        lectures: '08 Lectures',
        syllabusScope: 'Graph terminology, representation, multigraphs, bipartite, planar, isomorphism & homeomorphism, Euler & Hamiltonian paths, graph coloring; Counting & Pigeonhole Principle.',
        archetypes: [
          "Planar Graphs: verify Euler's Formula (V − E + R = 2) & prove K5 or K3,3 is non-planar.",
          'Graph Coloring: find chromatic number χ(G) & explain Welch-Powell / map coloring.',
          'Euler vs. Hamiltonian paths/circuits (conditions + examples) & Graph Isomorphism check.',
          'Pigeonhole Principle word problems & basic counting techniques.',
        ],
        examYield: 'High ROI · Visual, concise, high scoring',
      },
    ],
    formulas: [
      {
        topic: 'Lattice Shortcuts',
        unit: 'Unit I',
        lines: [
          'Modular iff no sublattice isomorphic to the pentagon N5.',
          'Distributive iff no sublattice isomorphic to M3 (diamond) or N5 (pentagon).',
        ],
      },
      {
        topic: 'Propositional Logic & Core Inference',
        unit: 'Unit III',
        lines: [
          "Implication: P → Q ≡ ¬P ∨ Q   |   De Morgan's: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q",
          'Modus Ponens: (P, P → Q ⊢ Q)   |   Modus Tollens: (¬Q, P → Q ⊢ ¬P)   |   Hypothetical Syllogism: (P → Q, Q → R ⊢ P → R)',
        ],
      },
      {
        topic: 'Group Theory',
        unit: 'Unit IV',
        lines: [
          "Lagrange's Theorem: The order of every subgroup H of a finite group G divides |G|.",
          'Normal Subgroup Test: H is normal in G iff g · h · g^−1 ∈ H for all g ∈ G, h ∈ H.',
        ],
      },
      {
        topic: 'Planar & Euler Graphs',
        unit: 'Unit V',
        lines: [
          "Euler's Formula (Connected Planar): V − E + R = 2",
          'Simple planar (V ≥ 3): E ≤ 3V − 6   (and E ≤ 2V − 4 if triangle-free)',
          'Euler Circuit: Connected graph where every vertex has even degree.',
        ],
      },
      {
        topic: 'Counting & Relations',
        unit: 'Units I & V',
        lines: [
          'On set A (|A| = n): Total relations = 2^(n²)  |  Reflexive = 2^(n(n−1))  |  Symmetric = 2^(n(n+1)/2)',
          'Generalized Pigeonhole Principle: N objects into k boxes ⇒ at least one box has ⌈N / k⌉ objects.',
        ],
      },
    ],
    referenceTables: [],
    codeTemplates: [],
    examTactics: [
      {
        title: 'Cite every rule on the right margin in Logic and Algebra proofs',
        body: "When proving validity in Unit III or group/Boolean identities in Units II & IV, write the rule name beside every step (e.g., [De Morgan's Law], [Modus Tollens, 2, 3], [Associativity]).",
      },
      {
        title: 'Use M3 and N5 as instant Lattice shortcuts',
        body: 'To prove a lattice is not distributive or not modular from its Hasse diagram, highlight a sublattice isomorphic to M3 or N5—it saves half a page of brute-force verification.',
      },
      {
        title: 'Verify K-Maps and Graph Isomorphism systematically',
        body: 'On K-Maps, circle largest power-of-2 groups (octets → quads → pairs) first. On Graph Isomorphism, check the 4 invariants in order: vertex count → edge count → sorted degree sequence → cycle lengths.',
      },
    ],
    courseOutcomes: [
      { code: 'CO1', level: 'K3, K4', description: 'Acquire knowledge of sets and relations for solving problems of POSET and lattices.' },
      { code: 'CO2', level: 'K1, K2', description: 'Apply fundamental concepts of functions and Boolean algebra for solving problems of logical abilities.' },
      { code: 'CO3', level: 'K3', description: 'Employ the rules of propositions and predicate logic to solve complex and logical problems.' },
      { code: 'CO4', level: 'K1, K4', description: 'Explore the concepts of group theory and their applications for solving advanced technological problems.' },
      { code: 'CO5', level: 'K2, K6', description: 'Illustrate the principles and concepts of graph theory for solving problems related to computer science.' },
    ],
    textbooks: [
      'Kenneth H. Rosen, Discrete Mathematics and Its Applications, 6/e, McGraw-Hill',
      'B. Kolman, R.C. Busby & S.C. Ross, Discrete Mathematical Structures, 5/e, Prentice Hall',
      'Seymour Lipschutz, Discrete Mathematics, McGraw-Hill',
      'J.P. Tremblay & R. Manohar, Discrete Mathematical Structures with Applications to Computer Science, McGraw-Hill',
      'Narsingh Deo, Graph Theory with Applications to Engineering and Computer Science, PHI',
    ],
  },
  {
    id: 'python',
    code: 'BCC302',
    shortName: 'Python',
    title: 'Python Programming',
    subtitle: 'High-Yield Exam Strategy & Boilerplate Code Reference',
    creditsLine: 'BCC302 / BCC402 · Common Course · 20 Lectures',
    accentHex: '#1E3A5F',
    darkAccentHex: '#60A5FA',
    pdfPath: '/assets/aistudio/Python_Programming_80_20_Roadmap_4c8f7745.pdf',
    pdfFileName: 'Python_Programming_80_20_Roadmap.pdf',
    executiveSummary:
      'Mastering Units III, IV, and II alongside four standardized boilerplate scripts from Unit V covers roughly 25% of the 20-lecture syllabus effort while unlocking 75–80% of total semester exam marks.',
    scoringPrincipleTitle: 'Syllabus vs. Course Outcome (CO) Mismatch Alert',
    scoringPrincipleBody:
      'The official Course Outcomes list sets (CO3), regular expressions (CO4), and OOP—encapsulation, inheritance, polymorphism (CO5)—even though the detailed 5-unit syllabus omits all three. Exam setters draw almost all long-answer questions from Units I–V; memorize concise 3-line definitions for OOP/Regex only as a 2-mark safety net.',
    stages: [
      {
        key: 'P1',
        label: 'Priority 1 · Core Coding',
        timeShare: '35% Time',
        focusArea: 'Unit III (Complex Data Types & Functions)',
        summary: 'Multiple Section A + B/C questions anchor directly on slicing, data structures, and functions.',
        topics: [
          {
            id: 'py-p1-slicing',
            title: 'String & List Slicing ([start:stop:step])',
            unit: 'Unit III',
            detail: 'Master positive/negative indexing, step values, and output tracing such as s[::-1].',
            examNote: 'Frequently tested in Section A output traps.',
            yieldLabel: 'Very High',
          },
          {
            id: 'py-p1-methods',
            title: 'Built-in String, List & Dictionary Methods',
            unit: 'Unit III',
            detail: 'Memorize 6–8 methods each: String (split, join, strip, replace, find), List (append, extend, insert, pop, sort), Dict (keys, values, items, get, update).',
            examNote: 'Always write syntax + small working example.',
            yieldLabel: 'Very High',
          },
          {
            id: 'py-p1-mutability',
            title: 'List vs. Tuple vs. Dictionary Comparison',
            unit: 'Unit III',
            detail: 'Prepare structured comparison covering mutability, syntax, ordering, indexing, and use cases.',
            examNote: 'Explicitly state Lists & Dicts are mutable; Strings & Tuples are immutable.',
            yieldLabel: 'Very High',
          },
          {
            id: 'py-p1-programs',
            title: 'String & Function Programs (Recursion + Dict)',
            unit: 'Unit III',
            detail: 'Write & dry-run palindrome check, word-frequency counter with dictionary, vowel/char count, anagrams, and recursive Fibonacci/GCD/factorial.',
            examNote: 'Include a Sample Input & Output box below every program.',
            yieldLabel: 'Very High',
          },
        ],
      },
      {
        key: 'P2',
        label: 'Priority 2 · Guaranteed Long Q',
        timeShare: '25% Time',
        focusArea: 'Unit IV (File Operations)',
        summary: 'Nearly guaranteed 1 full long question on file reading/writing methods and pointer seek.',
        topics: [
          {
            id: 'py-p2-modes',
            title: 'File Open Modes & Context Manager (with open)',
            unit: 'Unit IV',
            detail: 'Memorize r, w, a, r+, rb modes and clean with open("data.txt", "r") as f: syntax.',
            examNote: 'Mention automatic closing advantage of with statement.',
            yieldLabel: 'Very High',
          },
          {
            id: 'py-p2-readwrite',
            title: 'read() vs. readline() vs. readlines() & write/writelines',
            unit: 'Unit IV',
            detail: 'Know exact return types: read() → string, readline() → single line string, readlines() → list of strings.',
            examNote: 'Exact comparison table + 4-line snippet.',
            yieldLabel: 'Very High',
          },
          {
            id: 'py-p2-seek',
            title: 'File Pointer Control: seek(offset, whence) & tell()',
            unit: 'Unit IV',
            detail: 'Understand whence values: 0 = start, 1 = current position, 2 = end of file; append then seek(0) to read back.',
            examNote: 'Very common "explain with syntax and example" question.',
            yieldLabel: 'Very High',
          },
          {
            id: 'py-p2-fileprogs',
            title: '4 Staple File Programs',
            unit: 'Unit IV',
            detail: 'Count lines/words/characters in a file, copy file contents, find longest word, filter lines by starting letter / merge two files.',
            examNote: 'Memorize the unified counter + seek(0) template.',
            yieldLabel: 'Very High',
          },
        ],
      },
      {
        key: 'P3',
        label: 'Priority 3 · Flow & Packages',
        timeShare: '25% Time',
        focusArea: 'Unit II (Flow Control) & Unit V (Packages/GUI)',
        summary: 'Classic control-flow logic plus four predictable 8–12 line boilerplate library scripts.',
        topics: [
          {
            id: 'py-p3-control',
            title: 'break vs. continue vs. pass & Loop-else Clause',
            unit: 'Unit II',
            detail: 'Explain differences with short examples; remember loop-else executes only when loop finishes without break.',
            examNote: 'Classic AKTU output trap.',
            yieldLabel: 'High',
          },
          {
            id: 'py-p3-logic',
            title: 'Classic Loop Logic Programs',
            unit: 'Unit II',
            detail: 'Drill prime numbers in range, Armstrong number, Fibonacci series, reverse digits, dict .items() iteration, and star/number pyramid patterns.',
            examNote: 'Keep 4-space handwritten indentation unmistakable.',
            yieldLabel: 'High',
          },
          {
            id: 'py-p3-datastack',
            title: 'NumPy, Pandas & Matplotlib Boilerplate Scripts',
            unit: 'Unit V',
            detail: 'Memorize one unified student-marks script covering NumPy array/mean/max, Pandas DataFrame/head()/filtering, and Matplotlib bar/line/pie chart.',
            examNote: 'Reusing one dataset across all 3 cuts memory load.',
            yieldLabel: 'High ROI',
          },
          {
            id: 'py-p3-tkinter',
            title: 'Tkinter GUI Window Template',
            unit: 'Unit V',
            detail: 'Memorize root = tk.Tk(), Label, Entry, Button, pack()/grid() geometry managers, and root.mainloop().',
            examNote: 'Short 8–10 line template earns full marks.',
            yieldLabel: 'High ROI',
          },
        ],
      },
      {
        key: 'P4',
        label: 'Priority 4 · Safety Net',
        timeShare: '15% Time',
        focusArea: 'Unit I (Fundamentals) & CO Extras',
        summary: 'Expression evaluation rules, operators, and concise 2-mark safety definitions.',
        topics: [
          {
            id: 'py-p4-operators',
            title: 'Operator Precedence, //, ** & is vs. ==',
            unit: 'Unit I',
            detail: 'Precedence: () → ** → * / // % → + - → relational → not → and → or; review floor division, bitwise, identity (is vs ==), and indentation.',
            examNote: 'Show step-by-step evaluation for precedence questions.',
            yieldLabel: 'Section A',
          },
          {
            id: 'py-p4-co-safety',
            title: 'Python IDEs & CO Extras (Sets, Regex, OOP)',
            unit: 'Unit V & COs',
            detail: 'Skim 2-line definitions for IDEs (IDLE, PyCharm, VS Code, Jupyter), Sets, re.match/re.search, and Encapsulation, Inheritance, Polymorphism.',
            examNote: '2-mark Section A safety net only.',
            yieldLabel: 'Section A',
          },
        ],
      },
    ],
    lowYield: [
      { unit: 'Unit I', topics: 'Basic variable declarations, numeric types (int, float), indentation theory, and basic operator definitions.' },
      { unit: 'Unit V', topics: 'Descriptive theory on Python IDEs and advanced Tkinter event handling or layout edge cases.' },
      { unit: 'CO Drift Topics', topics: 'Deep dives into Sets, Regular Expressions, and Object-Oriented Programming (memorize 3-line definitions only).' },
    ],
    pyqMatrix: [
      {
        unit: 'Unit III · Complex Data Types & Functions',
        lectures: '04 Lectures',
        syllabusScope: 'Strings, Lists & slicing, Tuples, Dictionaries, built-in methods, Python Functions.',
        archetypes: [
          'Comparison of List vs. Tuple vs. Dictionary (mutability, syntax, use cases).',
          'Slicing output tracing (s[::-1], negative indexing, step values).',
          'String programs: palindrome check, vowel/word frequency, character count, anagrams.',
          'Functions: recursion (factorial, Fibonacci, GCD), default/keyword arguments.',
        ],
        examYield: 'Very High · Multiple Section A + B/C Qs',
      },
      {
        unit: 'Unit IV · File Operations',
        lectures: '04 Lectures',
        syllabusScope: 'Reading/writing files, read(), readline(), readlines(), write(), writelines(), seek().',
        archetypes: [
          'Exact comparison of read() vs. readline() vs. readlines() and write() vs. writelines().',
          'File pointer manipulation using seek(offset, whence) and tell().',
          'Programs: copy file contents, count lines/words/characters, filter lines, merge two files.',
        ],
        examYield: 'Very High · Nearly guaranteed long Q',
      },
      {
        unit: 'Unit II · Flow Control',
        lectures: '05 Lectures',
        syllabusScope: 'if-elif-else, for loops (range, string, list, dict), while loops, pass, continue, break, else.',
        archetypes: [
          'Difference between break, continue, and pass with code examples.',
          'Loop else clause behavior (executes only if loop finishes without break).',
          'Classic logic programs: prime check, Armstrong number, Fibonacci series, pyramid patterns.',
        ],
        examYield: 'High · Core coding + output traps',
      },
      {
        unit: 'Unit V · Packages & GUI',
        lectures: '04 Lectures',
        syllabusScope: 'matplotlib, numpy, pandas built-in functions; Tkinter GUI & Tk Widgets; Python IDEs.',
        archetypes: [
          'Short programs: plot bar/line/pie chart in Matplotlib; create/slice NumPy arrays; filter Pandas DataFrame.',
          'Tkinter: GUI workflow and small window using Label, Button, Entry, and pack()/grid().',
        ],
        examYield: 'High ROI · Predictable templates',
      },
      {
        unit: 'Unit I · Fundamentals',
        lectures: '03 Lectures',
        syllabusScope: 'Variables, basic operators, Python blocks, numeric data types (int, float).',
        archetypes: [
          'Operator precedence & associativity (step-by-step expression evaluation).',
          'Floor division (//), exponent (**), bitwise, and identity (is vs. ==) operators.',
          'Significance of indentation (Python blocks) and dynamic typing.',
        ],
        examYield: 'Medium · Mostly Section A + 1 easy Q',
      },
    ],
    formulas: [
      {
        topic: 'Python Operator Precedence Order',
        unit: 'Unit I',
        lines: [
          '()  →  **  →  * / // %  →  + -  →  relational (<, <=, >, >=, ==, !=)  →  not  →  and  →  or',
          'Mutability rule: Lists & Dictionaries = Mutable  |  Strings & Tuples = Immutable',
        ],
      },
      {
        topic: 'File Pointer whence Constants',
        unit: 'Unit IV',
        lines: [
          'f.seek(offset, whence):  0 = start of file  |  1 = current position  |  2 = end of file',
          'read() → str   |   readline() → single line str   |   readlines() → list of str',
        ],
      },
    ],
    referenceTables: [],
    codeTemplates: [
      {
        title: 'Word Frequency Counter (Dictionary + String Methods)',
        unit: 'Unit III',
        language: 'python',
        code: `def word_frequency(text):
    words = text.lower().split()
    freq = {}
    for w in words:
        freq[w] = freq.get(w, 0) + 1
    return freq

sample = "Python is easy and Python is powerful"
print(word_frequency(sample))
# Output: {'python': 2, 'is': 2, 'easy': 1, 'and': 1, 'powerful': 1}`,
      },
      {
        title: 'File Line, Word & Character Counter + seek()',
        unit: 'Unit IV',
        language: 'python',
        code: `with open("data.txt", "r") as f:
    lines = f.readlines()
    line_count = len(lines)
    word_count = sum(len(line.split()) for line in lines)
    char_count = sum(len(line) for line in lines)
    f.seek(0)                   # Reset file pointer to beginning
    first_line = f.readline()   # Read only the first line

print("Lines:", line_count, "Words:", word_count, "Chars:", char_count)`,
      },
      {
        title: 'Standardized NumPy, Pandas & Matplotlib Template',
        unit: 'Unit V',
        language: 'python',
        code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# 1. NumPy: Array operations
marks = np.array([78, 85, 92, 66, 88])
print("Mean:", np.mean(marks), "Max:", np.max(marks))

# 2. Pandas: DataFrame creation & filtering
df = pd.DataFrame({"Student": ["A", "B", "C", "D", "E"], "Marks": marks})
print(df[df["Marks"] >= 80])

# 3. Matplotlib: Bar chart
plt.bar(df["Student"], df["Marks"])
plt.title("Student Marks")
plt.xlabel("Student")
plt.ylabel("Marks")
plt.show()`,
      },
      {
        title: 'Minimal Tkinter GUI Window Template',
        unit: 'Unit V',
        language: 'python',
        code: `import tkinter as tk

root = tk.Tk()
root.title("Student Portal")
root.geometry("300x150")

tk.Label(root, text="Enter Name:").pack(pady=5)
entry = tk.Entry(root)
entry.pack(pady=5)
tk.Button(root, text="Submit", command=lambda: print(entry.get())).pack(pady=5)

root.mainloop()`,
      },
    ],
    examTactics: [
      {
        title: 'Always include a Sample Input & Output box',
        body: 'After writing any Python program in Sections B or C, draw a small box underneath showing a 2-line sample input and expected output so evaluators award full marks faster.',
      },
      {
        title: 'Make indentation unmistakable',
        body: 'In handwritten Python code, sloppy indentation inside if, for, while, and def blocks costs 2–3 marks. Leave a clear 4-space visual margin for every nested block.',
      },
      {
        title: 'Structure theory answers in three parts',
        body: 'For any "Explain X" question (seek(), Tkinter widgets, loop-else), write: (1) a 2-line definition, (2) exact syntax, and (3) a 4–6 line working example with output.',
      },
      {
        title: 'Distinguish mutability clearly',
        body: 'Whenever comparing data structures, explicitly state that Lists and Dictionaries are mutable, whereas Strings and Tuples are immutable.',
      },
    ],
    courseOutcomes: [
      { code: 'CO1', level: 'K1, K2', description: 'Interpret fundamental Python syntax and semantics and be fluent in control flow statements.' },
      { code: 'CO2', level: 'K1, K2', description: 'Express proficiency in the handling of strings and functions.' },
      { code: 'CO3', level: 'K3', description: 'Create and manipulate Python programs utilizing lists, dictionaries, tuples, and sets.' },
      { code: 'CO4', level: 'K1, K2', description: 'Identify commonly used operations involving file systems and regular expressions.' },
      { code: 'CO5', level: 'K2, K3', description: 'Articulate Object-Oriented Programming concepts such as encapsulation, inheritance, and polymorphism.' },
    ],
    textbooks: [
      'Wesley J. Chun, Core Python Applications Programming, 3rd Ed., Pearson',
      'Lambert, Fundamentals of Python: First Programs, Cengage',
      'Charles Dierbach, Introduction to Computer Science using Python, Wiley',
      'Downey et al., How to Think Like a Computer Scientist: Learning with Python, Wiley',
      'Mark Lutz, Learning Python, 5th Ed., O’Reilly',
    ],
  },
];
