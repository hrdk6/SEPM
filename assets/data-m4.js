/* BCS501 SEPM Study Guide — Module 4 Data (Syllabus 2026-27: Sections 7.1, 7.2, 8.1, 8.2, 8.3, 8.4) */
window.SEPM = window.SEPM || {};
window.SEPM.modules = window.SEPM.modules || [];

window.SEPM.modules.push({
  number: 4,
  title: 'Object-Oriented Design, Design Patterns & Software Testing',
  hours: '8 Hours',
  textbook: 'Sommerville 10th Ed: 7.1, 7.2, 8.1, 8.2, 8.3, 8.4',
  co: 'CO4: Use UML-based design and test-driven development to implement and validate software components.',
  syllabusText: 'Design and Implementation: Object-oriented design using UML (7.1, 7.2 — Design Patterns). Software Testing: Development testing, Test-driven development, Release testing, User testing.',
  topics: [
    {
      id: 'm4-oo-design',
      section: '7.1',
      title: 'Object-Oriented Design Using UML (Weather Station Case Study)',
      marks: '10 marks',
      pyqs: ['SEE Feb 2025 Q5a (10M)', 'IA-I Nov 2024 Q8: Weather Station Sequence Diagram (10M)'],
      definition: 'Object-oriented design is a design approach in which a software system is structured as a set of interacting objects — each encapsulating its own private state (data) and the operations (methods) that act on that data, modeled using the Unified Modeling Language (UML).',
      diagrams: ['m4-ws-context-usecase', 'm4-ws-arch', 'm4-ws-classes', 'm4-ws-sequence', 'm4-ws-state'],
      blocks: [
        {
          heading: '1. Six Characteristics of the Object-Oriented Approach',
          points: [
            ['1. Objects (Encapsulation of Data + Operations)', 'Each object combines its own data (attributes) and operations (methods). Example: Student object has Name, USN, marks and DisplayDetails(), CalculateGrade().'],
            ['2. Data Hiding (Information Hiding)', 'An object\'s internal state is private and cannot be accessed directly from outside; external components interact only through public operations.'],
            ['3. Classes and Relationships', 'Classes serve as blueprints defining attributes, operations, and relationships (association, generalization, aggregation); runtime objects are instantiated from classes.'],
            ['4. Easy to Modify (Loose Coupling)', 'Internal representation of one object can change without affecting other objects so long as its public interface stays unchanged.'],
            ['5. Natural Real-World Mapping', 'Objects directly mirror real-world entities (Student, WeatherStation, Barometer), making designs intuitive.'],
            ['6. Easier Maintenance & Reuse', 'Bundling related data and behavior improves understandability, fault isolation, and class reuse.']
          ]
        },
        {
          heading: '2. Five Steps of Object-Oriented Design Using UML (Applied to Weather Station)',
          points: [
            ['Step 1 — System Context & Interactions (Fig. 7.1 & 7.2)', 'Context Model (structural): Weather Station connects to Control System (1 to 1..n), Weather Information System (1 to 1..n), and Satellite (1 to 1..n). Use Case Model (dynamic): Weather Information System triggers Report Weather & Report Status; Control System triggers Restart, Shutdown, Reconfigure, Powersave, and Remote Control.'],
            ['Step 2 — Architectural Design (Fig. 7.4 & 7.5)', 'Divides Weather Station into 6 independent «subsystem» packages communicating via a common broadcast Communication Link: Fault Manager, Configuration Manager, Power Manager (top) and Communications, Data Collection, Instruments (bottom). Data Collection contains Transmitter, Receiver, and WeatherData.'],
            ['Step 3 — Object Class Identification (3 Methods & Fig. 7.6)', 'Methods: (a) Grammatical Analysis (nouns → classes/attributes, verbs → operations, e.g., "Doctor treats Patient"); (b) Real-World Entities (people, roles, hardware); (c) Scenario-Based Analysis (walk through usage scenarios). Yields 5 Weather Station classes: WeatherStation, WeatherData, Ground Thermometer, Anemometer, Barometer.'],
            ['Step 4 — Develop Design Models (Fig. 7.7 & 7.8)', 'Three key design models: (a) Subsystem Models (UML package diagrams); (b) Sequence Model (Fig. 7.7 — Weather Info System → :SatComms [request(report)] → :WeatherStation [reportWeather()] → :Commslink [get(summary)] → :WeatherData [summarize()] → returns report via send(report) & reply(report)); (c) State Machine Model (Fig. 7.8 — Shutdown, Configuring, Operation [Running, Testing, Transmitting, Summarizing, Collecting], Controlled).'],
            ['Step 5 — Interface Specification (Fig. 7.9)', 'Specifies public operations without exposing internal code. Weather Station defines two «interface» contracts: Reporting (weatherReport, statusReport) and Remote Control (startInstrument, stopInstrument, collectData, provideData).']
          ]
        }
      ],
      examTip: 'For SEE Q5a (10M "Discuss object orientation & characteristics"), write all 6 characteristics with Student example + the 5 steps of OO Design. For IA-I Q8 (Weather Station Sequence Diagram, 10M), draw Fig. 7.7 with all 5 lifelines and explain all 6 message steps!'
    },
    {
      id: 'm4-design-patterns',
      section: '7.2',
      title: 'Design Patterns — GoF Elements, Observer Pattern (UML) & Common Patterns',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q5b (10M)', 'IA-II Jan 2025 Q1a: Multiple Displays with Observer Pattern (5M)'],
      definition: 'A design pattern is a proven, reusable description of a solution to a recurring software design problem — not finished code, but an abstract template of classes, relationships, and responsibilities that can be adapted to different contexts. A Pattern Language is a collection of related patterns used together.',
      diagrams: ['m4-observer'],
      blocks: [
        {
          heading: '1. Four Essential Elements of a Design Pattern (Gang of Four / GoF)',
          table: {
            headers: ['Element', 'Description'],
            rows: [
              ['1. Name', 'A meaningful, standardized name that gives developers a shared design vocabulary (e.g., Observer, Façade).'],
              ['2. Problem', 'Describes the design problem and the conditions under which the pattern should be applied.'],
              ['3. Solution', 'Abstract description of the design elements (classes/objects), their relationships, responsibilities, and collaborations — a template, not concrete code.'],
              ['4. Consequences', 'Results, advantages, disadvantages, and trade-offs (space, time, flexibility) of applying the pattern.']
            ]
          }
        },
        {
          heading: '2. The Observer Design Pattern in Detail (Fig. 7.12)',
          points: [
            ['Intent & Problem', 'Separates the display/presentation of an object\'s state from the object itself. Used when one object\'s state changes and multiple dependent objects (e.g., graphical chart + tabular display, or YouTube channel → subscribers) must be notified and updated automatically without knowing how many displays exist in advance.'],
            ['1. Subject (Abstract)', 'Maintains a list of observers and defines Attach(Observer) to register, Detach(Observer) to remove, and Notify() which loops: "for All o in observers: o -> Update()".'],
            ['2. Observer (Abstract)', 'Defines the Update() interface called by Subject whenever its state changes.'],
            ['3. ConcreteSubject', 'Holds the real state data (subjectState) and provides GetState() returning subjectState.'],
            ['4. ConcreteObserver', 'Holds observerState and references ConcreteSubject; when Update() is invoked, it executes "observerState = subject -> GetState()" to refresh its own display.'],
            ['Consequences', 'Pros: Subject knows only the abstract Observer interface, so new displays (charts, tables) can be added dynamically without changing Subject. Cons: Many observers or frequent updates can cause performance overhead from cascading notifications.']
          ]
        },
        {
          heading: '3. Three Additional Common Design Patterns in Syllabus',
          table: {
            headers: ['Pattern', 'Problem Solved', 'Solution & Real-World Example'],
            rows: [
              ['Façade', 'Many related subsystems have overly complex, tangled interfaces.', 'Provides one single, unified, simple interface hiding subsystem complexity (e.g., one Hospital Portal interface coordinating 5 backend hospital systems).'],
              ['Iterator', 'Need a standard way to access elements of a collection sequentially without exposing its internal storage.', 'Exposes sequential traversal regardless of whether data is stored in an array, linked list, or tree (e.g., iterating through a Student List one by one).'],
              ['Decorator', 'Need to add new responsibilities to an object dynamically without modifying or subclassing its original class.', 'Wraps the base object with decorator layers at runtime (e.g., Basic Coffee wrapped with Milk → Sugar → Cream).']
            ]
          }
        }
      ],
      examTip: 'Observer Pattern (Fig. 7.12) was asked in BOTH IA-II Q1a and SEE Q5b! Memorize all 4 classes (Subject, Observer, ConcreteSubject, ConcreteObserver), the hollow diamond ◇ on Subject, the hollow generalization triangles ↑, AND the 3 UML note boxes!'
    },
    {
      id: 'm4-dev-testing',
      section: '8.1',
      title: 'Software Testing Fundamentals, V&V, Inspections & Development Testing',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q7b (5M)', 'SEE Feb 2025 Q7c (5M)', 'IA-II Jan 2025 Q4b: Login Test Cases (5M)'],
      definition: 'Software testing is the dynamic process of executing a program with artificial test data to demonstrate that it meets its requirements (Validation Testing) and to discover defects, crashes, or unintended behavior (Defect Testing).',
      diagrams: ['m4-testing-io', 'm4-test-process', 'm4-component-interfaces'],
      blocks: [
        {
          heading: '1. Goals & Stages of Software Testing + Input–Output Model (Fig. 8.1 & 8.3)',
          points: [
            ['Two Primary Goals of Testing', '(1) Validation Testing — demonstrate to developer and customer that software meets its requirements (at least one test per requirement for custom systems); (2) Defect Testing — discover inputs (Ie) that cause anomalous/incorrect behavior or outputs (Oe) revealing defects, crashes, or data corruption.'],
            ['Input–Output Testing Model (Fig. 8.1)', 'Input Test Data (containing subset Ie causing anomalous behavior) → System → Output Test Results (containing subset Oe revealing presence of defects).'],
            ['Verification vs Validation (V&V)', 'Verification ("Are we building the product right?") checks conformance to written functional/non-functional specifications. Validation ("Are we building the right product?") checks whether the software satisfies actual customer expectations and real-world usefulness. Remember Dijkstra\'s rule: Testing can show the presence of errors, NEVER their absence.'],
            ['Software Inspections vs Testing (Fig. 8.2)', 'Inspection is static V&V examining requirements, architecture, UML models, DB schemas, and source code without execution. Testing is dynamic V&V applied to executables/prototypes. Three advantages of inspections over testing: (1) Find multiple errors in one pass (errors don\'t mask each other); (2) Can inspect incomplete software without test harnesses; (3) Check broader quality issues (style, coding standards, inefficient algorithms, maintainability).'],
            ['Traditional Testing Process (Fig. 8.3)', '4 stages: Design Test Cases (→ Test Cases) → Prepare Test Data (→ Test Data) → Run Program with Test Data (→ Test Results) → Compare Results to Test Cases (→ Test Reports).'],
            ['Three Distinct Stages of Software Testing', '(1) Development Testing — performed by developers during construction to find bugs; (2) Release Testing — performed by a separate QA team on a complete version before release to check stakeholder requirements; (3) User Testing — performed by actual/potential users in their own environment.']
          ]
        },
        {
          heading: '2. Development Testing — Three Levels (Unit, Component, System)',
          points: [
            ['Testing vs Debugging', 'Testing discovers the presence of defects; Debugging locates the root cause and modifies code to fix them. Both occur iteratively during development.'],
            ['Level 1 — Unit Testing', 'Testing individual functions, methods, or object classes in isolation. For an Object Class, test 3 aspects: (a) All operations (e.g., deposit, withdraw, checkBalance); (b) All attributes (set & verify values); (c) All possible object states (e.g., Active, Frozen, Closed account). ATM Withdraw Example (Balance ₹5,000): TC1 ₹1,000 → Pass (₹4,000); TC2 ₹6,000 → Insufficient balance; TC3 ₹0 → Invalid; TC4 -₹500 → Invalid; TC5 ₹5,000 → Pass (₹0).'],
            ['Level 2 — Component Testing', 'Combining tested units into composite components (e.g., Attendance Component: Mark → Calculate % → Display) and focusing on testing the Component Interface.'],
            ['Level 3 — System Testing', 'Integrating newly developed, reused, and COTS components into the complete system (e.g., Login + Attendance + Examination + Report Generation) to check cross-component compatibility, data transfer, and emergent behavior.']
          ]
        },
        {
          heading: '3. Component Interfaces, Interface Errors & Interface Testing Guidelines',
          points: [
            ['4 Types of Component Interfaces', '(1) Parameter Interfaces — data/references passed as arguments, e.g., calculatePercentage(40, 50); (2) Shared Memory Interfaces — components read/write a common memory block (embedded systems, e.g., Temperature Sensor → Shared Memory → Processor); (3) Procedural Interfaces — component exposes callable methods hiding implementation (deposit(), withdraw()); (4) Message Passing Interfaces — client sends service request message and server returns response.'],
            ['3 Types of Interface Errors', '(1) Interface Misuse — wrong parameter type, wrong order, or wrong count (e.g., passing "Forty" instead of 40); (2) Interface Misunderstanding — wrong assumption about behavior (e.g., passing an unsorted array to binary search); (3) Timing Errors — producer and consumer run at different speeds in shared-memory/message systems, causing stale data reads.'],
            ['5 Guidelines for Interface Testing', '(1) Test extreme parameter values (min/max boundaries, e.g., 0 and 100); (2) Test with NULL pointers; (3) Deliberately cause component failure in procedural interfaces to verify error handling; (4) Perform stress testing on message-passing interfaces (e.g., 1,000 req/s on a 100 req/s server); (5) Vary component execution order in shared-memory interfaces to catch race/timing bugs.']
          ]
        }
      ],
      examTip: 'For SEE Q7b (5M "3 types of testing during development"): explain Unit Testing, Component Testing, and System Testing with clear Student Management / ATM examples. For SEE Q7c (5M "3 distinct goals/stages"): explain Validation & Defect testing goals clearly AND the 3 testing stages (Development, Release, User testing).'
    },
    {
      id: 'm4-tdd',
      section: '8.2',
      title: 'Test-Driven Development (TDD) — Process, Benefits & Plan-Driven Comparison',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q8a (10M)', 'IA-II Jan 2025 Q3b (5M)', 'IA-II Jan 2025 Q4a (5M)'],
      definition: 'Test-Driven Development (TDD) is an incremental software development approach in which testing and coding are interleaved — an automated test is written BEFORE the functional code for each small increment, and new functionality is added only after all existing tests pass.',
      diagrams: ['m4-tdd'],
      blocks: [
        {
          heading: '1. Five Steps of the TDD Process (Fig. 8.9)',
          points: [
            ['Step 1 — Identify New Functionality', 'Select a small increment of functionality implementable in a few lines of code (e.g., calculator addition 10 + 20 = 30).'],
            ['Step 2 — Write Test', 'Write an automated unit test case for that functionality that automatically reports Pass or Fail.'],
            ['Step 3 — Run Test', 'Execute the new test along with all previously passing tests. Initially it fails intentionally because the feature is not implemented yet.'],
            ['Step 4 — Implement Functionality and Refactor', 'Write the minimal code needed to pass the test, and refactor existing code to keep design clean without altering behavior; re-run all tests.'],
            ['Step 5 — Check Results (Pass / Fail Loop)', 'If any test Fails → modify code and re-run; if all tests Pass → move on to identify the next increment of functionality.']
          ]
        },
        {
          heading: '2. Four Major Benefits of TDD',
          table: {
            headers: ['Benefit', 'Explanation & Exam Example'],
            rows: [
              ['1. Code Coverage', 'Every newly written code segment has at least one associated test executed immediately, catching defects right away.'],
              ['2. Regression Testing', 'A comprehensive automated regression test suite grows incrementally and runs after every change — ensuring new features (e.g., multiplication) never break old ones (addition/subtraction) at low cost.'],
              ['3. Simplified Debugging', 'Because increments are tiny, if a test suddenly fails, the bug is almost certainly in the few lines just written or modified.'],
              ['4. System Documentation', 'The test suite itself serves as executable specification/documentation — reading add(10, 20) == 30 clearly shows expected behavior.']
            ]
          }
        },
        {
          heading: '3. Plan-Driven Development vs Test-Driven Development (TDD)',
          table: {
            headers: ['Criteria', 'Plan-Driven / Traditional Development', 'Test-Driven Development (TDD)'],
            rows: [
              ['Order of Activities', 'Write complete requirements, design, and code first; test afterwards.', 'Write automated test case first, then write minimal code to pass it.'],
              ['Development Style', 'Sequential phases; large chunks implemented before testing.', 'Small increments with coding, testing, and refactoring tightly interleaved.'],
              ['Regression Testing', 'Often manual, slow, and expensive after changes.', 'Automated test suite re-runs cheaply on every increment.'],
              ['Documentation', 'Heavy formal documents (SRS, design docs, test plans).', 'Test cases themselves serve as living, executable documentation.'],
              ['Best Suited For', 'Large, safety-critical or legacy systems with rigid specs.', 'Small-to-medium new software projects (note: system testing is still needed, and TDD struggles with multi-threaded/legacy code).']
            ]
          }
        }
      ],
      examTip: 'TDD appeared in IA-II Q3b, IA-II Q4a, AND SEE Q8a (10M)! Always draw Fig. 8.9 (Identify → Write Test → Run Test → Fail/Implement & Refactor loop → Pass loop), walk through a quick Calculator example, list all 4 Benefits (Code Coverage, Regression Testing, Simplified Debugging, System Documentation), and mention 2 limitations (multi-threaded & legacy systems).'
    },
    {
      id: 'm4-release-user-testing',
      section: '8.3 & 8.4',
      title: 'Release Testing (Requirements, Scenario, Performance) & User Testing (Alpha, Beta, Acceptance)',
      marks: '10 marks',
      pyqs: ['SEE Feb 2025 Q7a (10M)', 'IA-II Jan 2025 Q3a (5M)'],
      definition: 'Release testing tests a complete, deployable version of software by an independent testing team to validate stakeholder requirements before release. User testing involves actual customers or end-users testing the system in real working conditions to decide usability and contract acceptance.',
      diagrams: ['m4-acceptance'],
      blocks: [
        {
          heading: '1. Release Testing vs Development System Testing',
          table: {
            headers: ['Dimension', 'System Testing (Development)', 'Release Testing'],
            rows: [
              ['Who Performs It?', 'Development team', 'Separate, independent testing team'],
              ['Primary Focus', 'Finding bugs (Defect testing)', 'Checking stakeholder requirements (Validation testing)'],
              ['Approach', 'Often white-box + black-box', 'Black-box / Functional testing from specifications'],
              ['When Performed', 'During development', 'Before releasing complete version to customers']
            ]
          }
        },
        {
          heading: '2. Three Release Testing Techniques (Sec 8.3)',
          points: [
            ['1. Requirements-Based Testing', 'Systematically derives one or more test cases for every written requirement (e.g., Requirement "Marks must be 0–100" → test valid 80 and invalid 110) to validate conformance.'],
            ['2. Scenario Testing', 'Tests multiple integrated features using realistic user stories. Good scenarios are Realistic, Credible, Complex, Important, and Easy to Evaluate. MHC-PMS Home-Visit Scenario tests 7 features together: Authentication, Download/Upload, Home Visit Scheduling, Encryption/Decryption, Record Retrieval/Modification, Drugs Database, and Call Prompting.'],
            ['3. Performance Testing & Stress Testing', 'Uses an Operational Profile mirroring real transaction mix (e.g., 90% Type A, 5% Type B, 5% C/D/E) and gradually increases load. Stress Testing pushes load beyond maximum design capacity (e.g., 400–500 TPS on a 300 TPS system) with two goals: (a) Check Failure Behavior — verify fail-soft graceful degradation without data corruption; (b) Discover Hidden Defects appearing only under extreme overload.']
          ]
        },
        {
          heading: '3. Three Types of User Testing (Sec 8.4)',
          points: [
            ['a) Alpha Testing', 'Users test the software at the developer\'s site working alongside developers. Uncovers hidden practical issues early, creates realistic test cases, reduces business risk, and is common in shrink-wrapped products and Agile/XP.'],
            ['b) Beta Testing', 'An early release is distributed to selected external users ("early adopters") or the public to test in their own diverse real-world hardware/OS/network environments. Ideal for generic products; also provides marketing awareness.'],
            ['c) Acceptance Testing', 'Used in custom software development — customers formally test the delivered system using real operational data to decide whether to accept the system (triggering contract payment) or reject it for fixes.']
          ]
        },
        {
          heading: '4. Six Stages of the Acceptance Testing Process (Fig. 8.11)',
          points: [
            ['Stage 1 — Define Acceptance Criteria', 'Customer and developer agree on measurable contract conditions for acceptance → produces Test Criteria.'],
            ['Stage 2 — Plan Acceptance Testing', 'Decide schedule, budget, resources, test order, and risk mitigation → produces Test Plan.'],
            ['Stage 3 — Derive Acceptance Tests', 'Design functional and non-functional (performance, reliability) test cases from criteria → produces Tests.'],
            ['Stage 4 — Run Acceptance Tests', 'Execute agreed tests (ideally in customer\'s actual environment after training users) → produces Test Results.'],
            ['Stage 5 — Negotiate Test Results', 'Customer and developer discuss discovered flaws, decide whether the system is usable despite minor issues, and agree on fix plans → produces Testing Report.'],
            ['Stage 6 — Reject / Accept System', 'Formal decision: Accept and hand over for operational deployment (and payment), or Reject so developers fix defects and re-test.']
          ]
        }
      ],
      examTip: 'For SEE Q7a (10M) & IA-II Q3a (5M): Always state all 3 user testing types (Alpha, Beta, Acceptance), draw Fig. 8.11 cleanly with BOTH the 6 bottom ovals AND the 5 top artifact boxes (Test Criteria, Test Plan, Tests, Test Results, Testing Report), and explain each stage in 2 crisp bullets!'
    }
  ]
});
