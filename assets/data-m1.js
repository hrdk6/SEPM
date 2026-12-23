/* BCS501 SEPM Study Guide — Module 1 Data (Syllabus 2026-27: Sections 1.1, 1.2, 1.3, 2.1, 2.2) */
window.SEPM = window.SEPM || {};
window.SEPM.modules = window.SEPM.modules || [];

window.SEPM.modules.push({
  number: 1,
  title: 'Introduction & Software Processes',
  hours: '6 Hours',
  textbook: 'Sommerville 10th Ed: 1.1, 1.2, 1.3, 2.1, 2.2',
  co: 'CO1: Apply software engineering principles, process models, and ethical practices to plan a software development project.',
  syllabusText: 'Introduction: Professional software development, Software engineering ethics, case studies. Software processes: Software Process Models, Process activities.',
  topics: [
    {
      id: 'm1-professional-dev',
      section: '1.1',
      title: 'Professional Software Development, Product Types & Good Software Attributes',
      marks: '5–8 marks',
      pyqs: ['SEE Feb 2025 Q1a (6M)', 'SEE Feb 2025 Q2b (8M)', 'IA-I Nov 2024 Q1a (5M)', 'IA-I Nov 2024 Q1b (5M)'],
      definition: 'Software engineering is an engineering discipline that is concerned with all aspects of software production, from the early stages of system specification through to maintaining the system after it has gone into use.',
      diagrams: [],
      blocks: [
        {
          heading: '1. Software Crisis & Need for Software Engineering',
          points: [
            ['Software Crisis', 'The difficulty of developing large and complex software successfully within required time, cost, and quality. It includes project delays, high cost, poor quality, frequent bugs, unreliable software, hard maintenance, and failure to meet customer requirements.'],
            ['Two Root Causes', '(a) Increasing Demands — users demand larger, faster, and more complex software beyond old techniques; (b) Low Expectations — treating software development as mere coding while ignoring planning, design, testing, and maintenance.'],
            ['Two Key Phrases in SE Definition', '(a) Engineering Discipline — applies theories, methods, and tools systematically under time, cost, and resource constraints; (b) All Aspects of Software Production — covers technical development (requirements, design, coding, testing, maintenance) plus project management, tools, and methods.']
          ]
        },
        {
          heading: '2. Professional Software Development Process',
          points: [
            ['Intended for Other Users', 'Unlike personal scripts (spreadsheets, hobby programs), professional software is built for business, banking, healthcare, or embedded use and includes associated documentation, configuration data, and support.'],
            ['Team Development', 'Large systems are too complex for one programmer and require coordinated teams of developers, designers, testers, database/security specialists, and project managers.'],
            ['Continuous Maintenance & Long Lifecycle', 'After release, software requires bug fixes, security updates, and new features; evolution costs for custom software often exceed initial development costs (~60% development, ~40% testing initially).'],
            ['Four Fundamental Process Activities', '(1) Software Specification — define what the system must do and its constraints; (2) Software Development — design and program the software; (3) Software Validation — verify it meets customer needs; (4) Software Evolution — modify it to meet changing needs.']
          ]
        },
        {
          heading: '3. Types of Software Products',
          table: {
            headers: ['Aspect', 'Generic Software Products', 'Customized (Bespoke) Software Products'],
            rows: [
              ['Definition', 'Stand-alone systems produced by a development organization and sold on the open market to any customer.', 'Software commissioned and developed specifically for one particular customer according to their exact needs.'],
              ['Who Controls Specification?', 'The software developer decides what features to build and when to change them.', 'The customer specifies requirements and controls all changes.'],
              ['Examples', 'Microsoft Word, database systems (MySQL), accounting packages, CAD tools, library software.', 'Air traffic control systems, control software for a specific electronic device, bespoke hospital/banking ERP.']
            ]
          }
        },
        {
          heading: '4. Essential Attributes (Characteristics) of Good Software',
          table: {
            headers: ['Attribute', 'Description', 'Exam Example'],
            rows: [
              ['Maintainability', 'Software must be written so it can evolve easily to meet changing customer and business needs.', 'Adding UPI payment support to an e-commerce app without rewriting the checkout module.'],
              ['Dependability and Security', 'Includes reliability, security, and safety. It must not cause physical or economic damage on failure, and malicious users must not access or damage it.', 'An online banking app encrypting transactions and preventing unauthorized account access.'],
              ['Efficiency', 'Software must not make wasteful use of system resources (CPU cycles, memory, bandwidth). Includes responsiveness and fast processing time.', 'A search engine or flight-booking portal returning query results within 1–2 seconds.'],
              ['Acceptability', 'Software must be acceptable to the intended users — understandable, usable, and compatible with other systems they already use.', 'A hospital system with clear screens for nurses that integrates with existing lab databases.']
            ]
          }
        },
        {
          heading: '5. Computer Science vs Software Engineering vs System Engineering',
          table: {
            headers: ['Key Point', 'Computer Science', 'Software Engineering', 'System Engineering'],
            rows: [
              ['Main Focus', 'Theories and fundamentals of computing', 'Practical development & delivery of useful software', 'All aspects of complete computer-based systems'],
              ['Concerned With', 'Algorithms, computation, data structures, AI', 'Requirements, design, coding, testing, maintenance', 'Hardware + Software + Processes + Deployment'],
              ['Example', 'Developing a new sorting or ML algorithm', 'Developing a banking mobile application', 'Building an ATM system (hardware, software, network, deployment)']
            ]
          }
        },
        {
          heading: '6. Key Challenges (Issues) Facing Software Engineering',
          points: [
            ['1. Heterogeneity', 'Software must operate across diverse devices, OS platforms, mobile/cloud environments, and integrate with legacy systems written in older languages.'],
            ['2. Business and Social Change', 'Businesses and society evolve rapidly; organizations must build new software and modify existing systems quickly, requiring shorter delivery times.'],
            ['3. Security and Trust', 'Because society depends on software for banking, healthcare, and communication, systems must be trustworthy and defend against cyberattacks, data theft, and unauthorized access.']
          ]
        },
        {
          heading: '7. Types of Software Applications (8 Categories) & SE Fundamentals',
          points: [
            ['8 Application Types', '(1) Stand-alone applications (MS Word, CAD); (2) Interactive transaction-based applications (e-commerce, banking, Gmail); (3) Embedded control systems (mobile OS, car ABS, microwave); (4) Batch processing systems (payroll, phone billing); (5) Entertainment systems (video games); (6) Modeling & simulation systems (weather/flight simulation); (7) Data collection systems (remote sensors); (8) Systems of systems (smart city, air traffic management).'],
            ['4 SE Fundamentals Universal to All Systems', '(1) Managed development process; (2) Dependability and performance; (3) Requirements management; (4) Effective reuse of existing resources.'],
            ['Software Engineering and the Web (3 Key Changes)', 'Evolution from local installs → Web-based apps → Web Services → Software as a Service (SaaS, e.g., Google Drive, Microsoft 365). Three major SE changes: (1) Software reuse via APIs/services; (2) Incremental development due to evolving web needs; (3) Browser-based user interfaces constrained by browser capabilities (enhanced via AJAX).']
          ]
        }
      ],
      examTip: 'For Q1a/Q2b (6–8M): Always start with Sommerville\'s exact definition, draw a crisp 2-column table for Generic vs Customized OR the 4 Attributes table WITH one concrete example per row, and list all 3 Key Challenges (Heterogeneity, Business & Social Change, Security & Trust).'
    },
    {
      id: 'm1-ethics',
      section: '1.2',
      title: 'Software Engineering Ethics & ACM/IEEE Code of Ethics',
      marks: '6 marks',
      pyqs: ['SEE Feb 2025 Q1b (6M)'],
      definition: 'Software engineering ethics refers to the moral and professional responsibilities software engineers hold beyond simply applying technical skills — behaving honestly, respecting laws, employers, clients, and safeguarding the public interest.',
      diagrams: [],
      blocks: [
        {
          heading: '1. Four Core Areas of Professional Responsibility',
          points: [
            ['1. Confidentiality', 'Engineers must respect the confidentiality of their employers or clients, even when no formal confidentiality agreement is signed. Example: Never leak proprietary source code or customer databases to outsiders.'],
            ['2. Competence', 'Engineers must not misrepresent their level of competence and must not knowingly accept work beyond their skills. Example: Do not claim cybersecurity expertise without proper knowledge.'],
            ['3. Intellectual Property Rights (IPR)', 'Engineers must obey local laws governing copyrights, patents, and software licenses, and protect the IP of employers and clients. Example: Do not copy another company\'s code and claim ownership.'],
            ['4. Computer Misuse', 'Engineers must not use technical skills to misuse other people\'s computers — ranging from trivial misuse (playing games on company servers) to serious crimes (unauthorized access, spreading viruses/malware).']
          ]
        },
        {
          heading: '2. ACM / IEEE-CS Software Engineering Code of Ethics (8 Principles)',
          intro: 'Published jointly by ACM (Association for Computing Machinery) and IEEE-CS (also echoed by BCS). Software engineers commit to making software engineering a beneficial and respected profession by adhering to eight principles:',
          table: {
            headers: ['#', 'Principle', 'Core Obligation'],
            rows: [
              ['1', 'PUBLIC', 'Act consistently with the public interest (health, safety, and welfare come first).'],
              ['2', 'CLIENT AND EMPLOYER', 'Act in the best interests of client and employer, consistent with the public interest.'],
              ['3', 'PRODUCT', 'Ensure products and related modifications meet the highest professional standards possible.'],
              ['4', 'JUDGMENT', 'Maintain integrity and independence in professional judgment.'],
              ['5', 'MANAGEMENT', 'Software engineering managers and leaders shall subscribe to and promote an ethical approach to management of development and maintenance.'],
              ['6', 'PROFESSION', 'Advance the integrity and reputation of the profession consistent with the public interest.'],
              ['7', 'COLLEAGUES', 'Be fair to and supportive of colleagues.'],
              ['8', 'SELF', 'Participate in lifelong learning regarding the practice of the profession and promote an ethical approach.']
            ]
          }
        }
      ],
      examTip: 'For a 6-mark Ethics question (SEE Feb 2025 Q1b): Write (1) short intro, (2) all 4 responsibilities (Confidentiality, Competence, IPR, Computer Misuse) with 1-line examples, AND (3) all 8 ACM/IEEE Principles cleanly numbered. Mnemonic for the 8 principles: "P-C-P-J-M-P-C-S" (Public, Client/Employer, Product, Judgment, Management, Profession, Colleagues, Self).'
    },
    {
      id: 'm1-case-studies',
      section: '1.3',
      title: 'Case Studies — Insulin Pump, MHC-PMS & Wilderness Weather Station',
      marks: '6–10 marks',
      pyqs: ['Foundation for M2–M4 questions (MHC-PMS & Weather Station appear across exams)'],
      definition: 'Sommerville uses three representative case studies to illustrate three major system types: (1) an Embedded Control System (Insulin Pump), (2) an Information System (MHC-PMS), and (3) a Sensor-Based Data Collection System (Wilderness Weather Station).',
      diagrams: ['m1-insulin-hw', 'm1-insulin-act', 'm1-mhcpms-org', 'm1-weather-env'],
      blocks: [
        {
          heading: '1. Case Study 1 — An Insulin Pump Control System (Embedded System)',
          points: [
            ['Purpose & Concerns', 'An embedded medical device that automatically monitors a diabetic patient\'s blood sugar and delivers calculated doses of insulin. Key concerns: physical size, fast response, low power, and high reliability.'],
            ['Hardware Components (Fig. 1.4)', 'Sensor (measures blood parameter), Controller (computes sugar level & dose), Pump (delivers insulin), Needle Assembly (path into patient\'s body), Insulin Reservoir (stores insulin), Clock (timing info), Alarm (warns of abnormal conditions), Display 1 & Display 2 (readings/status), Power Supply.'],
            ['Software Data Flow (Fig. 1.5)', 'Blood Sensor → Analyze Sensor Reading → Blood Sugar → Compute Insulin → Insulin Dose → Compute Pump Commands → Pump Data → Control Insulin Pump → Insulin Pump, while Log Dose records history in Insulin Log.'],
            ['Safety-Critical Requirements', '(a) Availability — the pump must always be available to deliver insulin when required; (b) Reliability — it must compute and deliver the exact dose accurately because overdose or underdose can endanger life.']
          ]
        },
        {
          heading: '2. Case Study 2 — Mental Health Care Patient Management System (MHC-PMS)',
          points: [
            ['Purpose & Architecture (Fig. 1.6)', 'An information system used by mental health clinics to store patient records, manage treatment, monitor patients, and generate reports. Consists of MHC-PMS Local (at each clinic; works even when temporarily offline) ↔ central MHC-PMS Server ↔ central Patient Database.'],
            ['Two Overall Goals', '(1) Management Information — monthly statistics/reports for health managers (patients treated, costs, sectioned patients); (2) Medical Information — up-to-date patient history, treatments, and prescriptions for doctors.'],
            ['Three Key Features', '(1) Individual Care Management (create/update records and care summaries); (2) Patient Monitoring (alerts for missed visits or legal checks on sectioned patients); (3) Administrative Reporting (monthly management summaries).'],
            ['Laws, Privacy & Safety', 'Must obey Data Protection Laws (strict confidentiality/authorized access only), Mental Health Laws (record legal detention decisions), Privacy (sensitive medical records), and Safety (warn staff of suicidal/dangerous patients; high availability).']
          ]
        },
        {
          heading: '3. Case Study 3 — A Wilderness Weather Station (Sensor-Based Data Collection)',
          points: [
            ['Environment — Three Systems (Fig. 1.7)', '(1) Weather Station System (collects & pre-processes temperature, pressure, rainfall, wind speed/direction via sensors); (2) Data Management & Archiving System (stores and analyzes data from many stations for forecasting); (3) Station Maintenance System (monitors stations via satellite, detects faults, updates software remotely).'],
            ['Remote Operating Constraints', 'Operates in harsh wilderness with no mains power (battery + solar/wind charging) and slow, low-bandwidth satellite links — so data is summarized locally and buffered during link outages.'],
            ['Three Key Software Responsibilities', '(1) Monitor system (instruments, batteries, communication) and report faults; (2) Manage power (charge batteries safely, shut down turbines in extreme wind); (3) Dynamic reconfiguration (install software updates remotely and switch to backup instruments on failure).']
          ]
        }
      ],
      examTip: 'Always draw the matching system diagram (Fig. 1.4/1.5 for Insulin Pump, Fig. 1.6 for MHC-PMS, Fig. 1.7 for Weather Station) and explicitly state the system category (Embedded / Information / Sensor-based) plus its key non-functional priorities.'
    },
    {
      id: 'm1-process-models',
      section: '2.1',
      title: 'Software Process Models — Waterfall, Incremental, Reuse-Oriented & Spiral',
      marks: '8–12 marks',
      pyqs: ['SEE Feb 2025 Q1c (8M)', 'SEE Feb 2025 Q2a (12M)', 'IA-I Nov 2024 Q2 (10M)', 'IA-I Nov 2024 Q3 (10M)'],
      definition: 'A software process model is a simplified representation of a software process. Each model represents a process from a particular perspective and defines how specification, development, validation, and evolution activities are organized.',
      diagrams: ['m1-waterfall', 'm1-incremental', 'm1-reuse', 'm1-spiral'],
      blocks: [
        {
          heading: '1. The Waterfall Model (Plan-Driven Sequential Model — Fig. 2.1)',
          points: [
            ['Stage 1 — Requirements Analysis and Definition', 'Establish system services, constraints, and goals through user consultation; document them in a detailed Requirements Specification.'],
            ['Stage 2 — System and Software Design', 'Allocate requirements to hardware or software; establish overall system architecture and identify software abstractions/modules and their relationships.'],
            ['Stage 3 — Implementation and Unit Testing', 'Realize the software design as a set of programs/program units; verify each individual unit meets its specification.'],
            ['Stage 4 — Integration and System Testing', 'Integrate individual program units and test them as a complete system against requirements; deliver to the customer.'],
            ['Stage 5 — Operation and Maintenance', 'Install system for real-world use; fix undiscovered defects, improve implementation, and add features as requirements change (usually the longest lifecycle phase).'],
            ['Advantages', '(1) Proper documentation produced at every phase; (2) Clear milestones make project monitoring easy for managers; (3) Works well with other engineering models for stable, well-understood projects.'],
            ['Disadvantages / Problems', '(1) Inflexibility — hard and expensive to accommodate requirement changes after a phase is frozen; (2) Working software is not produced until late in the lifecycle; (3) Forces premature commitment to early decisions.'],
            ['When Appropriate to Use', '(1) Embedded systems where software interfaces tightly with fixed hardware; (2) Safety-critical systems requiring extensive formal analysis; (3) Large systems built by multiple partner companies requiring strict interface documents; (4) Projects with well-understood, stable requirements.']
          ]
        },
        {
          heading: '2. Incremental Development (Fig. 2.2)',
          points: [
            ['How It Works', 'Begins with an outline description, then interleaves Specification, Development, and Validation concurrently to produce an Initial Version, successive Intermediate Versions (refined via user feedback), and a Final Version. Can be plan-driven, agile, or mixed.'],
            ['Three Major Benefits (vs Waterfall)', '(1) Lower cost of accommodating changing requirements (less analysis/documentation to redo); (2) Easier customer feedback on working software rather than abstract documents; (3) Faster early delivery of useful functionality to customers.'],
            ['Two Major Problems', '(1) Process is not visible — rapid small versions make progress hard for managers to measure and formal documentation uneconomical; (2) System structure tends to degrade — adding increments without continuous refactoring leads to messy, expensive-to-change code.'],
            ['Incremental Development vs Incremental Delivery', 'In Incremental Development, versions are built and demonstrated to customers for feedback without necessarily deploying them. In Incremental Delivery & Deployment, each increment is actually deployed into the customer\'s real working environment.']
          ]
        },
        {
          heading: '3. Reuse-Oriented Software Engineering (Fig. 2.3)',
          points: [
            ['Concept', 'Rather than coding from scratch, systems are built by integrating existing reusable software components, reducing cost, risk, and delivery time.'],
            ['Six Process Stages', '(1) Requirements Specification → (2) Component Analysis (search for candidate components) → (3) Requirements Modification (adapt requirements to fit available components) → (4) System Design with Reuse (design architecture/framework around components) → (5) Development and Integration (build missing parts and integrate) → (6) System Validation (test complete integrated system).'],
            ['Three Types of Reusable Components', '(1) Web services built to service standards for remote invocation; (2) Collections of objects packaged for component frameworks (.NET, J2EE); (3) Stand-alone COTS software systems configured for a specific environment.']
          ]
        },
        {
          heading: '4. Boehm\'s Spiral Model (Risk-Driven Model — Fig. 2.11)',
          points: [
            ['Core Idea', 'A risk-driven process model where the software process is represented as a spiral rather than a sequence. Each loop represents a phase; there are no fixed phases — loops are chosen based on project risks.'],
            ['Sector 1 — Objective Setting', 'Define specific objectives for the phase, identify constraints (cost, time, technology), list alternative approaches, and identify initial risks.'],
            ['Sector 2 — Risk Assessment and Reduction', 'Perform detailed risk analysis for every identified risk and take risk-reduction actions (e.g., build Prototype 1/2/3 if requirements or UI are risky).'],
            ['Sector 3 — Development and Validation', 'Select the most appropriate development model for the remaining risks (e.g., Prototyping for UI risk, Formal methods for safety risk, Waterfall for integration risk), then build and verify the next-level product.'],
            ['Sector 4 — Planning', 'Review the project results and decide whether to continue to the next spiral loop; if so, draw up the plan for the next phase.'],
            ['Key Distinction', 'Unlike other models that focus primarily on development activities, Boehm\'s Spiral Model explicitly makes risk identification and risk reduction the central driver of every cycle.']
          ]
        }
      ],
      examTip: 'High-scoring PYQ territory! For SEE Q2a (12M: Incremental + Spiral), draw BOTH Fig. 2.2 AND Fig. 2.11 neatly (6M each: diagram + working + benefits/problems or 4 sectors). For scenario questions (Inventory Waterfall / College Spiral), map every stage/quadrant specifically to that application\'s modules!'
    },
    {
      id: 'm1-process-activities',
      section: '2.2',
      title: 'Software Process Activities — Specification, Design, Validation & Evolution',
      marks: '8–10 marks',
      pyqs: ['Core syllabus section 2.2 — frequently tested as sub-questions'],
      definition: 'The four fundamental process activities common to all software processes are Software Specification (Requirements Engineering), Software Design and Implementation, Software Validation, and Software Evolution. They are organized sequentially in Waterfall and interleaved in Incremental/Agile models.',
      diagrams: ['m1-re-process', 'm1-design-process', 'm1-test-stages', 'm1-vmodel', 'm1-evolution'],
      blocks: [
        {
          heading: '1. Software Specification / Requirements Engineering (Fig. 2.4)',
          points: [
            ['Purpose', 'Understanding and defining what services are required from the system and identifying the constraints on its operation and development (at both high-level User Requirements and detailed System Requirements levels).'],
            ['1. Feasibility Study', 'Check whether the system is technically possible and financially affordable using current technology → produces Feasibility Report.'],
            ['2. Requirements Elicitation & Analysis', 'Engage stakeholders, observe existing workflows, analyze needs, and construct System Models or prototypes.'],
            ['3. Requirements Specification', 'Translate analyzed needs into User and System Requirements documented in a formal Requirements Document (SRS).'],
            ['4. Requirements Validation', 'Check requirements for realism, consistency, and completeness; correct defects before design begins.']
          ]
        },
        {
          heading: '2. Software Design and Implementation (Fig. 2.5)',
          points: [
            ['Purpose', 'Converting a software specification into an executable software system through interleaved design and programming.'],
            ['Design Inputs', 'Platform Information, Requirements Specification, and Data Description.'],
            ['Four Design Activities', '(1) Architectural Design — identify major components/modules and their relationships; (2) Interface Design — define clear, unambiguous interfaces between components so they can be built independently; (3) Component Design — design internal workings/operations of each component; (4) Database Design — design data structures, tables, and relationships.'],
            ['Design Outputs', 'System Architecture, Database Specification, Interface Specification, and Component Specification.']
          ]
        },
        {
          heading: '3. Software Validation — Testing Stages & V-Model (Fig. 2.6 & 2.7)',
          points: [
            ['Purpose', 'Verification and Validation (V&V) ensures the software conforms to its specification and meets the real expectations of the customer.'],
            ['Three Testing Stages (Fig. 2.6)', '(1) Component Testing — individual components/units tested independently by developers; (2) System Testing — integrated components tested as a whole to find interface errors, missing functions, and performance issues; (3) Acceptance Testing — final testing with customer-supplied realistic data before real-world deployment.'],
            ['Plan-Driven Testing / V-Model (Fig. 2.7)', 'Links each development stage directly to its test plan and test phase: Requirements Spec ↔ Acceptance Test Plan ↔ Acceptance Test → Service; System Spec ↔ System Integration Test; System Design ↔ Sub-System Integration Test; Detailed Design ↔ Module & Unit Code and Test.'],
            ['Alpha vs Beta Testing', 'Alpha Testing: Developer and client work together before release to check requirements (custom/early software). Beta Testing: Early version released to selected real users in real-world environments to discover bugs before general release.']
          ]
        },
        {
          heading: '4. Software Evolution (Fig. 2.8)',
          points: [
            ['Purpose', 'Continuous modification and improvement of software throughout its lifetime as business and customer needs change (far cheaper and more flexible than modifying hardware).'],
            ['Iterative Evolution Steps', '(1) Define System Requirements (understand changes) → (2) Assess Existing Systems (see what can be reused/changed) → (3) Propose System Changes → (4) Modify Systems → (5) Deliver New System (which later becomes the existing system for future evolution cycles).']
          ]
        }
      ],
      examTip: 'Draw the exact Sommerville figure for whichever process activity is asked: Fig. 2.4 (RE), Fig. 2.5 (Design), Fig. 2.6/2.7 (Validation/V-Model), or Fig. 2.8 (Evolution). Always include concrete examples (e.g., College Attendance System) for every bullet.'
    }
  ]
});
