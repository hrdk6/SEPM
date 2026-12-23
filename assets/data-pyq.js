/* BCS501 SEPM Study Guide — Complete Solved PYQ Exam Bank (2024–25 Papers, Filtered Strictly to 2026–27 Syllabus)
 * Sources: IA-I (25 Nov 2024), IA-II (20 Jan 2025), SEE Fifth Semester Exam (18 Feb 2025)
 * Out-of-syllabus 2024 questions (7.3 Implementation/CM, 7.4 Open-Source Licensing, Test Automation) are strictly excluded.
 */
window.SEPM = window.SEPM || {};
window.SEPM.pyqs = [
  /* ===================== SEE FEB 2025 ===================== */
  {
    id: 'see-1a',
    paper: 'SEE Feb 2025',
    qno: 'Q1a',
    module: 1,
    marks: '6M',
    bloom: 'L2',
    question: 'Describe Software Engineering. What are the different types of software products?',
    diagrams: [],
    linkedTopic: 'm1-professional-dev',
    answer: [
      {
        heading: '1. Definition of Software Engineering (2 Marks)',
        text: 'Software engineering is an engineering discipline that is concerned with all aspects of software production, from the early stages of system specification through to maintaining the system after it has gone into use.',
        points: [
          ['Engineering Discipline', 'Applies systematic theories, methods, and tools to find practical solutions within organizational, time, and financial constraints.'],
          ['All Aspects of Software Production', 'Covers not just coding, but requirements, design, testing, maintenance, project management, tools, and methods.']
        ]
      },
      {
        heading: '2. Two Types of Software Products (4 Marks)',
        table: {
          headers: ['Product Type', 'Characteristics', 'Examples'],
          rows: [
            ['1. Generic Software Products', 'Stand-alone systems built by a development company and sold on the open market to any customer. The developer owns and controls the specification and decides all changes.', 'Microsoft Word, Oracle/MySQL databases, CAD packages, accounting & library software.'],
            ['2. Customized (Bespoke) Software Products', 'Commissioned by one specific customer and built specifically to meet their unique requirements. The customer owns the specification and controls all changes.', 'Air traffic control systems, custom hospital ERP, embedded control software for a dedicated device.']
          ]
        }
      }
    ]
  },
  {
    id: 'see-1b',
    paper: 'SEE Feb 2025',
    qno: 'Q1b',
    module: 1,
    marks: '6M',
    bloom: 'L2',
    question: 'Explain briefly Software Engineering Ethics.',
    diagrams: [],
    linkedTopic: 'm1-ethics',
    answer: [
      {
        heading: '1. Four Ethical Responsibilities of Software Engineers (3 Marks)',
        points: [
          ['Confidentiality', 'Respect confidentiality of employers and clients even without a signed NDA (never leak source code or customer databases).'],
          ['Competence', 'Be honest about technical skills; never knowingly accept work beyond your competence.'],
          ['Intellectual Property Rights (IPR)', 'Obey copyrights, patents, and software licenses; protect the IP of employers and clients.'],
          ['Computer Misuse', 'Never misuse technical skills to access systems without authorization, spread malware, or abuse company computers.']
        ]
      },
      {
        heading: '2. ACM / IEEE-CS Code of Ethics — 8 Principles (3 Marks)',
        points: [
          ['1. Public', 'Act consistently with the public interest.'],
          ['2. Client and Employer', 'Act in the best interests of client and employer consistent with public interest.'],
          ['3. Product', 'Ensure products and modifications meet the highest professional standards.'],
          ['4. Judgment', 'Maintain integrity and independence in professional judgment.'],
          ['5. Management', 'Managers shall promote an ethical approach to development and maintenance.'],
          ['6. Profession', 'Advance the integrity and reputation of the profession consistent with public interest.'],
          ['7. Colleagues', 'Be fair to and supportive of colleagues.'],
          ['8. Self', 'Participate in lifelong learning and promote ethical practice.']
        ]
      }
    ]
  },
  {
    id: 'see-1c',
    paper: 'SEE Feb 2025',
    qno: 'Q1c',
    module: 1,
    marks: '8M',
    bloom: 'L2',
    question: 'List out the advantages and disadvantages of Waterfall model. Also list out the scenarios when Waterfall model is appropriate to use in software development process.',
    diagrams: ['m1-waterfall'],
    linkedTopic: 'm1-process-models',
    answer: [
      {
        heading: '1. Overview & Diagram (2 Marks)',
        text: 'The Waterfall model is a plan-driven sequential process consisting of five distinct cascading phases: Requirements Definition → System & Software Design → Implementation & Unit Testing → Integration & System Testing → Operation & Maintenance.'
      },
      {
        heading: '2. Advantages of Waterfall Model (2 Marks)',
        points: [
          ['Clear Documentation', 'Produces formal documentation after every phase, making work easy to audit and maintain.'],
          ['Easy Management & Visibility', 'Well-defined milestones make schedule tracking and progress monitoring straightforward.'],
          ['Compatibility with Engineering Processes', 'Fits naturally alongside hardware and systems engineering workflows.']
        ]
      },
      {
        heading: '3. Disadvantages of Waterfall Model (2 Marks)',
        points: [
          ['Inflexibility to Change', 'Freezing requirements early makes later changes very difficult and costly to incorporate.'],
          ['Late Working Software', 'Customers do not see an executable system until late in the lifecycle, risking late discovery of misunderstandings.'],
          ['Premature Commitment', 'Forces architectural/design commitments before all domain uncertainties are resolved.']
        ]
      },
      {
        heading: '4. Scenarios Where Waterfall Model Is Appropriate (2 Marks)',
        points: [
          ['Embedded Systems', 'Software must interface tightly with fixed hardware specifications that rarely change.'],
          ['Safety-Critical Systems', 'Requires rigorous upfront safety and security analysis of complete specification and design documents.'],
          ['Large Multi-Organization Systems', 'Multiple partner companies work independently and require rigid interface specifications upfront.'],
          ['Well-Understood Stable Requirements', 'Government or regulatory projects where requirements are fixed before development starts.']
        ]
      }
    ]
  },
  {
    id: 'see-2a',
    paper: 'SEE Feb 2025',
    qno: 'Q2a',
    module: 1,
    marks: '12M',
    bloom: 'L2',
    question: 'With a neat diagram, explain briefly Incremental development and Boehm\'s Spiral model.',
    diagrams: ['m1-incremental', 'm1-spiral'],
    linkedTopic: 'm1-process-models',
    answer: [
      {
        heading: 'Part A: Incremental Development (6 Marks — Draw Fig. 2.2)',
        points: [
          ['Working', 'Begins with an Outline Description, then interleaves Specification, Development, and Validation concurrently to produce an Initial Version, successive Intermediate Versions refined via customer feedback, and a Final Version.'],
          ['Benefits (3)', '(1) Lower cost of accommodating requirement changes; (2) Easier customer feedback on working software; (3) Rapid early delivery of useful features (e.g., V1 Login → V2 Cart → V3 Payment).'],
          ['Problems (2)', '(1) Process is less visible to managers because writing full docs per small increment is uneconomical; (2) System structure degrades over time unless continuous refactoring is performed.']
        ]
      },
      {
        heading: 'Part B: Boehm\'s Spiral Model (6 Marks — Draw Fig. 2.11)',
        points: [
          ['Working', 'A risk-driven process model represented as expanding spiral loops rather than fixed linear phases. Each loop represents a phase driven explicitly by project risks and is split into four quadrants:'],
          ['1. Objective Setting', 'Define phase objectives, constraints (cost, schedule, tech), alternatives, and initial risks.'],
          ['2. Risk Assessment and Reduction', 'Perform detailed risk analysis and take risk-reduction actions (e.g., building Prototypes 1, 2, 3 to resolve unclear requirements/UI).'],
          ['3. Development and Validation', 'Select a development model matched to remaining risks (Prototyping for UI risk, Formal methods for safety risk, Waterfall for integration risk) and build/verify the next-level product.'],
          ['4. Planning', 'Review completed work and decide whether to proceed to another loop; if so, plan the next phase.']
        ]
      }
    ]
  },
  {
    id: 'see-2b',
    paper: 'SEE Feb 2025',
    qno: 'Q2b',
    module: 1,
    marks: '8M',
    bloom: 'L2',
    question: 'What are the attributes of good software? Explain the key challenges facing Software Engineering.',
    diagrams: [],
    linkedTopic: 'm1-professional-dev',
    answer: [
      {
        heading: '1. Four Essential Attributes of Good Software (4 Marks)',
        table: {
          headers: ['Attribute', 'Explanation', 'Example'],
          rows: [
            ['Maintainability', 'Software must evolve easily to satisfy changing customer/business needs.', 'Adding UPI payment to an online store without breaking checkout.'],
            ['Dependability & Security', 'Reliable, safe, and secure against failure or malicious attack.', 'Banking app encrypting transfers and blocking unauthorized logins.'],
            ['Efficiency', 'No wasteful use of CPU, memory, or bandwidth; fast response time.', 'Search engine returning results in < 1 second.'],
            ['Acceptability', 'Understandable, usable, and compatible with users\' existing systems.', 'Hospital EHR usable by busy nurses and integrated with lab systems.']
          ]
        }
      },
      {
        heading: '2. Three Key Challenges Facing Software Engineering (4 Marks)',
        points: [
          ['1. Heterogeneity', 'Software must operate reliably across heterogeneous hardware, OS platforms, mobile/cloud devices, and integrate with legacy systems.'],
          ['2. Business and Social Change', 'Businesses evolve rapidly and require faster delivery of new systems and rapid evolution of existing software.'],
          ['3. Security and Trust', 'Because software underpins banking, healthcare, and public infrastructure, engineers must ensure high trustworthiness and protect data against cyberattacks.']
        ]
      }
    ]
  },
  {
    id: 'see-3a',
    paper: 'SEE Feb 2025',
    qno: 'Q3a',
    module: 2,
    marks: '5M',
    bloom: 'L4',
    question: 'Assume you are about to design an e-commerce website for your client. List out the possible non-functional requirements your development team should keep in mind.',
    diagrams: ['m2-nfr-tree'],
    linkedTopic: 'm2-func-nonfunc',
    answer: [
      {
        heading: '1. Product Requirements (2 Marks)',
        points: [
          ['Performance (Speed)', 'Product search pages shall load within 2 seconds; checkout shall process ≥ 500 transactions/second during peak sales.'],
          ['Availability & Reliability', 'Website uptime shall be ≥ 99.9% (≤ 8.7 hours downtime/year); zero lost order records on server crash (Recovery time < 60 sec).'],
          ['Security', 'All logins and payments shall use TLS/HTTPS encryption, salted password hashing, and PCI-DSS compliant tokenized payment gateways.'],
          ['Usability', 'A first-time shopper shall complete a purchase in ≤ 4 clicks with mobile-responsive UI and screen-reader support.']
        ]
      },
      {
        heading: '2. Organizational Requirements (1.5 Marks)',
        points: [
          ['Development Standards', 'Codebase shall follow company REST API standards and pass automated CI/CD unit tests before deployment.'],
          ['Operational & Environmental', 'Must run cleanly on latest Chrome, Safari, Edge, and Android/iOS mobile browsers and deploy on cloud infrastructure.']
        ]
      },
      {
        heading: '3. External Requirements (1.5 Marks)',
        points: [
          ['Legislative & Regulatory', 'Must comply with Indian IT Act / GDPR data privacy laws, GST invoicing/accounting rules, and RBI OTP guidelines for online card payments.'],
          ['Ethical', 'No dark-pattern hidden fees; clear cancellation, refund, and customer consent policies.']
        ]
      }
    ]
  },
  {
    id: 'see-3b',
    paper: 'SEE Feb 2025',
    qno: 'Q3b',
    module: 2,
    marks: '5M',
    bloom: 'L2',
    question: 'Discuss the notations used for writing the system requirements.',
    diagrams: [],
    linkedTopic: 'm2-specification',
    answer: [
      {
        heading: 'Five Notations for Writing System Requirements (Fig. 4.8 — 5 Marks)',
        table: {
          headers: ['Notation', 'Description'],
          rows: [
            ['1. Natural Language Sentences', 'Written as numbered plain-language sentences (one requirement per sentence). Easy for customers to read, but can suffer from ambiguity.'],
            ['2. Structured Natural Language', 'Uses a standard form or template with fixed fields (Function, Inputs, Outputs, Requires, Action, Pre/Post-conditions, Side Effects) to remove ambiguity.'],
            ['3. Design Description Languages (PDL)', 'Programming-like syntax with abstract constructs defining an operational model. Rarely used today except for interface specifications.'],
            ['4. Graphical Notations', 'Graphical models supplemented by text annotations (e.g., UML Use Case diagrams and Sequence diagrams) to express functional behavior clearly.'],
            ['5. Mathematical Specifications', 'Based on formal math (finite-state machines, set theory). Completely unambiguous, but most customers cannot understand or sign them off as contracts.']
          ]
        }
      }
    ]
  },
  {
    id: 'see-3c',
    paper: 'SEE Feb 2025',
    qno: 'Q3c',
    module: 2,
    marks: '10M',
    bloom: 'L2',
    question: 'With a neat diagram, explain the requirement elicitation and analysis process.',
    diagrams: ['m2-elicitation'],
    linkedTopic: 'm2-elicitation',
    answer: [
      {
        heading: '1. Four Iterative Stages (Draw Fig. 4.13 — 6 Marks)',
        points: [
          ['1. Requirements Discovery', 'Interact with stakeholders (users, customers, managers) via interviews, ethnography, and existing documents to gather system services and constraints.'],
          ['2. Requirements Classification and Organization', 'Group unstructured collected requirements into coherent clusters organized by subsystems or user roles.'],
          ['3. Requirements Prioritization and Negotiation', 'Resolve conflicts when stakeholders propose competing requirements; rank priorities and reach agreed compromises within budget/schedule.'],
          ['4. Requirements Specification', 'Document agreed requirements formally into a draft SRS, feeding into the next iteration of the cycle.']
        ]
      },
      {
        heading: '2. Why Elicitation Is Difficult & Techniques Used (4 Marks)',
        points: [
          ['5 Key Difficulties', '(1) Stakeholders do not know exactly what they want; (2) Domain jargon causes misunderstandings; (3) Different stakeholders have conflicting needs; (4) Organizational/political factors bias demands; (5) Requirements keep changing during analysis.'],
          ['Key Discovery Techniques', 'Interviewing (Closed & Open interviews by open-minded interviewers who encourage discussion) and Ethnography (observing actual workplace practices and team cooperation to uncover unspoken requirements).']
        ]
      }
    ]
  },
  {
    id: 'see-4a',
    paper: 'SEE Feb 2025',
    qno: 'Q4a',
    module: 2,
    marks: '10M',
    bloom: 'L2',
    question: 'Explain Requirement engineering in detail.',
    diagrams: ['m2-re-spiral', 'm2-elicitation'],
    linkedTopic: 'm2-re-process',
    answer: [
      {
        heading: '1. Definition & Spiral View (Draw Fig. 4.12 — 3 Marks)',
        text: 'Requirements Engineering (RE) is the systematic process of establishing the services customers require from a system and the constraints under which it operates and is developed. In practice, RE operates iteratively as a spiral moving outward from Feasibility Study to a validated System Requirements Document (SRS).'
      },
      {
        heading: '2. Core Activities of Requirements Engineering (7 Marks)',
        points: [
          ['1. Feasibility Study', 'Evaluates technical feasibility, business value, and cost/schedule affordability before major investment.'],
          ['2. Requirements Elicitation and Analysis', 'Cyclic process of Discovery (interviews, ethnography), Classification & Organization, Prioritization & Negotiation, and Specification (Fig. 4.13).'],
          ['3. Requirements Specification', 'Documents both User Requirements (high-level, plain language) and System Requirements (detailed technical contract) using natural language, structured forms, UML use cases, and the standard SRS structure.'],
          ['4. Requirements Validation', 'Checks requirements for Validity, Consistency, Completeness, Realism, and Verifiability using Requirements Reviews, Prototyping, and Test-Case Generation.'],
          ['5. Requirements Management', 'Tracks unique requirement IDs, traceability links, and controlled change management (Problem Analysis → Change Analysis & Costing → Implementation) as business needs evolve.']
        ]
      }
    ]
  },
  {
    id: 'see-4b',
    paper: 'SEE Feb 2025',
    qno: 'Q4b',
    module: 2,
    marks: '5M',
    bloom: 'L3',
    question: 'Explain functional requirement? For the given functional requirement "The system must allow users to verify their accounts using their phone number (may be using OTP)", write down the verification method you propose.',
    diagrams: [],
    linkedTopic: 'm2-func-nonfunc',
    answer: [
      {
        heading: '1. Functional Requirement (2 Marks)',
        text: 'A functional requirement defines WHAT the system should do — the specific services it provides, how it responds to inputs, and how it behaves in specific situations. Functional requirements should be Complete (all services covered) and Consistent (no contradictions).'
      },
      {
        heading: '2. Proposed Verification Method for Phone OTP Account Verification (3 Marks)',
        points: [
          ['Verification Technique', 'Requirements-Based Functional Testing (Black-Box Test-Case Generation) verifying both valid flows and boundary/exception conditions:'],
          ['TC1 — Valid Phone & Valid OTP', 'Input a valid 10-digit mobile number → system sends 6-digit OTP via SMS within 30 sec → user enters matching OTP before expiry → Expected: Account status updates to "Verified" and confirmation message displays.'],
          ['TC2 — Invalid Phone Format', 'Input fewer than 10 digits or non-numeric characters → Expected: System rejects input with clear validation error; no SMS sent.'],
          ['TC3 — Incorrect OTP Entry', 'Enter wrong 6-digit OTP → Expected: Verification fails with "Invalid OTP" error; remaining retry count decrements.'],
          ['TC4 — Expired OTP & Resend Limit', 'Wait beyond validity window (e.g., 5 minutes) and submit old OTP → Expected: Rejected as "OTP Expired" with option to request a new OTP (rate-limited to prevent SMS abuse).'],
          ['TC5 — Maximum Failed Attempts', 'Exceed 3–5 consecutive wrong OTP attempts → Expected: Account verification temporarily locked for cooldown period and security alert logged.']
        ]
      }
    ]
  },
  {
    id: 'see-4c',
    paper: 'SEE Feb 2025',
    qno: 'Q4c',
    module: 2,
    marks: '5M',
    bloom: 'L2',
    question: 'Describe requirement validation? Explain the different types of checks carried out during the process.',
    diagrams: [],
    linkedTopic: 'm2-validation-mgmt',
    answer: [
      {
        heading: '1. Definition (1 Mark)',
        text: 'Requirements validation is the process of checking that the documented requirements accurately define the system that the customer actually needs, catching errors early before costly design and coding rework.'
      },
      {
        heading: '2. Five Requirements Validation Checks (4 Marks)',
        points: [
          ['1. Validity Check', 'Verifies the functions truly reflect the real needs of all stakeholder groups.'],
          ['2. Consistency Check', 'Ensures there are no conflicting or contradictory requirements (e.g., conflicting password length rules).'],
          ['3. Completeness Check', 'Verifies all required services, constraints, and error-handling paths are included.'],
          ['4. Realism Check', 'Checks that requirements can realistically be built within existing technology, budget, and schedule.'],
          ['5. Verifiability Check', 'Ensures every requirement is written quantitatively/clearly enough to design an objective pass/fail test (e.g., "< 2 sec" instead of "fast").'],
          ['Validation Techniques Used', 'Requirements Reviews, Prototyping, and Test-Case Generation.']
        ]
      }
    ]
  },
  {
    id: 'see-5a',
    paper: 'SEE Feb 2025',
    qno: 'Q5a',
    module: 4,
    marks: '10M',
    bloom: 'L2',
    question: 'Discuss object orientation? Explain the characteristics of Object-oriented approach.',
    diagrams: ['m4-ws-classes'],
    linkedTopic: 'm4-oo-design',
    answer: [
      {
        heading: '1. Object Orientation Overview (3 Marks)',
        text: 'Object orientation is a software design paradigm in which a system is modeled and constructed as a collection of interacting objects rather than separate data and functions. Each object represents a real-world or conceptual entity encapsulating both its state (attributes) and behavior (operations), instantiated from UML class definitions.'
      },
      {
        heading: '2. Six Key Characteristics of the Object-Oriented Approach (7 Marks)',
        points: [
          ['1. Objects (State + Operations)', 'Each object holds its own data and the operations acting on it (e.g., Student: Name, USN, Marks + DisplayDetails(), CalculateGrade()).'],
          ['2. Data Hiding (Encapsulation)', 'Internal object data is private and accessed only through well-defined public methods, preventing accidental corruption.'],
          ['3. Classes, Generalization & Aggregation', 'Classes act as blueprints supporting inheritance (IS-A generalization hierarchy) and whole–part composition (aggregation), eliminating duplicate code.'],
          ['4. Ease of Modification (Loose Coupling)', 'Changes inside one object do not ripple across other objects as long as its public interface remains stable.'],
          ['5. Real-World Mapping', 'Objects directly mirror physical or domain entities (WeatherStation, Barometer, Patient), improving clarity between requirements and code.'],
          ['6. Maintainability & Reusability', 'Self-contained classes and clean interfaces simplify debugging, testing, maintenance, and reuse across projects.']
        ]
      }
    ]
  },
  {
    id: 'see-5b',
    paper: 'SEE Feb 2025',
    qno: 'Q5b',
    module: 4,
    marks: '10M',
    bloom: 'L3',
    question: 'Explain the design pattern with UML model of the observer model.',
    diagrams: ['m4-observer'],
    linkedTopic: 'm4-design-patterns',
    answer: [
      {
        heading: '1. Design Pattern & Four GoF Elements (3 Marks)',
        text: 'A design pattern is a proven, abstract, reusable solution template to a recurring software design problem. Its four Gang-of-Four (GoF) elements are: (1) Name, (2) Problem, (3) Solution, and (4) Consequences.'
      },
      {
        heading: '2. Observer Pattern & UML Model (Draw Fig. 7.12 — 7 Marks)',
        points: [
          ['Problem & Intent', 'Used when one object\'s state changes and multiple dependent objects (e.g., bar chart + pie chart + table, or YouTube channel + subscribers) must be notified automatically without tight coupling.'],
          ['Subject', 'Maintains observer list and provides Attach(Observer), Detach(Observer), and Notify() — which calls o -> Update() for every attached observer.'],
          ['Observer', 'Abstract interface defining Update().'],
          ['ConcreteSubject', 'Stores actual subjectState and implements GetState() returning subjectState.'],
          ['ConcreteObserver', 'Maintains observerState and holds a reference to ConcreteSubject; on Update(), fetches latest data via observerState = subject -> GetState().'],
          ['Advantages & Trade-off', 'New observer views can be added at runtime without modifying Subject; however, frequent state changes with many observers can incur notification overhead.']
        ]
      }
    ]
  },
  {
    id: 'see-6a',
    paper: 'SEE Feb 2025',
    qno: 'Q6a',
    module: 3,
    marks: '10M',
    bloom: 'L2',
    question: 'Explain with a suitable example the following UML diagrams: Use-case, Sequence, Object diagram.',
    diagrams: ['m3-usecase-receptionist', 'm3-seq-viewinfo', 'm3-object-diag'],
    linkedTopic: 'm3-interaction',
    answer: [
      {
        heading: '1. UML Use Case Diagram (3.5 Marks — Draw Fig. 5.5)',
        text: 'Shows who interacts with the system (Actors as stick figures) and what high-level tasks they perform (Use Cases as ovals). Example (MHC-PMS): The Medical Receptionist actor connects to five use cases: Register Patient, Unregister Patient, View Patient Info., Transfer Data, and Contact Patient.'
      },
      {
        heading: '2. UML Sequence Diagram (3.5 Marks — Draw Fig. 5.6)',
        text: 'Models the detailed, time-ordered step-by-step message exchanges between actors and internal objects (lifelines top-to-bottom, solid call arrows, dashed return arrows, Alt conditional box). Example (MHC-PMS View Patient Info): Medical Receptionist calls ViewInfo(PID) → P:PatientInfo → Report(Info, PID, UID) → D:MHCPMS-DB → Authorize(Info, UID) → AS:Authorization. Inside Alt: [Authorization OK] returns Patient Info; [Authorization Fail] returns Error (No Access).'
      },
      {
        heading: '3. UML Object Diagram (3 Marks — Draw Object Snapshot)',
        text: 'Shows a concrete runtime snapshot of object instances and their actual attribute values and links at a specific moment in time (class/object headers are underlined). Example (MHC-PMS): p1 : Patient (patientID="P104", name="Asha Rao") linked via Attends to c1 : Consultation (date="3 Oct 2026", time="10:30 AM", clinic="Mental Health"), linked via Runs to d1 : HospitalDoctor (name="Dr. Menon").'
      }
    ]
  },
  {
    id: 'see-7a',
    paper: 'SEE Feb 2025',
    qno: 'Q7a',
    module: 4,
    marks: '10M',
    bloom: 'L2',
    question: 'What are the different types of user testing? With a neat diagram, explain the six stages of acceptance testing process.',
    diagrams: ['m4-acceptance'],
    linkedTopic: 'm4-release-user-testing',
    answer: [
      {
        heading: '1. Three Types of User Testing (3 Marks)',
        points: [
          ['a) Alpha Testing', 'Selected users work closely with developers at the developer\'s site to test early versions and uncover practical problems.'],
          ['b) Beta Testing', 'An early release is given to external early adopters or public users to test in their real diverse environments (used for generic software products).'],
          ['c) Acceptance Testing', 'Used for custom software; customers test the complete system with real operational data to formally decide whether to accept (and pay for) or reject it.']
        ]
      },
      {
        heading: '2. Six Stages of Acceptance Testing Process (Draw Fig. 8.11 — 7 Marks)',
        points: [
          ['1. Define Acceptance Criteria (→ Test Criteria)', 'Customer and developer agree upfront on formal contract criteria the system must satisfy.'],
          ['2. Plan Acceptance Testing (→ Test Plan)', 'Determine schedule, budget, resources, test sequence, and risk mitigations.'],
          ['3. Derive Acceptance Tests (→ Tests)', 'Create functional and non-functional test cases covering all agreed criteria.'],
          ['4. Run Acceptance Tests (→ Test Results)', 'Execute tests ideally in the customer\'s actual working environment using trained users.'],
          ['5. Negotiate Test Results (→ Testing Report)', 'Discuss discovered defects, decide whether the system is usable as-is, and agree on fix terms.'],
          ['6. Reject / Accept System', 'Accept for operational handover and contract payment, or Reject for rework and re-testing.']
        ]
      }
    ]
  },
  {
    id: 'see-7b',
    paper: 'SEE Feb 2025',
    qno: 'Q7b',
    module: 4,
    marks: '5M',
    bloom: 'L2',
    question: 'List the three different types of testing carried out during software development and briefly explain them.',
    diagrams: ['m4-component-interfaces'],
    linkedTopic: 'm4-dev-testing',
    answer: [
      {
        heading: 'Three Levels of Development Testing (5 Marks)',
        points: [
          ['1. Unit Testing', 'Testing individual program units — functions, methods, or object classes — in isolation (covering all operations, attributes, and object states). Example: Testing the ATM Withdraw function with valid, zero, negative, and overdraft amounts.'],
          ['2. Component Testing', 'Combining tested units into a composite component and testing its Component Interface (parameter, shared memory, procedural, or message-passing interfaces) to uncover interface misuse, misunderstanding, or timing errors. Example: Attendance Component (Mark → Calculate % → Display).'],
          ['3. System Testing', 'Integrating all components (new, reused, and COTS) into the complete application to verify inter-component interactions, data flow, and compatibility. Example: Testing Login + Attendance + Examination + Report Generation end-to-end.']
        ]
      }
    ]
  },
  {
    id: 'see-7c',
    paper: 'SEE Feb 2025',
    qno: 'Q7c',
    module: 4,
    marks: '5M',
    bloom: 'L2',
    question: 'Explain the three distinct goals (stages/objectives) of software testing.',
    diagrams: ['m4-testing-io'],
    linkedTopic: 'm4-dev-testing',
    answer: [
      {
        heading: '1. Core Testing Goals (Validation & Defect Testing)',
        points: [
          ['Validation Testing Goal', 'Demonstrate to the developer and customer that the software meets its functional and non-functional requirements under normal expected usage.'],
          ['Defect Testing Goal', 'Expose bugs, crashes, data corruption, or anomalous behavior using unusual/extreme inputs (Ie → Oe in Fig. 8.1).']
        ]
      },
      {
        heading: '2. Three Distinct Stages & Their Specific Goals (Sommerville Ch. 8)',
        points: [
          ['1. Development Testing (Goal: Find Bugs Early)', 'Carried out by developers during construction (Unit, Component, System testing) to locate and fix implementation defects.'],
          ['2. Release Testing (Goal: Validate Complete Release)', 'Carried out by an independent QA team before release (Requirements-based, Scenario, Performance/Stress testing) to verify the complete system meets stakeholder specs and is good enough for external use.'],
          ['3. User Testing (Goal: Confirm Real-World Usability & Acceptance)', 'Carried out by real/potential users (Alpha, Beta, Acceptance testing) in real operational settings to ensure practical satisfaction and formal contract acceptance.']
        ]
      }
    ]
  },
  {
    id: 'see-8a',
    paper: 'SEE Feb 2025',
    qno: 'Q8a',
    module: 4,
    marks: '10M',
    bloom: 'L2',
    question: 'Explain Test Driven Development (TDD) in brief. What benefits does this provide?',
    diagrams: ['m4-tdd'],
    linkedTopic: 'm4-tdd',
    answer: [
      {
        heading: '1. TDD Definition & 5-Step Process (Draw Fig. 8.9 — 5 Marks)',
        text: 'Test-Driven Development (TDD) interleaves coding and testing in small increments where an automated test is written BEFORE writing the code for each feature.',
        points: [
          ['Step 1: Identify New Functionality', 'Pick a small increment (e.g., Calculator add(10, 20) = 30).'],
          ['Step 2: Write Test', 'Write an automated unit test that verifies the expected output.'],
          ['Step 3: Run Test', 'Run all tests; the new test fails intentionally because code is not yet written.'],
          ['Step 4: Implement Functionality & Refactor', 'Write minimal code to pass the test and clean up code structure without changing behavior.'],
          ['Step 5: Check Results', 'If Fail → fix and re-run; if Pass → proceed to next increment.']
        ]
      },
      {
        heading: '2. Four Major Benefits of TDD (5 Marks)',
        points: [
          ['1. Code Coverage', 'Every written code segment has at least one test executed immediately, catching defects early.'],
          ['2. Regression Testing', 'An automated test suite accumulates naturally and runs cheaply after every edit, ensuring new code never breaks existing features.'],
          ['3. Simplified Debugging', 'Small increments make fault localization trivial — a failing test points directly to the most recent code change.'],
          ['4. System Documentation', 'The test cases act as clear, up-to-date executable documentation describing what the system is supposed to do.']
        ]
      }
    ]
  },
  {
    id: 'see-9a',
    paper: 'SEE Feb 2025',
    qno: 'Q9a',
    module: 5,
    marks: '8M',
    bloom: 'L2',
    question: 'Briefly explain Teamwork (Group organization & cohesiveness) and need for Individual characteristics for a balanced team.',
    diagrams: [],
    linkedTopic: 'm5-people-teamwork',
    answer: [
      {
        heading: '1. Teamwork, Group Size & Cohesiveness (4 Marks)',
        points: [
          ['Group Structure & Size', 'Large projects are split into small groups of ideally ≤ 10 members to preserve clear communication. Three major factors shape teamwork: People in the group, Group organization (technical leadership, decision-making, stakeholder interaction, remote collaboration, knowledge sharing), and Group communication.'],
          ['Group Cohesiveness (4 Benefits)', 'Unity and team spirit yield: (1) Shared quality standards; (2) Mutual learning; (3) Knowledge sharing (work continues if a member leaves); (4) Continuous collective improvement.']
        ]
      },
      {
        heading: '2. Need for Individual Characteristics for a Balanced Team (4 Marks)',
        text: 'Selecting only brilliant technical programmers often fails because teams need complementary personalities (Bass & Dunteman classification) aligned around common team goals:',
        table: {
          headers: ['Personality Type', 'Motivation', 'Why Needed in a Balanced Team'],
          rows: [
            ['Task-Oriented', 'The technical work and problem solving itself.', 'Solves hard architectural & coding problems.'],
            ['Self-Oriented', 'Personal achievement and career progression.', 'Drives tasks aggressively toward completion & deadlines.'],
            ['Interaction-Oriented', 'Collaboration and interpersonal interaction.', 'Maintains harmony, communication, and conflict resolution.']
          ]
        }
      }
    ]
  },
  {
    id: 'see-9b',
    paper: 'SEE Feb 2025',
    qno: 'Q9b',
    module: 5,
    marks: '7M',
    bloom: 'L2',
    question: 'Briefly explain Plan-driven development.',
    diagrams: ['m5-planning-process'],
    linkedTopic: 'm5-pricing-plandriven',
    answer: [
      {
        heading: '1. Definition & Core Idea (2 Marks)',
        text: 'Plan-driven development is a traditional software management approach in which all development activities are planned in detail before coding begins. A formal Project Plan specifies WHAT work is done, WHO performs it, WHEN it finishes, and WHAT deliverables are produced.'
      },
      {
        heading: '2. Seven Sections of a Project Plan & Supplements (3 Marks)',
        points: [
          ['7 Standard Sections', '(1) Introduction; (2) Project Organization; (3) Risk Analysis; (4) Hardware & Software Resource Requirements; (5) Work Breakdown (activities, milestones, deliverables); (6) Project Schedule; (7) Monitoring & Reporting Mechanisms.'],
          ['5 Supplementary Plans (Fig. 23.2)', 'Quality Plan, Validation Plan, Configuration Management Plan, Maintenance Plan, and Staff Development Plan.']
        ]
      },
      {
        heading: '3. Advantages & Disadvantages (2 Marks)',
        points: [
          ['Advantages', 'Plans staff and resources upfront; identifies dependencies and risks early; enables coordination across large multi-organization teams.'],
          ['Disadvantages', 'Changes in business or user requirements force costly rework and schedule revisions; less flexible than Agile for volatile domains.']
        ]
      }
    ]
  },
  {
    id: 'see-9c',
    paper: 'SEE Feb 2025',
    qno: 'Q9c',
    module: 5,
    marks: '5M',
    bloom: 'L2',
    question: 'Write and explain the factors affecting Software pricing.',
    diagrams: [],
    linkedTopic: 'm5-pricing-plandriven',
    answer: [
      {
        heading: 'Five Factors Affecting Software Pricing (Fig. 23.1 — 5 Marks)',
        text: 'Although nominally Software Price = Development Cost + Profit, commercial pricing is heavily influenced by five strategic factors (including Pricing to Win):',
        table: {
          headers: ['Factor', 'Explanation'],
          rows: [
            ['1. Market Opportunity', 'Quote a low price (even at a loss, e.g., PharmaSoft) to break into a new market segment and earn higher future profits.'],
            ['2. Cost Estimate Uncertainty', 'If unsure of true development cost, increase the price with a contingency buffer above normal profit.'],
            ['3. Contractual Terms', 'If the customer allows the developer to keep source-code ownership for reuse, a lower price can be offered.'],
            ['4. Requirements Volatility', 'Lower initial bid to win the contract when requirements are unstable, then charge high rates for change requests later.'],
            ['5. Financial Health', 'Firms facing cash-flow difficulty lower prices to win contracts and stay in business (cash flow > profit).']
          ]
        }
      }
    ]
  },
  {
    id: 'see-10a',
    paper: 'SEE Feb 2025',
    qno: 'Q10a',
    module: 5,
    marks: '10M',
    bloom: 'L2',
    question: 'Explain the various project risk evaluation (identification, analysis & planning) with example.',
    diagrams: ['m5-risk-process'],
    linkedTopic: 'm5-risk-management',
    answer: [
      {
        heading: '1. Risk Management Process & Categories (Draw Fig. 22.2 — 3 Marks)',
        text: 'Risks fall into Project risks (schedule/budget), Product risks (quality/performance), and Business risks (market/competition). The 4-stage process comprises Risk Identification → Risk Analysis (Evaluation) → Risk Planning → Risk Monitoring.'
      },
      {
        heading: '2. Six Checklist Risk Types with Examples (3 Marks)',
        points: [
          ['Technology', 'Database cannot handle required TPS; defective reusable component.'],
          ['People', 'Impossible to recruit required skilled staff; key developer falls ill or resigns.'],
          ['Organizational', 'Management restructuring or financial budget cuts.'],
          ['Tools', 'Code generation tool produces inefficient code; tools fail to integrate.'],
          ['Requirements', 'Frequent requirement changes force major design rework.'],
          ['Estimation', 'Development time, software size, or defect-repair rate underestimated.']
        ]
      },
      {
        heading: '3. Risk Evaluation / Analysis Scales & Worked Examples (4 Marks)',
        table: {
          headers: ['Sample Risk (Fig. 22.4)', 'Probability Scale', 'Effect Scale', 'Priority & Mitigation Strategy'],
          rows: [
            ['Cannot recruit skilled staff', 'High (50–75%)', 'Catastrophic (project failure)', 'Top priority — alert customer early; buy-in COTS components.'],
            ['Key staff ill at critical time', 'Moderate (25–50%)', 'Serious (major delay)', 'High — reorganize team for work overlap & backup training.'],
            ['Organizational budget cut', 'Low (10–25%)', 'Catastrophic', 'Contingency — prepare briefing proving business value to senior management.'],
            ['Inefficient tool-generated code', 'Moderate (25–50%)', 'Insignificant', 'Low — monitor during development.']
          ]
        }
      }
    ]
  },
  {
    id: 'see-10b',
    paper: 'SEE Feb 2025',
    qno: 'Q10b',
    module: 5,
    marks: '10M',
    bloom: 'L3',
    question: 'For the set of 12 tasks shown (T1–T12), draw the activity bar chart for the project scheduling.',
    diagrams: ['m5-gantt-12task'],
    linkedTopic: 'm5-project-scheduling',
    answer: [
      {
        heading: '1. Schedule Calculation Table (5 Working Days = 1 Week — 4 Marks)',
        table: {
          headers: ['Task', 'Duration', 'Dependencies', 'Start Week', 'Finish Week', 'Milestone Triggered'],
          rows: [
            ['T1', '10d (2w)', '—', 'Week 0', 'Week 2', 'M1 @ Week 2'],
            ['T2', '15d (3w)', '—', 'Week 0', 'Week 3', '—'],
            ['T3', '15d (3w)', 'T1 (M1)', 'Week 2', 'Week 5', '—'],
            ['T4', '10d (2w)', '—', 'Week 0', 'Week 2', 'M2 @ Week 2'],
            ['T5', '10d (2w)', 'T2, T4 (M3)', 'Week 3', 'Week 5', 'M3 @ Week 3'],
            ['T6', '5d (1w)', 'T1, T2 (M4)', 'Week 3', 'Week 4', 'M4 @ Week 3'],
            ['T7', '20d (4w)', 'T1 (M1)', 'Week 2', 'Week 6', '—'],
            ['T8', '25d (5w)', 'T4 (M2)', 'Week 2', 'Week 7', '—'],
            ['T9', '15d (3w)', 'T3, T6 (M5)', 'Week 5', 'Week 8', 'M5 @ W5; M7 @ W8'],
            ['T10', '15d (3w)', 'T7, T8 (M6)', 'Week 7', 'Week 10', 'M6 @ Week 7'],
            ['T11', '10d (2w)', 'T9 (M7)', 'Week 8', 'Week 10', '—'],
            ['T12', '10d (2w)', 'T10, T11 (M8)', 'Week 10', 'Week 12', 'M8 @ W10; Finish @ W12']
          ]
        }
      },
      {
        heading: '2. Activity Bar Chart & Final Result (Draw Fig. 23.6 — 6 Marks)',
        text: 'Total Project Duration = 12 Weeks (60 working days). Independent tasks T1, T2, and T4 start concurrently at Week 0. Milestones M1–M8 are drawn as black diamonds (◆) right before dependent tasks start.'
      }
    ]
  },

  /* ===================== IA-I NOV 2024 (APPLICATION & SCENARIO PYQs) ===================== */
  {
    id: 'ia1-q1a',
    paper: 'IA-I Nov 2024',
    qno: 'Q1a',
    module: 1,
    marks: '5M',
    bloom: 'L2',
    question: 'Illustrate the different essential attributes of good software with an example for each.',
    diagrams: [],
    linkedTopic: 'm1-professional-dev',
    answer: [
      {
        heading: 'Four Essential Attributes of Good Software (5 Marks)',
        table: {
          headers: ['Attribute', 'Description', 'Concrete Example'],
          rows: [
            ['1. Maintainability', 'Written so it can evolve easily to meet changing customer and business needs.', 'Adding UPI payment support to a shopping app without rewriting checkout.'],
            ['2. Dependability & Security', 'Reliable, safe, and secure against failure, physical/economic damage, or malicious access.', 'Online banking app encrypting funds transfer and blocking unauthorized logins.'],
            ['3. Efficiency', 'Does not waste CPU cycles, memory, or bandwidth; responsive processing.', 'Search engine returning query results in under 1 second.'],
            ['4. Acceptability', 'Understandable, usable, and compatible with existing tools of target users.', 'Hospital EHR designed for busy nurses that links with existing lab systems.']
          ]
        }
      }
    ]
  },
  {
    id: 'ia1-q1b',
    paper: 'IA-I Nov 2024',
    qno: 'Q1b',
    module: 1,
    marks: '5M',
    bloom: 'L2',
    question: 'Outline the Professional Software Development process in detail.',
    diagrams: [],
    linkedTopic: 'm1-professional-dev',
    answer: [
      {
        heading: 'Professional Software Development Overview (5 Marks)',
        points: [
          ['Beyond Personal Programs', 'Built for external business/enterprise users together with documentation, configuration data, and support — not just standalone scripts.'],
          ['Team Engineering', 'Developed collaboratively by teams (developers, designers, testers, database/security specialists, project managers) because large systems exceed one person\'s capacity.'],
          ['Continuous Evolution & Lifecycle', 'Requires ongoing bug fixes, security patches, and feature updates after deployment (evolution costs often exceed initial build costs).'],
          ['Four Fundamental Process Activities', '(1) Software Specification (what it must do & constraints); (2) Software Development (design & coding); (3) Software Validation (testing against customer needs); (4) Software Evolution (modifying for changing demands).']
        ]
      }
    ]
  },
  {
    id: 'ia1-q2',
    paper: 'IA-I Nov 2024',
    qno: 'Q2',
    module: 1,
    marks: '10M',
    bloom: 'L2',
    question: 'Interpret the different activities involved in Waterfall model for Inventory Management System with suitable diagram.',
    diagrams: ['m1-waterfall'],
    linkedTopic: 'm1-process-models',
    answer: [
      {
        heading: 'Waterfall Activities Mapped to Inventory Management System (Draw Fig. 2.1 — 10 Marks)',
        points: [
          ['1. Requirements Analysis & Definition', 'Consult warehouse managers, cashiers, and suppliers to specify stock entry/exit, barcode scanning, low-stock reorder alerts, purchase orders, supplier tracking, and inventory valuation reports in a formal SRS.'],
          ['2. System & Software Design', 'Design database schema (Products, Warehouses, StockTransactions, Suppliers), hardware interfaces (barcode scanners, receipt printers), and modular architecture (Stock Module, Order Module, Billing Module, Alert Engine).'],
          ['3. Implementation & Unit Testing', 'Code each module in the chosen stack and unit-test functions independently (e.g., verify addStock(), deductStock(), reorderThresholdCheck() reject negative quantities).'],
          ['4. Integration & System Testing', 'Integrate barcode scanner input, stock DB, purchase-order generator, and reporting dashboards; test end-to-end workflows (goods received → stock updated → sales deduction → automatic reorder alert) and peak-load accuracy.'],
          ['5. Operation & Maintenance', 'Deploy into warehouse & retail outlets, train staff, fix post-release defects, and add future enhancements (e.g., multi-branch cloud sync or GST invoice export).']
        ]
      }
    ]
  },
  {
    id: 'ia1-q3',
    paper: 'IA-I Nov 2024',
    qno: 'Q3',
    module: 1,
    marks: '10M',
    bloom: 'L3',
    question: 'Apply Boehm\'s spiral model for College Management System — an ERP solution for online admissions, reports, ID cards, online communication, curriculum, timetables, evaluations, student progress, library, sports, data analysis, remote teaching, and admission leads.',
    diagrams: ['m1-spiral'],
    linkedTopic: 'm1-process-models',
    answer: [
      {
        heading: 'Applying Boehm\'s Four Spiral Quadrants to College Management ERP (Draw Fig. 2.11 — 10 Marks)',
        points: [
          ['Why Spiral Fits College ERP', 'An ERP spans 12+ interconnected modules (admissions, evaluations, library, remote teaching, analytics) with high technical, security, concurrency, and user-adoption risks — making iterative risk-driven spirals ideal.'],
          ['Quadrant 1 — Objective Setting', 'Define spiral-cycle objectives (e.g., Loop 1: Admissions, Leads & ID Cards; Loop 2: Curriculum, Timetables & Evaluations; Loop 3: Library, Sports & Remote Teaching; Loop 4: Analytics & Reports), constraints (academic calendar, budget, UGC/VTU compliance), and alternatives (build vs cloud SaaS integration).'],
          ['Quadrant 2 — Risk Assessment & Reduction', 'Identify & mitigate major ERP risks: (a) Admission peak traffic crash → load-test prototype; (b) Exam evaluation data breach → security audit & role-based access prototype; (c) Faculty resistance to UI → build clickable UI prototypes for timetables/remote teaching; (d) Timetable clash logic errors → run simulation benchmarks.'],
          ['Quadrant 3 — Development & Validation', 'Select risk-appropriate methods per module: Prototyping for student/faculty portals, Waterfall/formal validation for exam grading & fee ledger integrity. Code, unit-test, integrate modules, and validate with registrars, faculty, and students.'],
          ['Quadrant 4 — Planning Next Phase', 'Review completed ERP release with college management, collect user feedback from live admissions/classes, update risk register, and plan schedule & budget for the next spiral loop (e.g., Data Analytics & Sports module).']
        ]
      }
    ]
  },
  {
    id: 'ia1-q4',
    paper: 'IA-I Nov 2024',
    qno: 'Q4',
    module: 2,
    marks: '10M',
    bloom: 'L3',
    question: 'Build an IEEE Requirement Document (SRS) for Banking Application (mobile account access, transactions, check balance, payment history, mini statement — including all functional & non-functional requirements).',
    diagrams: ['m2-srs-users', 'm2-nfr-tree'],
    linkedTopic: 'm2-specification',
    answer: [
      {
        heading: 'IEEE / Sommerville SRS Document for Mobile Banking Application (Fig. 4.7 — 10 Marks)',
        table: {
          headers: ['SRS Chapter', 'Concrete Banking Application Specification'],
          rows: [
            ['1. Preface', 'Readership: Bank executives, developers, QA testers, security auditors. Version 1.0 — initial mobile banking release.'],
            ['2. Introduction', 'Enables retail customers to securely access bank accounts on smartphones for 24×7 fund transfers, balance inquiry, payment history, and mini statements, reducing branch congestion.'],
            ['3. Glossary', 'OTP (One-Time Password), NEFT/IMPS/UPI (inter-bank transfer protocols), MPIN (Mobile PIN), KYC, Core Banking System (CBS).'],
            ['4. User Requirements', 'Customers shall securely log in via biometric/MPIN, view real-time account balance, transfer funds, download mini statements (last 10 txns), and filter payment history by date.'],
            ['5. System Architecture', 'Client–Server / Layered architecture: Mobile App (UI) → API Gateway (TLS + Auth) → Banking Business Logic → Core Banking Database & Payment Clearing Gateway.'],
            ['6.1 System Functional Reqs', 'FR1: Multi-factor login (Customer ID + MPIN + OTP). FR2: Display real-time balance from CBS. FR3: Fund transfer (NEFT/IMPS/UPI) with beneficiary validation and instant SMS/email receipt. FR4: View/filter payment history (up to 12 months). FR5: Generate PDF mini statement (last 10 transactions).'],
            ['6.2 Non-Functional Reqs', 'Product: Response time < 2 sec; 99.95% availability; AES-256 + TLS 1.3 encryption; auto-logout after 3 min inactivity. Organizational: Built to bank OWASP security standards on Android/iOS. External: Comply with RBI 2FA guidelines, NPCI UPI rules, and Data Protection Act.'],
            ['7. System Models', 'Context model (App ↔ CBS ↔ SMS Gateway ↔ UPI/NEFT), Use Case diagram (Customer, Bank Admin), Sequence diagram for Fund Transfer.'],
            ['8. System Evolution', 'Planned future modules: fixed deposits, loan applications, credit card management, biometric passkeys.'],
            ['9–10. Appendices & Index', 'Supported Android/iOS OS versions, database tables (Users, Accounts, Transactions), and alphabetical index of requirements.']
          ]
        }
      }
    ]
  },
  {
    id: 'ia1-q5',
    paper: 'IA-I Nov 2024',
    qno: 'Q5',
    module: 2,
    marks: '10M',
    bloom: 'L3',
    question: 'Identify the Requirement Elicitation and Analysis Process for Hospital Management System (EHR, medical billing, appointment scheduling, facility, doctor availability, treatments).',
    diagrams: ['m2-elicitation'],
    linkedTopic: 'm2-elicitation',
    answer: [
      {
        heading: 'Four-Stage Elicitation & Analysis Applied to Hospital Management System (Draw Fig. 4.13 — 10 Marks)',
        points: [
          ['1. Requirements Discovery', 'Engage all hospital stakeholders: Doctors (EHR history, prescriptions, treatment plans), Receptionists (appointment scheduling, doctor availability calendars), Billing Staff (insurance claims, medical billing), Facility Managers (ward/ICU beds, lab equipment), and Patients. Use Open/Closed Interviews plus Ethnography (observing ER/OPD workflows to catch unspoken needs like emergency override access).'],
          ['2. Requirements Classification & Organization', 'Cluster discovered needs into coherent subsystems: (a) Electronic Health Records (EHR) Module; (b) Appointment & Doctor Availability Module; (c) Treatment & Pharmacy Module; (d) Medical Billing & Insurance Module; (e) Facility & Bed Management Module.'],
          ['3. Requirements Prioritization & Negotiation', 'Resolve conflicts (e.g., Doctors want fast 1-click EHR updates vs Compliance Officers requiring strict multi-step audit logs; Management wants rapid go-live). Prioritize critical Phase-1 core (EHR, Appointments, Billing) before Phase-2 analytics.'],
          ['4. Requirements Specification', 'Write agreed functional and non-functional requirements (e.g., strict patient data privacy, 24×7 availability, < 2s record retrieval) into the formal Hospital SRS and iterate back to Discovery if gaps arise.']
        ]
      }
    ]
  },
  {
    id: 'ia1-q6',
    paper: 'IA-I Nov 2024',
    qno: 'Q6',
    module: 2,
    marks: '10M',
    bloom: 'L3',
    question: 'Organize the Functional and Non-functional requirements for Library Management System and explain any four Review checks for the above application.',
    diagrams: ['m2-nfr-tree'],
    linkedTopic: 'm2-validation-mgmt',
    answer: [
      {
        heading: '1. Functional Requirements for Library Management System (3 Marks)',
        points: [
          ['Catalog & Search', 'Users shall search books by title, author, ISBN, or subject and view real-time shelf availability.'],
          ['Book Issue & Return', 'Librarians shall issue books using member ID + book barcode, record due dates, and process returns.'],
          ['Fine Calculation & Alerts', 'The system shall automatically calculate overdue fines (e.g., ₹2/day) and send due-date reminder emails/SMS.'],
          ['Reservation & Admin', 'Students can reserve checked-out books; Admin can add/remove books, register members, and generate usage reports.']
        ]
      },
      {
        heading: '2. Non-Functional Requirements Organized by Fig. 4.3 (3 Marks)',
        points: [
          ['Product Requirements', 'Performance: Search results within 2 seconds; Reliability: 99.5% uptime during college hours; Usability: Intuitive UI requiring < 15 min training; Security: Role-based access (Student vs Librarian vs Admin).'],
          ['Organizational Requirements', 'Operational: Compatible with existing college barcode scanners and student ID cards; Development: Follows institution DB backup standards (daily nightly backup).'],
          ['External Requirements', 'Privacy compliance protecting student borrowing histories; copyright/licensing compliance for e-journals.']
        ]
      },
      {
        heading: '3. Four Requirements Review (Validation) Checks Applied to Library System (4 Marks)',
        points: [
          ['1. Validity Check', 'Confirm all student, faculty, and librarian workflows (e.g., faculty getting longer loan periods than students) are accurately represented.'],
          ['2. Consistency Check', 'Catch contradictions — e.g., Req A stating "Max 3 books per student" vs Req B stating "Max 5 books per student."'],
          ['3. Completeness Check', 'Ensure exception cases are not missing — e.g., what happens if a book is lost, damaged, or returned with unpaid fines.'],
          ['4. Verifiability Check', 'Ensure every requirement is testable — replace "search must be fast" with "search shall return results in ≤ 2 seconds for 1,00,000 book records."']
        ]
      }
    ]
  },
  {
    id: 'ia1-q7',
    paper: 'IA-I Nov 2024',
    qno: 'Q7',
    module: 3,
    marks: '10M',
    bloom: 'L3',
    question: 'Define state transition diagram. Construct the state transition diagram for Microwave Oven.',
    diagrams: ['m3-microwave-state'],
    linkedTopic: 'm3-behavioral',
    answer: [
      {
        heading: '1. Definition of State Transition Diagram (2 Marks)',
        text: 'A state transition (state machine) diagram is an event-driven UML behavioral model that shows the finite states a system or object can be in, the events (stimuli) that trigger transitions from one state to another, and the actions executed within each state.'
      },
      {
        heading: '2. Microwave Oven State Diagram (Draw Fig. 5.16 — 5 Marks) & States/Stimuli Table (3 Marks)',
        table: {
          headers: ['State', 'Behavior / Action', 'Triggering Stimuli'],
          rows: [
            ['Waiting', 'Idle; displays current time.', 'Initial start / Cancel / Cooking complete'],
            ['Full Power / Half Power', 'Sets power to 600W or 300W; displays power level.', 'Full Power / Half Power buttons'],
            ['Set Time', 'Accepts numeric digits (self-loop on Number) & sets timer.', 'Timer button → Number keys'],
            ['Disabled', 'Safety state when door open; oven light on; "Not ready".', 'Door Open (from Set Time or Operation)'],
            ['Enabled', 'Door closed; ready to start; displays "Ready".', 'Door Closed (from Set Time or Disabled)'],
            ['Operation', 'Cooks food with countdown; sounds 5-sec buzzer at end.', 'Start button (from Enabled)']
          ]
        }
      }
    ]
  },
  {
    id: 'ia1-q8',
    paper: 'IA-I Nov 2024',
    qno: 'Q8',
    module: 4,
    marks: '10M',
    bloom: 'L3',
    question: 'Make use of the Sequence diagram to illustrate the data collection in weather station application.',
    diagrams: ['m4-ws-sequence'],
    linkedTopic: 'm4-oo-design',
    answer: [
      {
        heading: 'Sequence Diagram for Weather Station Data Collection (Draw Fig. 7.7 — 10 Marks)',
        points: [
          ['Participants (5 Lifelines)', 'Weather Information System (external actor), :SatComms, :WeatherStation, :Commslink, and :WeatherData.'],
          ['Step 1 — Request Report', 'Weather Information System sends request(report) to :SatComms, which returns an asynchronous acknowledge.'],
          ['Step 2 — Contact Station', ':SatComms forwards reportWeather() to :WeatherStation, which returns acknowledge.'],
          ['Step 3 — Fetch Summary', ':WeatherStation sends get(summary) to :Commslink.'],
          ['Step 4 — Compute Summary', ':Commslink invokes summarize() on :WeatherData to aggregate collected sensor readings (temperature, wind, pressure, rainfall).'],
          ['Step 5 — Return Summary', ':WeatherData returns summarized data to :Commslink, which returns it to :WeatherStation.'],
          ['Step 6 — Transmit & Reply', ':WeatherStation sends send(report) to :SatComms (acknowledged), and :SatComms delivers reply(report) to Weather Information System (acknowledged).']
        ]
      }
    ]
  },

  /* ===================== IA-II JAN 2025 ===================== */
  {
    id: 'ia2-q1a',
    paper: 'IA-II Jan 2025',
    qno: 'Q1a',
    module: 4,
    marks: '5M',
    bloom: 'L2',
    question: 'In many situations, you have to provide multiple displays of state information, such as a graphical display and a tabular display. Not all of these may be known when the information is specified. All alternative presentations should support interaction and, when the state is changed, all displays must be updated. Illustrate how Observer pattern can be used in this situation.',
    diagrams: ['m4-observer'],
    linkedTopic: 'm4-design-patterns',
    answer: [
      {
        heading: 'Applying the Observer Pattern to Graphical & Tabular Displays (Draw Fig. 7.12 — 5 Marks)',
        points: [
          ['Decoupling State from Presentation', 'The underlying data object acts as ConcreteSubject (inheriting Subject), storing the shared state (subjectState) and maintaining a dynamic list of observers via Attach(), Detach(), and Notify().'],
          ['Multiple Concrete Observers', 'GraphicalDisplay (e.g., BarChart / PieChart) and TabularDisplay implement ConcreteObserver (inheriting Observer) with their own Update() methods. New unknown future displays (e.g., TrendLineDisplay) simply implement Observer and call Attach() without modifying Subject.'],
          ['Automatic Synchronized Update Flow', 'When a user edits a value in the TabularDisplay, it updates ConcreteSubject\'s subjectState → ConcreteSubject calls Notify() → loops through every registered observer calling Update() → both GraphicalDisplay and TabularDisplay invoke subject -> GetState() and re-render the new state consistently.']
        ]
      }
    ]
  },
  {
    id: 'ia2-q3a',
    paper: 'IA-II Jan 2025',
    qno: 'Q3a',
    module: 4,
    marks: '5M',
    bloom: 'L2',
    question: 'Acceptance testing is an inherent part of custom systems development. Illustrate the acceptance testing process with a neat diagram.',
    diagrams: ['m4-acceptance'],
    linkedTopic: 'm4-release-user-testing',
    answer: [
      {
        heading: 'Six Stages of the Acceptance Testing Process (Draw Fig. 8.11 — 5 Marks)',
        points: [
          ['1. Define Acceptance Criteria (→ Test Criteria)', 'Customer and developer agree contractually on the conditions the delivered system must satisfy.'],
          ['2. Plan Acceptance Testing (→ Test Plan)', 'Specify schedule, budget, resources, test order, and testing risks.'],
          ['3. Derive Acceptance Tests (→ Tests)', 'Design test cases verifying both functional and non-functional requirements.'],
          ['4. Run Acceptance Tests (→ Test Results)', 'Execute tests with realistic customer data in the actual user environment.'],
          ['5. Negotiate Test Results (→ Testing Report)', 'Discuss discovered problems and agree whether the system is usable or needs fixes.'],
          ['6. Reject / Accept System', 'Accept for operational handover and payment, or Reject for rework and re-testing.']
        ]
      }
    ]
  },
  {
    id: 'ia2-q3b',
    paper: 'IA-II Jan 2025',
    qno: 'Q3b',
    module: 4,
    marks: '5M',
    bloom: 'L4',
    question: 'Compare and contrast plan driven development and Test Driven Development (TDD).',
    diagrams: [],
    linkedTopic: 'm4-tdd',
    answer: [
      {
        heading: 'Plan-Driven Development vs Test-Driven Development (5 Marks)',
        table: {
          headers: ['Aspect', 'Plan-Driven Development', 'Test-Driven Development (TDD)'],
          rows: [
            ['Workflow Order', 'Upfront full requirements → design → coding → testing afterwards.', 'Write failing automated test first → minimal code → pass → refactor.'],
            ['Granularity', 'Large planned phases and formal milestones.', 'Very small incremental functionality steps.'],
            ['Test Execution', 'Often manual or separate QA phase late in lifecycle.', 'Continuous automated unit & regression test suite on every change.'],
            ['Documentation', 'Extensive formal SRS, design, and test plan documents.', 'Automated tests act as living, executable system documentation.'],
            ['Change & Debugging', 'Late changes are costly; debugging spans large code blocks.', 'Easy to accommodate changes; failures localize instantly to recent lines.'],
            ['Best Suited For', 'Large, safety-critical, multi-team regulated projects.', 'Small-to-medium projects and rapid agile development.']
          ]
        }
      }
    ]
  },
  {
    id: 'ia2-q4a',
    paper: 'IA-II Jan 2025',
    qno: 'Q4a',
    module: 4,
    marks: '5M',
    bloom: 'L2',
    question: 'Illustrate the fundamental Test Driven Development (TDD) process with a neat diagram and list the advantages of TDD.',
    diagrams: ['m4-tdd'],
    linkedTopic: 'm4-tdd',
    answer: [
      {
        heading: '1. Five-Step TDD Process (Draw Fig. 8.9 — 3 Marks)',
        points: [
          ['1. Identify New Functionality', 'Pick a small increment implementable in a few lines of code.'],
          ['2. Write Test', 'Write an automated unit test specifying expected pass/fail behavior.'],
          ['3. Run Test', 'Run all tests; the new test intentionally fails initially.'],
          ['4. Implement & Refactor', 'Write minimal code to pass the test and clean up structure without changing behavior.'],
          ['5. Pass / Fail Loop', 'Re-run until all tests pass, then loop back to identify the next increment.']
        ]
      },
      {
        heading: '2. Four Advantages of TDD (2 Marks)',
        points: [
          ['Code Coverage', 'Every written code segment has an associated test executed immediately.'],
          ['Regression Testing', 'Automated test suite re-runs cheaply after every edit to catch regressions.'],
          ['Simplified Debugging', 'Small increments pinpoint new bugs directly to the latest lines written.'],
          ['System Documentation', 'Test cases act as executable specification documenting expected behavior.']
        ]
      }
    ]
  },
  {
    id: 'ia2-q4b',
    paper: 'IA-II Jan 2025',
    qno: 'Q4b',
    module: 4,
    marks: '5M',
    bloom: 'L4',
    question: 'A Hospital Management System focuses on testing a web application where users authenticate via a login page, and once authenticated, their data is stored in a relational database. Analyse different test cases for the Login page of this application.',
    diagrams: [],
    linkedTopic: 'm4-dev-testing',
    answer: [
      {
        heading: 'Test Case Analysis for Hospital Management System Login Page (5 Marks)',
        table: {
          headers: ['ID', 'Category', 'Input / Test Action', 'Expected Result (Auth & DB Check)'],
          rows: [
            ['TC1', 'Valid Login (Validation)', 'Valid registered username + correct password (Doctor/Nurse role).', 'Authenticated; redirected to role-specific dashboard; login timestamp logged in DB.'],
            ['TC2', 'Invalid Password (Defect)', 'Valid username + incorrect password.', 'Login denied with generic error ("Invalid credentials"); failed attempt count updated in DB.'],
            ['TC3', 'Unregistered User', 'Non-existent username + any password.', 'Login denied cleanly; no DB record created or exposed.'],
            ['TC4', 'Empty / Boundary Fields', 'Blank username and/or blank password; overly long strings (>255 chars).', 'Client & server validation blocks submission without crashing or DB truncation errors.'],
            ['TC5', 'Account Lockout (Security)', '5 consecutive invalid password attempts.', 'Account locked for cooldown window in DB; subsequent valid login blocked until unlocked.'],
            ['TC6', 'SQL Injection (Security)', 'Username: \' OR \'1\'=\'1\' --', 'Parameterized query rejects input safely; zero unauthorized DB access or error stack leak.'],
            ['TC7', 'Session & DB Retrieval', 'Successful login followed by profile/patient data view & Logout.', 'User record retrieved accurately from relational DB; post-logout Back button denies access.']
          ]
        }
      }
    ]
  },
  {
    id: 'ia2-q5a',
    paper: 'IA-II Jan 2025',
    qno: 'Q5a',
    module: 5,
    marks: '5M',
    bloom: 'L2',
    question: 'What is risk monitoring? How can risks be monitored? List a few examples of types of risks and their potential indicators.',
    diagrams: [],
    linkedTopic: 'm5-risk-management',
    answer: [
      {
        heading: '1. Risk Monitoring & How It Is Done (2 Marks)',
        text: 'Risk monitoring is the fourth stage of risk management involving continuous assessment of each identified key risk throughout the project to check whether its probability or seriousness has changed. Managers monitor risks by reviewing each major risk individually at every project progress review meeting, tracking early warning indicators, and updating mitigation/contingency plans.'
      },
      {
        heading: '2. Six Risk Types and Their Potential Indicators (Fig. 22.6 — 3 Marks)',
        table: {
          headers: ['Risk Type', 'Potential Indicators'],
          rows: [
            ['Technology', 'Late delivery of hardware/support software; many reported tech problems.'],
            ['People', 'Poor staff morale; poor team relationships; high staff turnover.'],
            ['Organizational', 'Organizational gossip; lack of action by senior management.'],
            ['Tools', 'Reluctance to use tools; complaints about CASE tools; requests for faster workstations.'],
            ['Requirements', 'Many requirements change requests; customer complaints.'],
            ['Estimation', 'Failure to meet agreed schedule; failure to clear reported defects.']
          ]
        }
      }
    ]
  },
  {
    id: 'ia2-q5b',
    paper: 'IA-II Jan 2025',
    qno: 'Q5b',
    module: 5,
    marks: '5M',
    bloom: 'L2',
    question: 'Software risk management is important because of the inherent uncertainties in software development. Outline the process of risk management and its stages with a neat diagram.',
    diagrams: ['m5-risk-process'],
    linkedTopic: 'm5-risk-management',
    answer: [
      {
        heading: 'Four Stages of the Risk Management Process (Draw Fig. 22.2 — 5 Marks)',
        points: [
          ['1. Risk Identification (→ List of Potential Risks)', 'Identify possible project, product, and business risks via team brainstorming and checklists.'],
          ['2. Risk Analysis (→ Prioritized Risk List)', 'Assess probability (Very Low to Very High) and seriousness (Insignificant to Catastrophic) to rank key risks.'],
          ['3. Risk Planning (→ Risk Avoidance & Contingency Plans)', 'Develop Avoidance strategies (reduce probability), Minimization strategies (reduce impact), and Contingency backup plans.'],
          ['4. Risk Monitoring (→ Risk Assessment)', 'Continuously monitor risk indicators during project reviews and loop back to Risk Analysis as conditions evolve.']
        ]
      }
    ]
  },
  {
    id: 'ia2-q6a',
    paper: 'IA-II Jan 2025',
    qno: 'Q6a',
    module: 5,
    marks: '5M',
    bloom: 'L2',
    question: 'Risk identification is the first stage of the risk management process. Discuss at least six possible risks that could arise in software projects.',
    diagrams: [],
    linkedTopic: 'm5-risk-management',
    answer: [
      {
        heading: 'Six Categories of Software Project Risks (Fig. 22.3 — 5 Marks)',
        table: {
          headers: ['Risk Category', 'Possible Project Risks & Examples'],
          rows: [
            ['1. Technology Risks', 'Underlying DB cannot process required TPS; reusable software components contain defects.'],
            ['2. People Risks', 'Impossible to recruit required skilled staff; key staff fall ill or resign at critical times; training unavailable.'],
            ['3. Organizational Risks', 'Management restructuring changes priorities; organizational financial problems force budget cuts.'],
            ['4. Tools Risks', 'Code generated by CASE tools is inefficient; development/testing tools fail to integrate smoothly.'],
            ['5. Requirements Risks', 'Frequent requirement changes force major design rework; customers fail to grasp change impact.'],
            ['6. Estimation Risks', 'Development time, defect-repair rate, or overall software size is underestimated.']
          ]
        }
      }
    ]
  },
  {
    id: 'ia2-q6b',
    paper: 'IA-II Jan 2025',
    qno: 'Q6b',
    module: 5,
    marks: '5M',
    bloom: 'L2',
    question: 'As a project manager, you need to motivate the people who work with you so that they will contribute to the best of their abilities. In practice, analyse how you would motivate and encourage team members to contribute to the broader goals of the team or the organization.',
    diagrams: ['m5-maslow'],
    linkedTopic: 'm5-people-teamwork',
    answer: [
      {
        heading: '1. Apply the Four People-Management Principles (1.5 Marks)',
        text: 'Practice Consistency (fair rewards without favoritism), Respect (value diverse strengths), Inclusion (listen to junior & senior ideas alike), and Honesty (communicate problems openly).'
      },
      {
        heading: '2. Satisfy Higher-Order Needs in Maslow\'s Hierarchy (Draw Fig. 22.7 — 2.5 Marks)',
        points: [
          ['Social Needs', 'Foster belonging via regular team discussions, pair/group activities, and open communication channels so individuals feel connected to team goals.'],
          ['Esteem Needs', 'Publicly recognize achievements during meetings, celebrate milestones, and ensure fair skill-based compensation.'],
          ['Self-Realization Needs', 'Give ownership of meaningful modules, assign challenging-yet-achievable technical work, and sponsor skill-development training.']
        ]
      },
      {
        heading: '3. Tailor Motivation to Personality Types (1 Mark)',
        text: 'Match incentives across Bass & Dunteman\'s three types: give technical challenges to Task-oriented members, clear growth/recognition paths to Self-oriented members, and collaborative/customer-facing roles to Interaction-oriented members.'
      }
    ]
  },
  {
    id: 'ia2-q7a',
    paper: 'IA-II Jan 2025',
    qno: 'Q7a',
    module: 5,
    marks: '4M',
    bloom: 'L2',
    question: 'Project planning is an iterative process that starts during startup and is regularly revised. Explain the project planning process with a neat diagram.',
    diagrams: ['m5-planning-process'],
    linkedTopic: 'm5-pricing-plandriven',
    answer: [
      {
        heading: 'Iterative Project Planning Process (Draw Fig. 23.3 — 4 Marks)',
        points: [
          ['1. Identify Inputs (Parallel)', 'Identify Constraints (budget, schedule), Identify Risks, and Define Milestones (progress checkpoints) & Deliverables (customer outputs).'],
          ['2. Define Project Schedule', 'Use «system» Project Planner to organize tasks, timelines, dependencies, and resources.'],
          ['3. Execute & Monitor', 'Team executes work (Do the Work) while manager concurrently runs Monitor Progress Against Plan.'],
          ['4. Progress Decisions (3 Outcomes)', '(a) No problems → continue if [unfinished] or end if [project finished]; (b) Minor problems & slippages → revise the Project Schedule; (c) Serious problems → Initiate Risk Mitigation Actions AND Replan Project.']
        ]
      }
    ]
  },
  {
    id: 'ia2-q7b',
    paper: 'IA-II Jan 2025',
    qno: 'Q7b',
    module: 5,
    marks: '6M',
    bloom: 'L3',
    question: 'For the 10-task table shown (T1–T10), draw the (i) Activity Bar chart and (ii) Staff allocation chart.',
    diagrams: ['m5-gantt-10task'],
    linkedTopic: 'm5-project-scheduling',
    answer: [
      {
        heading: '1. Start & Finish Day Computation (2 Marks)',
        table: {
          headers: ['Task', 'Duration', 'Dependencies', 'Start Day', 'Finish Day', 'Assigned Staff'],
          rows: [
            ['T1', '10 days', '—', 'Day 0', 'Day 10', 'Dev 1'],
            ['T2', '15 days', 'T1 (M1)', 'Day 10', 'Day 25', 'Dev 1'],
            ['T3', '15 days', 'T1 (M2)', 'Day 10', 'Day 25', 'Dev 2 (Parallel)'],
            ['T4', '7 days', 'T1, T2 (M3)', 'Day 25', 'Day 32', 'Dev 1'],
            ['T5', '20 days', 'T1 (M1)', 'Day 10', 'Day 30', 'Dev 3 (Parallel)'],
            ['T6', '5 days', 'T4, T5 (M4)', 'Day 32', 'Day 37', 'Dev 1'],
            ['T7', '4 days', 'T6 (M6)', 'Day 37', 'Day 41', 'Dev 1'],
            ['T8', '8 days', 'T7 (M5)', 'Day 41', 'Day 49', 'Dev 1'],
            ['T9', '10 days', 'T6, T8 (M7)', 'Day 49', 'Day 59', 'Dev 1'],
            ['T10', '12 days', 'T9 (M8)', 'Day 59', 'Day 71', 'Dev 1']
          ]
        }
      },
      {
        heading: '2. Summary (Draw Both Charts Above — 4 Marks)',
        text: 'Total Project Duration = 71 Days. Critical Path: T1 → T2 → T4 → T6 → T7 → T8 → T9 → T10 (10+15+7+5+4+8+10+12 = 71 days). Because T2, T3, and T5 execute concurrently starting Day 10, 3 developers suffice with zero scheduling conflicts.'
      }
    ]
  },
  {
    id: 'ia2-q8a',
    paper: 'IA-II Jan 2025',
    qno: 'Q8a',
    module: 5,
    marks: '4M',
    bloom: 'L2',
    question: 'In principle, the price of a software system is cost plus profit, but in practice it is not so simple. Discuss the factors affecting software pricing.',
    diagrams: [],
    linkedTopic: 'm5-pricing-plandriven',
    answer: [
      {
        heading: 'Five Factors Affecting Software Pricing (Fig. 23.1 — 4 Marks)',
        points: [
          ['1. Market Opportunity', 'Quote below cost to break into a new market segment and win future profitable projects (e.g., PharmaSoft).'],
          ['2. Cost Estimate Uncertainty', 'Add a contingency buffer above normal profit when development cost estimates are uncertain.'],
          ['3. Contractual Terms', 'Offer a lower price if the customer lets the developer retain source-code ownership for reuse.'],
          ['4. Requirements Volatility', 'Bid low initially to win the contract ("Pricing to Win"), then charge premium rates for later requirement changes.'],
          ['5. Financial Health', 'Firms under cash-flow pressure cut prices to win work and survive rather than maximize profit.']
        ]
      }
    ]
  },
  {
    id: 'ia2-q8b',
    paper: 'IA-II Jan 2025',
    qno: 'Q8b',
    module: 5,
    marks: '6M',
    bloom: 'L3',
    question: 'For the 12-task set shown (T1–T12 with Effort & Duration), design (i) Activity chart and (ii) Staff allocation vs. time chart considering 7 software developers working in the team.',
    diagrams: ['m5-gantt-12task', 'm5-staff-12task'],
    linkedTopic: 'm5-project-scheduling',
    answer: [
      {
        heading: 'Solution — Sommerville 12-Task Schedule & 7-Developer Allocation (Draw Fig. 23.6 & 23.7 — 6 Marks)',
        points: [
          ['(i) Activity Bar Chart (Fig. 23.6)', 'Convert days to weeks (5 working days = 1 week). Independent tasks T1 (W0–W2), T2 (W0–W3), T4 (W0–W2) start at Week 0; dependent tasks follow milestones M1–M8 up to T12 finishing at Week 12 (60 working days).'],
          ['(ii) Staff Allocation Chart for 7 Developers (Fig. 23.7)', 'Assign Jane, Ali, Geetha, Maya, Fred, Mary, and Hong to satisfy both durations and person-day effort without overload — e.g., T8 requires 75 person-days over 25 days (5 weeks), so 3 developers (Ali, Maya, Fred) work full-time in parallel from Week 2 to Week 7. Part-time assignments (T2 Geetha, T4 Fred, T5 Mary, T7 Hong, T9 Jane) are marked with a diagonal slash (＼).']
        ]
      }
    ]
  }
];
