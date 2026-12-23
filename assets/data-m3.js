/* BCS501 SEPM Study Guide — Module 3 Data (Syllabus 2026-27: Sections 5.1–5.4, 6.1–6.3) */
window.SEPM = window.SEPM || {};
window.SEPM.modules = window.SEPM.modules || [];

window.SEPM.modules.push({
  number: 3,
  title: 'System Models & Architectural Design',
  hours: '10 Hours',
  textbook: 'Sommerville 10th Ed: 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3',
  co: 'CO3: Analyze context, interaction, and behavioral models to ensure alignment with software architectural requirements.',
  syllabusText: 'System models: Context models, Interaction models, Structural Models, Behavioral Models; Architectural design: Architectural design decisions, Architectural views, Architectural Patterns.',
  topics: [
    {
      id: 'm3-context',
      section: '5.1',
      title: 'System Modeling Perspectives & Context Models',
      marks: '8–10 marks',
      pyqs: ['Core Module 3 (5.1) — UML Context & Activity Diagrams'],
      definition: 'System modeling is the process of developing abstract, simplified representations of a system from multiple perspectives (usually using UML). Context models specifically illustrate the operational context and system boundary — showing what lies inside the system and which external systems surround it.',
      diagrams: ['m3-mhcpms-context', 'm3-detention-activity'],
      blocks: [
        {
          heading: '1. Uses of System Models & Four Modeling Perspectives',
          points: [
            ['Models of Existing vs New Systems', 'Existing-system models (used in RE) clarify strengths and weaknesses of current workflows. New-system models explain proposed requirements to stakeholders, guide engineers during design, and can generate code in Model-Driven Engineering.'],
            ['1. External Perspective ("Where is the system?")', 'Models the context or environment of the system (e.g., Context diagram).'],
            ['2. Interaction Perspective ("How does it interact?")', 'Models interactions between the system and its environment, or between system components (e.g., Use Case & Sequence diagrams).'],
            ['3. Structural Perspective ("What is inside the system?")', 'Models the organization of the system or the structure of data it processes (e.g., Class diagrams).'],
            ['4. Behavioral Perspective ("How does it behave?")', 'Models the dynamic behavior of the system in response to data or events (e.g., Activity & State diagrams).'],
            ['Five Essential UML Diagrams', '(1) Activity Diagram (workflow steps); (2) Use Case Diagram (actors & tasks); (3) Sequence Diagram (step-by-step message order); (4) Class Diagram (classes & associations); (5) State Diagram (state transitions on events).']
          ]
        },
        {
          heading: '2. Context Models & System Boundaries (Fig. 5.1)',
          points: [
            ['Defining the System Boundary', 'Decides early what functionality is automated inside the system versus handled manually or by existing external systems — avoiding data duplication and controlling cost/scope.'],
            ['MHC-PMS Context Model (Fig. 5.1)', 'Central «system» MHC-PMS connects to 6 external systems: Patient Record System (general patient data), Appointments System, Admissions System, Prescription System, Management Reporting System, and HC Statistics System.'],
            ['Limitation of Architectural Context Models', 'They show WHAT systems interact, NOT HOW they communicate (data format, network protocol, or shared DB must be specified separately).']
          ]
        },
        {
          heading: '3. Process Model / UML Activity Diagram — Involuntary Detention (Fig. 5.2)',
          points: [
            ['Workflow Steps', 'Start → Confirm Detention Decision → (parallel) Inform Patient of Rights & Record Detention Decision in MHC-PMS → Decision [Dangerous] vs [Not Dangerous] → If Not Dangerous: Admit to Hospital (Admissions System); If Dangerous: Find Secure Place → [Available] Transfer to Secure Hospital OR [Not Available] Transfer to Police Station → (parallel) Inform Social Care, Inform Next of Kin, Update Register (MHC-PMS) → End.'],
            ['Key UML Activity Symbols', 'Filled circle (●) = Start; Double circle (◎) = End; Rounded rectangle = Activity; Arrow = Control flow; Diamond (◇) = Decision/Branch with [guard conditions]; Thick bar = Synchronization (Fork into parallel tasks / Join waiting for all tasks to finish).']
          ]
        }
      ],
      examTip: 'Always pair Context Models (Fig. 5.1) with the Involuntary Detention Process Model (Fig. 5.2) when explaining Section 5.1, and list the UML Activity Diagram symbols neatly!'
    },
    {
      id: 'm3-interaction',
      section: '5.2',
      title: 'Interaction Models — Use Case Modeling & Sequence Diagrams',
      marks: '10 marks',
      pyqs: ['SEE Feb 2025 Q6a (10M)', 'IA-I Nov 2024 Q8 (10M — see also M4 Fig 7.7)'],
      definition: 'Interaction modeling represents how users, external systems, or internal components communicate with each other. UML provides two primary interaction models: Use Case Diagrams (high-level actor-task overview) and Sequence Diagrams (detailed time-ordered message exchange).',
      diagrams: ['m3-usecase-receptionist', 'm3-seq-viewinfo', 'm3-seq-transfer'],
      blocks: [
        {
          heading: '1. Three Types of Interactions',
          points: [
            ['1. User ↔ System Interaction', 'Helps identify user requirements (e.g., Student → Login → System).'],
            ['2. System ↔ System Interaction', 'Highlights communication and interoperability issues (e.g., MHC-PMS ↔ PRS).'],
            ['3. Component ↔ Component Interaction', 'Helps evaluate whether proposed component structure delivers required performance and reliability.']
          ]
        },
        {
          heading: '2. Use Case Modeling (Fig. 5.3, 5.4 & 5.5)',
          points: [
            ['Transfer-Data Use Case (Fig. 5.3)', 'Medical Receptionist (initiating actor) — (Transfer Data oval) — Patient Record System (external system actor, also shown as a stick figure).'],
            ['Medical Receptionist Role (Fig. 5.5)', 'All 5 tasks performed by a receptionist: Register Patient, Unregister Patient, View Patient Info., Transfer Data, and Contact Patient.'],
            ['Tabular Use Case Description (Fig. 5.4)', 'Supplements the diagram with 6 standard fields: Actors (Medical receptionist, PRS), Description (transfer updated personal info or diagnosis/treatment summary), Data (personal info, treatment summary), Stimulus (user command), Response (confirmation PRS updated), Comments (security permissions required).']
          ]
        },
        {
          heading: '3. UML Sequence Diagrams (Fig. 5.6 & 5.7)',
          points: [
            ['Reading a Sequence Diagram', 'Actors and objects appear along the top with vertical dashed lifelines; time flows top-to-bottom; solid arrows are calls/messages; dashed arrows are return responses; rectangles on lifelines are activation bars; "Alt" box models alternative [guard] branches.'],
            ['View Patient Information (Fig. 5.6)', 'Medical Receptionist sends ViewInfo(PID) → P:PatientInfo → Report(Info, PID, UID) → D:MHCPMS-DB → Authorize(Info, UID) → AS:Authorization. Inside Alt box: [Authorization OK] returns Patient Info; [Authorization Fail] returns Error (No Access).'],
            ['Transfer Data to PRS (Fig. 5.7)', 'Receptionist directly sends Login() → PRS (returns OK). Inside Alt box: [SendInfo] updates full record via Authorization and Update(PID) → PRS; [SendSummary] calls Summarize(UID), authorizes, dynamically creates a new :Summary object, then sends Update(PID) → PRS. Finally Receptionist calls Logout() → PRS.']
          ]
        }
      ],
      examTip: 'For any Sequence Diagram question: clearly label (1) Actor stick figure, (2) Object boxes with colon notation (P: PatientInfo), (3) Vertical dashed lifelines, (4) Activation bars, (5) Solid call arrows + dashed return arrows, and (6) the Alt box with bracketed [conditions]!'
    },
    {
      id: 'm3-structural',
      section: '5.3',
      title: 'Structural Models — Class Diagrams, Generalization & Aggregation',
      marks: '8–10 marks',
      pyqs: ['SEE Feb 2025 Q6a: Object Diagram (10M)', 'Core Structural Modeling (5.3)'],
      definition: 'Structural models display the static organization of a system in terms of its components/classes and their relationships (Static models show design-time structure; Dynamic models show runtime organization).',
      diagrams: ['m3-class-mhcpms', 'm3-generalization-agg', 'm3-object-diag'],
      blocks: [
        {
          heading: '1. Class Diagrams, Associations & Multiplicity (Fig. 5.8, 5.9, 5.10)',
          points: [
            ['Class & 3 Compartments (Fig. 5.10)', 'A class is a blueprint for objects divided into 3 sections: Top = Class Name (Consultation), Middle = Attributes (Doctors, Date, Time, Clinic, Reason, Medication Prescribed, Treatment Prescribed, Voice Notes, Transcript), Bottom = Operations (New(), Prescribe(), RecordNotes(), Transcribe()).'],
            ['Association & Multiplicity (Fig. 5.8 & 5.9)', 'An association is a link between classes labeled with a name and multiplicity: 1 (exactly one, e.g., Patient 1 — 1 Patient Record), 1..* (one or more, e.g., Patient 1..* — Diagnosed-with — 1..* Condition), 1..4 (between 1 and 4, e.g., Hospital Doctor runs Consultations), * (zero or many).'],
            ['Object Diagram (Instance Snapshot)', 'Shows specific runtime object instances (underlined name : ClassName, e.g., c1 : Consultation) with actual attribute values (date = "3 Oct 2026") connected by links.']
          ]
        },
        {
          heading: '2. Generalization / Inheritance (Fig. 5.11 & 5.12)',
          points: [
            ['Definition ("IS-A" Relationship)', 'Grouping common attributes and operations of similar classes into a general superclass so changes are made in one place, reducing complexity and improving maintainability.'],
            ['UML Notation', 'A solid line with a hollow triangular arrowhead pointing UPWARD from subclass to superclass.'],
            ['MHC-PMS Doctor Hierarchy (Fig. 5.11 & 5.12)', 'Doctor (superclass: Name, Phone#, E-mail | Register(), De-Register()) generalizes Hospital Doctor (adds Staff#, Pager#) and General Practitioner (adds Practice, Address). Hospital Doctor further generalizes Consultant and Team Doctor (which generalizes Trainee Doctor and Qualified Doctor). Subclasses automatically inherit all superclass attributes and operations.']
          ]
        },
        {
          heading: '3. Aggregation (Fig. 5.13)',
          points: [
            ['Definition ("Whole–Part" / "HAS-A" Relationship)', 'Models how one composite object (the whole) is made up of other component objects (the parts).'],
            ['UML Notation & Example', 'A hollow diamond (◇) placed next to the WHOLE class. In Fig. 5.13, Patient Record (whole) has aggregation links to 1 Patient and 1..* Consultations (parts).']
          ]
        }
      ],
      examTip: 'Memorize the two exact UML arrowheads examiners check closely: Hollow Triangle (△) pointing to Superclass = Generalization (IS-A); Hollow Diamond (◇) attached to the Whole = Aggregation (HAS-A).'
    },
    {
      id: 'm3-behavioral',
      section: '5.4',
      title: 'Behavioral Models — Data-Driven & Event-Driven Modeling (Microwave State Diagram)',
      marks: '10 marks',
      pyqs: ['IA-I Nov 2024 Q7: Define & Construct State Transition Diagram for Microwave Oven (10M)'],
      definition: 'Behavioral models describe the dynamic behavior of a system as it executes — showing how the system responds to two types of stimuli: incoming Data (Data-Driven Modeling) or occurring Events (Event-Driven Modeling).',
      diagrams: ['m3-datadriven', 'm3-microwave-state'],
      blocks: [
        {
          heading: '1. Data-Driven Modeling (Fig. 5.14 & 5.15)',
          points: [
            ['Concept', 'Shows the sequence of processing actions performed as input data moves through the system to produce output (e.g., phone billing, payroll, insulin dose computation).'],
            ['Insulin Pump Data-Flow / Activity Model', 'Blood Sugar Sensor → Get Sensor Value → Sensor Data → Compute Sugar Level → Blood Sugar Level → Calculate Insulin Delivery → Insulin Requirement → Calculate Pump Commands → Pump Control Commands → Control Pump → Insulin Pump.'],
            ['Order Processing Sequence Model', 'Purchase Officer → :Order [Fillin(), Validate()] → Budget [Validation OK: Update(Amount)] → «datastore» Orders [Save()] → Supplier [Send()].'],
            ['Activity vs Sequence for Data Processing', 'Activity/data-flow models emphasize WHAT processing transformations occur; Sequence models emphasize WHICH objects perform each step and in what order.']
          ]
        },
        {
          heading: '2. Event-Driven Modeling & State Transition Diagrams (Fig. 5.16 & 5.17)',
          points: [
            ['Definition of State Transition Diagram', 'A UML state machine diagram showing the finite states of a system/object, the events (stimuli) that trigger transitions between states, and the actions ("Do:" / "Exit:") performed within each state. Essential for real-time systems (microwave, ATM, traffic lights, airbags).'],
            ['Microwave Oven States (Fig. 5.17)', '(1) Waiting — awaits input, displays current time; (2) Half Power — sets power to 300W, displays "Half power"; (3) Full Power — sets power to 600W, displays "Full power"; (4) Set Time — accepts numeric digits & stores cooking time; (5) Disabled — door open safety state, interior light on, displays "Not ready"; (6) Enabled — door closed, light off, displays "Ready"; (7) Operation — oven cooking, countdown timer, sounds buzzer for 5 sec on completion & returns to Waiting.'],
            ['Microwave Oven Stimuli / Events (Fig. 5.17)', 'Half power (button pressed), Full power (button pressed), Timer (timer button), Number (numeric key), Door open (door switch open), Door closed (door switch closed), Start (Start button), Cancel (Cancel button).']
          ]
        }
      ],
      examTip: 'For IA-I Q7 (Microwave Oven State Diagram, 10M): (1) Define State Transition Diagram in 2 lines, (2) Draw Fig. 5.16 cleanly with all 7 states, Start/End dots, Do:/Exit: actions, and labeled transitions, (3) Include the compact States & Stimuli table (Fig. 5.17) to guarantee 10/10!'
    },
    {
      id: 'm3-arch-decisions',
      section: '6.1',
      title: 'Architectural Design & Architectural Design Decisions',
      marks: '8–10 marks',
      pyqs: ['Core Module 3 (6.1) — High probability in 2026–27 exams'],
      definition: 'Architectural design is the first stage of software design that bridges requirements engineering and design by identifying the main structural components of a system and the relationships and communication mechanisms between them.',
      diagrams: ['m3-packing-robot'],
      blocks: [
        {
          heading: '1. Levels, Advantages & Uses of Architectural Design',
          points: [
            ['Two Levels of Architecture', '(1) Architecture in the Small — internal structure of a single program decomposed into modules (e.g., Login, Attendance, Marks); (2) Architecture in the Large — structure of complex enterprise systems integrating multiple distributed applications across computers/organizations (e.g., E-commerce + Bank Payment + Inventory + Delivery).'],
            ['Three Advantages of Explicit Architecture', '(1) Stakeholder Communication — high-level view understood by customers, managers, and developers; (2) System Analysis — allows early evaluation of whether NFRs (performance, reliability, maintainability) can be met; (3) Large-Scale Reuse — architectures can be reused across product lines with similar requirements.'],
            ['Two Uses of Architectural Models', '(1) Facilitating discussion about design (abstract, high-level box-and-line diagrams); (2) Documenting the designed architecture (detailed components, interfaces, and connections for maintenance).'],
            ['Packing Robot Control System (Fig. 6.1)', '7 components: Vision System (detects object) → Object Identification System → Packaging Selection System ↔ Packing System ↔ Arm & Gripper Controllers & Conveyor Controller.']
          ]
        },
        {
          heading: '2. Nine Fundamental Architectural Design Decisions',
          points: [
            ['1. Generic Application Architecture', 'Is there a generic domain architecture that can be reused as a template?'],
            ['2. System Distribution', 'How will the system be distributed across hardware cores, servers, or networks?'],
            ['3. Architectural Patterns / Styles', 'Which proven architectural pattern(s) (Layered, MVC, Client–Server, etc.) fit best?'],
            ['4. System Structure', 'What fundamental approach will be used to structure the overall system?'],
            ['5. Component Decomposition', 'How will structural components be decomposed into subcomponents?'],
            ['6. Component Control', 'What strategy controls execution and coordination among components?'],
            ['7. Non-Functional Requirements', 'How will the architecture achieve performance, security, safety, availability, and maintainability?'],
            ['8. Architectural Evaluation', 'How will the proposed architectural design be evaluated against requirements?'],
            ['9. Architectural Documentation', 'How should the architecture be documented and represented (views/diagrams)?']
          ]
        },
        {
          heading: '3. Impact of Non-Functional Requirements on Software Architecture',
          table: {
            headers: ['NFR', 'Architectural Design Strategy'],
            rows: [
              ['Performance', 'Localize critical operations into a small number of large-grain components on the same machine to minimize inter-component communication overhead.'],
              ['Security', 'Use a layered architecture placing the most critical/sensitive assets in the innermost layers with high-level security validation at outer layers.'],
              ['Safety', 'Localize all safety-critical operations into one or a small number of subsystems to simplify verification and enable safe shutdown on failure.'],
              ['Availability', 'Include redundant (backup) components and mechanisms to replace/update components without stopping the system.'],
              ['Maintainability', 'Use fine-grain, self-contained, replaceable components so changes to one component have minimal impact on others; separate data producers from consumers.']
            ]
          }
        }
      ],
      examTip: 'Always remember the contrast in the NFR-Architecture table: Performance favors FEW large-grain components (less communication), whereas Maintainability favors MANY small fine-grain components (easier replacement) — examiners love seeing that trade-off explained!'
    },
    {
      id: 'm3-arch-views',
      section: '6.2',
      title: 'Architectural Views — 4+1 View Model & Conceptual View',
      marks: '6–8 marks',
      pyqs: ['Core Module 3 (6.2) — Kruchten 4+1 View Model'],
      definition: 'Because no single diagram can capture all aspects of a complex software architecture, multiple architectural views are used — each representing the system from a distinct stakeholder perspective.',
      diagrams: ['m3-4plus1-views'],
      blocks: [
        {
          heading: '1. Kruchten\'s 4+1 View Model of Software Architecture',
          table: {
            headers: ['View', 'What It Shows', 'Primary Purpose & Example'],
            rows: [
              ['1. Logical View', 'Key abstractions in the system as objects or object classes and their relationships.', 'Maps functional requirements to system entities (e.g., Student, Teacher, Course classes).'],
              ['2. Process View', 'How the system is composed of interacting processes at runtime.', 'Evaluates non-functional characteristics like performance, concurrency, and availability (e.g., Login process ↔ Auth process).'],
              ['3. Development View', 'How software is decomposed into modules/components for implementation.', 'Used by programmers and managers to organize teams and codebases (e.g., Attendance team, Exam team).'],
              ['4. Physical View', 'System hardware and how software components are mapped/deployed onto processors and servers.', 'Used by system engineers for deployment planning (e.g., Web server + separate Database server).'],
              ['+1 Scenarios (Use Cases)', 'Core user interaction scenarios connecting all four views.', 'Unifies and validates the 4 views (e.g., Student logs in and views attendance).']
            ]
          }
        },
        {
          heading: '2. Conceptual View & Role of UML in Architecture',
          points: [
            ['Conceptual View', 'An abstract, high-level view identifying major system components and connections without programming details (e.g., Packing Robot Fig. 6.1). Uses: (1) Breaking down high-level requirements; (2) Identifying reusable components; (3) Supporting architectural decisions; (4) Communicating with non-technical stakeholders.'],
            ['Is UML Necessary for Architecture?', 'Not always — UML is tailored for detailed object-oriented design and can introduce unnecessary implementation clutter. Simple informal box-and-line diagrams are often more effective for high-level architectural communication.']
          ]
        }
      ],
      examTip: 'Draw the 4+1 View diagram with "+1 Scenarios (Use Cases)" in the center pointing to all 4 views (Logical, Process, Development, Physical), then present the clean 5-row table.'
    },
    {
      id: 'm3-arch-patterns',
      section: '6.3',
      title: 'Architectural Patterns — MVC, Layered, Repository, Client–Server & Pipe-and-Filter',
      marks: '10–12 marks',
      pyqs: ['Core Module 3 (6.3) — Guaranteed 10M exam question on 1 or 2 patterns!'],
      definition: 'An architectural pattern (formerly architectural style) is a stylized, proven, reusable description of good architectural practice that has been tested across different systems, including guidance on when to use it and its strengths and weaknesses.',
      diagrams: ['m3-mvc', 'm3-layered', 'm3-repository', 'm3-client-server', 'm3-pipe-filter'],
      blocks: [
        {
          heading: '1. Model–View–Controller (MVC) Pattern (Fig. 6.2, 6.3 & 6.4)',
          points: [
            ['Structure', 'Separates presentation and interaction from system data via 3 components: Model (manages application state/data & notifies View on changes), View (renders data & sends user events to Controller), Controller (maps user actions/HTTP requests to Model updates and selects View).'],
            ['When Used', 'When there are multiple ways to view and interact with the same data (e.g., table & bar chart for student attendance), or when future UI requirements are unknown (widely used in web apps — Fig. 6.4).'],
            ['Advantages', 'Data and presentation evolve independently; supports multiple synchronized views of the same data automatically.'],
            ['Disadvantages', 'Adds extra code and unnecessary complexity when the data model and interactions are very simple.']
          ]
        },
        {
          heading: '2. Layered Architecture (Fig. 6.6 & 6.7)',
          points: [
            ['Structure', 'Organizes the system into a hierarchy of layers where each layer provides services to the layer above and uses services from the layer below. Generic 4-layer (Fig. 6.6): (1) User Interface → (2) UI Management, Auth & Authorization → (3) Core Business Logic & Utilities → (4) System Support (OS, DB).'],
            ['LIBSYS Example (5 Layers — Fig. 6.7)', '(1) Web Browser Interface → (2) LIBSYS Login, Forms & Query Manager, Print Manager → (3) Distributed Search, Document Retrieval, Rights Manager, Accounting → (4) Library Index → (5) Library Databases DB1..DBn.'],
            ['When Used', 'Building new facilities atop existing systems, splitting work across independent teams, or enforcing multi-level security.'],
            ['Advantages & Disadvantages', 'Pros: Entire layers can be replaced if interfaces stay unchanged; incremental development; layered security. Cons: Clean separation is often hard; inner layers may need direct access; performance overhead as requests traverse multiple layers.']
          ]
        },
        {
          heading: '3. Repository Architecture (Fig. 6.9)',
          points: [
            ['Structure', 'All shared system data is held in a central repository (shared database); independent components access and update data solely through the repository without communicating directly with each other.'],
            ['IDE Example (Fig. 6.9)', 'Central Project Repository accessed by UML Editors, Code Generators, Java Editor, Python Editor, Design Translator, Design Analyser, and Report Generator.'],
            ['When Used', 'Data-intensive systems storing large volumes of long-lived data shared by many tools (MIS, CAD, IDEs), or event-triggered data updates.'],
            ['Advantages & Disadvantages', 'Pros: Components are independent; easy data sharing; centralized backup, security, and version control. Cons: Repository is a single point of failure; performance bottleneck; all tools must obey one agreed data model (hard to add incompatible tools); difficult to distribute without inconsistency.']
          ]
        },
        {
          heading: '4. Client–Server Architecture (Fig. 6.11)',
          points: [
            ['Structure', 'Distributed system composed of stand-alone Servers (providing services like print, file, video, web), Clients (requesting services), and a Network (Internet/LAN) connecting them.'],
            ['Film Library Example (Fig. 6.11)', 'Clients 1–4 connect over the Internet to 4 specialized servers: Catalogue Server (Library Catalogue), Video Server (Film Store), Picture Server (Photo Store), and Web Server (Film & Photo Info.).'],
            ['When Used', 'When users at multiple geographic locations need shared access to centralized data/services under variable load (banking, web portals, e-commerce).'],
            ['Advantages & Disadvantages', 'Pros: Distributed servers; shared services; servers upgradeable independently; no duplicated server logic on clients. Cons: Single point of failure per server; performance depends on network & server load; DoS security risks; management complexity across organizations.']
          ]
        },
        {
          heading: '5. Pipe and Filter Architecture',
          points: [
            ['Structure', 'Data flows through a sequential (or concurrent) pipeline of independent processing components called Filters, connected by Pipes where each filter\'s output becomes the next filter\'s input.'],
            ['Invoice Processing Example', 'Invoice Received → [Filter 1: Validate Invoice] → [Filter 2: Calculate Amount (cost + tax)] → [Filter 3: Generate Bill] → Final Processed Invoice.'],
            ['When Used', 'Data-processing and batch/transaction applications (billing systems, compilers, Unix pipelines).'],
            ['Advantages & Disadvantages', 'Pros: Easy to understand; high filter reusability; easy to insert new filters; supports sequential or concurrent execution. Cons: Requires a common agreed data format across filters; parsing/unparsing overhead slows performance; hard to reuse filters expecting incompatible formats.']
          ]
        }
      ],
      examTip: 'For ANY Architectural Pattern question (8–10M), ALWAYS write in Sommerville\'s exact 6-heading template: (1) Name & Definition, (2) Neat Diagram, (3) Working with Example, (4) When Used, (5) Advantages, (6) Disadvantages!'
    }
  ]
});
