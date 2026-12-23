/* BCS501 SEPM Study Guide — Module 2 Data (Syllabus 2026-27: Sections 4.1–4.6, 3.1, 3.2) */
window.SEPM = window.SEPM || {};
window.SEPM.modules = window.SEPM.modules || [];

window.SEPM.modules.push({
  number: 2,
  title: 'Requirements Engineering & Agile Development',
  hours: '8 Hours',
  textbook: 'Sommerville 10th Ed: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 3.1, 3.2',
  co: 'CO2: Apply requirements elicitation and agile methods to develop Software Requirements Specification (SRS) document.',
  syllabusText: 'Requirements Engineering: Functional and non-functional requirements, Requirements Engineering Processes, Requirements elicitation, Requirements specification, Requirements validation. Agile Software Development: Agile methods, Agile development techniques.',
  topics: [
    {
      id: 'm2-func-nonfunc',
      section: '4.1',
      title: 'Functional & Non-Functional Requirements + NFR Metrics',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q3a (5M)', 'SEE Feb 2025 Q4b (5M)', 'IA-I Nov 2024 Q4 (10M)', 'IA-I Nov 2024 Q6 (10M)'],
      definition: 'Functional requirements are statements of services the system should provide, how the system should react to particular inputs, and how it should behave in particular situations. Non-functional requirements are constraints on the services or functions offered by the system (how well it works).',
      diagrams: ['m2-nfr-tree'],
      blocks: [
        {
          heading: '1. Functional Requirements',
          points: [
            ['Definition & Scope', 'Describe WHAT the system should do (and sometimes explicitly what it should NOT do).'],
            ['Two Levels', '(1) User Functional Requirements — written in simple, abstract terms for customers/users (e.g., "Staff shall search appointments across clinics"); (2) System Functional Requirements — detailed technical specification of inputs, outputs, exceptions, and rules for developers.'],
            ['MHC-PMS Examples', '(a) A user shall be able to search the appointments lists for all clinics; (b) The system shall generate each day, for each clinic, a list of patients expected to attend; (c) Each staff member using the system shall be uniquely identified by an 8-digit employee number.'],
            ['Two Essential Qualities', '(1) Complete — all required services and functions are defined with nothing important missing; (2) Consistent — no requirements contradict each other.']
          ]
        },
        {
          heading: '2. Non-Functional Requirements (NFRs) & Why They Are Critical',
          points: [
            ['System-Wide Impact', 'NFRs (performance, security, reliability, usability, standards) usually apply to the entire system rather than a single feature. Failing a single NFR (e.g., safety or response time) can make the entire system unusable.'],
            ['Why NFRs Are Spread Across the System', '(1) They affect overall architecture (e.g., minimizing component communication for high performance); (2) A single NFR generates multiple functional requirements (e.g., a security NFR requires login, password verification, access control, and audit logging).']
          ]
        },
        {
          heading: '3. Three Classifications of NFRs (Fig. 4.3) with MHC-PMS Examples (Fig. 4.4)',
          table: {
            headers: ['Category', 'Origin & Sub-types', 'MHC-PMS Example (Fig. 4.4)'],
            rows: [
              ['1. Product Requirements', 'Specify how the delivered software must behave: Usability, Efficiency (Performance, Space), Dependability, Security.', 'The MHC-PMS shall be available to all clinics during normal working hours (Mon–Fri, 08.30–17.30). Downtime shall not exceed 5 seconds in any one day.'],
              ['2. Organizational Requirements', 'Derived from organizational policies and procedures: Environmental, Operational, Development (languages, standards, tools).', 'Users of the MHC-PMS system shall authenticate themselves using their health authority identity card.'],
              ['3. External Requirements', 'Derived from factors outside the system/organization: Regulatory, Ethical, Legislative (Accounting, Safety/Security laws).', 'The system shall implement patient privacy provisions as set out in HStan-03-2006-priv.']
            ]
          }
        },
        {
          heading: '4. Metrics for Specifying Measurable NFRs (Fig. 4.5)',
          intro: 'Vague goals like "the system should be fast or easy to use" cannot be verified. Non-functional requirements must be expressed quantitatively using measurable metrics:',
          table: {
            headers: ['Property', 'Quantitative Measure'],
            rows: [
              ['Speed', 'Processed transactions/second; User/event response time; Screen refresh time'],
              ['Size', 'Mbytes; Number of ROM chips'],
              ['Ease of use', 'Training time; Number of help frames'],
              ['Reliability', 'Mean time to failure (MTTF); Probability of unavailability; Rate of failure occurrence (ROCOF); Availability'],
              ['Robustness', 'Time to restart after failure; Percentage of events causing failure; Probability of data corruption on failure'],
              ['Portability', 'Percentage of target-dependent statements; Number of target systems']
            ]
          }
        }
      ],
      examTip: 'Whenever asked for Non-Functional Requirements (e.g., SEE Q3a E-Commerce or IA-I Q6 Library), ALWAYS draw Fig. 4.3 (the 3-branch NFR classification tree), organize your answer under Product, Organizational, and External headings, AND include measurable metrics (e.g., "< 2 sec response", "99.9% uptime")!'
    },
    {
      id: 'm2-re-process',
      section: '4.2',
      title: 'Requirements Engineering Process (Spiral View)',
      marks: '10 marks',
      pyqs: ['SEE Feb 2025 Q4a: Explain Requirements Engineering in detail (10M)'],
      definition: 'Requirements Engineering (RE) is the systematic process of establishing the services a customer requires from a system and the constraints under which it operates and is developed. In practice, RE is an iterative spiral process rather than a single linear pass.',
      diagrams: ['m2-re-spiral'],
      blocks: [
        {
          heading: '1. Spiral View of the RE Process (Fig. 4.12)',
          points: [
            ['Iterative Nature', 'RE activities — Requirements Elicitation, Requirements Specification, and Requirements Validation — are interleaved around a spiral starting at the center (Start) and moving outward as understanding deepens.'],
            ['Stage 1 — Start & Feasibility Study', 'Assess whether the proposed system is technically feasible, aligns with business goals, and fits budget/schedule constraints.'],
            ['Stage 2 — User & System Requirements Elicitation', 'Interview and observe stakeholders to discover business needs first, then user requirements, and finally detailed system requirements.'],
            ['Stage 3 — Progressive Specification', 'Requirements are refined across three expanding rings: Business Requirements Specification → User Requirements Specification → System Requirements Specification and Modeling.'],
            ['Stage 4 — Prototyping and Reviews (Validation)', 'Build quick prototypes to clarify ambiguous needs and hold formal requirements reviews to detect errors, conflicts, or omissions.'],
            ['Final Output — System Requirements Document (SRS)', 'Once validated, the complete, agreed requirements are compiled into the official System Requirements Document.']
          ]
        }
      ],
      examTip: 'For SEE Q4a (10M "Explain Requirements Engineering in detail"): Draw Fig. 4.12 (Spiral View), explain all 4 core activities (Feasibility Study, Elicitation & Analysis, Specification, Validation) plus Requirements Management briefly, and conclude with the SRS output.'
    },
    {
      id: 'm2-elicitation',
      section: '4.3',
      title: 'Requirements Elicitation & Analysis — Process, Interviewing & Ethnography',
      marks: '10 marks',
      pyqs: ['SEE Feb 2025 Q3c (10M)', 'IA-I Nov 2024 Q5: Hospital Management System (10M)'],
      definition: 'Requirements elicitation and analysis is the iterative process in which software engineers work with customers and end-users to discover the application domain, what services the system must provide, performance expectations, and operational constraints.',
      diagrams: ['m2-elicitation'],
      blocks: [
        {
          heading: '1. Four Iterative Activities of Elicitation & Analysis (Fig. 4.13)',
          points: [
            ['1. Requirements Discovery', 'Interact with stakeholders (users, managers, domain experts) through interviews, observation, and existing documentation to gather functional needs and constraints.'],
            ['2. Requirements Classification and Organization', 'Take unstructured collected requirements, group related requirements into coherent clusters, and organize them by subsystems/roles (e.g., Student, Faculty, Admin modules).'],
            ['3. Requirements Prioritization and Negotiation', 'Resolve conflicts when stakeholders demand competing features; rank requirements by business importance and reach compromise within budget/schedule.'],
            ['4. Requirements Specification', 'Document the agreed, prioritized requirements formally so they feed into the next spiral round or system design.'],
            ['Iterative Loop', 'Discovery → Classification → Prioritization & Negotiation → Specification → back to Discovery whenever gaps or new insights emerge.']
          ]
        },
        {
          heading: '2. Why Requirements Elicitation Is Difficult (5 Key Reasons)',
          points: [
            ['1. Stakeholders do not know exactly what they want', 'They often give vague ideas or request technically/financially unrealistic features.'],
            ['2. Domain terminology (Jargon)', 'Stakeholders express needs in their own domain terms that engineers may misinterpret without domain learning.'],
            ['3. Conflicting stakeholder needs', 'Different user groups have different priorities and conflicting requirements that must be reconciled.'],
            ['4. Organizational and political factors', 'Managers or staff may demand features to increase personal control or protect departmental influence.'],
            ['5. Dynamic environment & changing requirements', 'Business priorities, laws, and stakeholders change during the analysis process itself.']
          ]
        },
        {
          heading: '3. Technique 1 — Interviewing',
          points: [
            ['Closed Interviews', 'Stakeholders answer a predefined, fixed set of questions prepared in advance. Good for structured verification.'],
            ['Open Interviews', 'No predefined agenda; stakeholders freely discuss problems, workflows, and expectations with the engineering team.'],
            ['Difficulties Collecting Domain Knowledge', '(a) Technical Jargon — domain experts use specialized terms developers misunderstand; (b) Unspoken / Assumed (Tacit) Knowledge — tasks so routine that experts forget to mention them (e.g., a librarian forgetting to mention book cataloguing).'],
            ['Two Characteristics of Effective Interviewers', '(1) Open-Mindedness — avoid preconceptions, listen carefully, and accept unexpected ideas; (2) Ability to Encourage Discussion — prompt stakeholders with concrete questions, proposals, or prototypes rather than asking a blank "What do you want?"']
          ]
        },
        {
          heading: '4. Technique 2 — Ethnography (Observation-Based Technique)',
          points: [
            ['How It Works', 'A social scientist / analyst immerses themselves in the actual workplace, observes daily work practices, takes notes, and uncovers implicit social and organizational requirements that interviews miss.'],
            ['Type 1 — Requirements from Actual Working Practices', 'Reveals how people actually work versus official procedure manuals. Example (Air Traffic Control): Controllers temporarily switched off noisy conflict alerts during busy periods, revealing the need for smarter, less intrusive alerts.'],
            ['Type 2 — Requirements from Cooperation and Awareness', 'Reveals how team members depend on information from others. Example (Air Traffic Control): Controllers needed visibility of aircraft approaching from neighboring sectors to plan workload.'],
            ['Library Example', 'Observing a librarian reveals they manually check physical shelf availability before issuing books — an unspoken requirement discovered through ethnography.']
          ]
        }
      ],
      examTip: 'For SEE Q3c (10M) or IA-I Q5 (Hospital Management System, 10M): ALWAYS draw Fig. 4.13 (the 4-stage cyclic diagram), explain all 4 stages cleanly, list the 5 difficulties, and briefly cover Interviewing + Ethnography as elicitation techniques!'
    },
    {
      id: 'm2-specification',
      section: '4.4',
      title: 'Requirements Specification — Notations, Structured Specs, IEEE SRS & Use Cases',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q3b (5M)', 'IA-I Nov 2024 Q4: IEEE SRS for Banking App (10M)'],
      definition: 'Requirements specification is the process of writing down user and system requirements clearly, completely, and unambiguously in a Software Requirements Specification (SRS) document using natural language, structured templates, graphical models, or formal notations.',
      diagrams: ['m2-srs-users', 'm2-mhcpms-usecase'],
      blocks: [
        {
          heading: '1. User Requirements vs System Requirements',
          points: [
            ['User Requirements', 'High-level statements in simple natural language, tables, and diagrams understandable by non-technical customers/end-users. Focus on WHAT the system does, avoiding technical jargon or implementation details.'],
            ['System Requirements', 'Detailed technical descriptions serving as the starting point for design and as a contract between customer and developer.'],
            ['Why Design Info Is Sometimes Included', '(1) System architecture may be needed to structure complex requirements; (2) Interoperability with existing legacy systems imposes design constraints; (3) Safety/reliability standards may mandate a specific architecture.']
          ]
        },
        {
          heading: '2. Five Notations for Writing System Requirements (Fig. 4.8)',
          table: {
            headers: ['Notation', 'Description & Trade-offs'],
            rows: [
              ['1. Natural Language Sentences', 'Numbered sentences in plain language (each expressing one requirement). Universal and intuitive, but prone to ambiguity.'],
              ['2. Structured Natural Language', 'Written in natural language inside a standardized form/template where each field specifies one aspect of the requirement.'],
              ['3. Design Description Languages (PDL)', 'Programming-like syntax with abstract constructs defining an operational model. Rarely used today except for interface specifications.'],
              ['4. Graphical Notations', 'Graphical models supplemented by text annotations (e.g., UML Use Case and Sequence diagrams) to define functional requirements.'],
              ['5. Mathematical Specifications', 'Based on formal math (finite-state machines, sets). Unambiguous, but most customers cannot read or sign them off as a contract.']
            ]
          }
        },
        {
          heading: '3. Natural Language Specification (5 Guidelines) & Structured Specification (7 Elements)',
          points: [
            ['5 Guidelines for Natural Language', '(1) Invent and use a standard format for every requirement; (2) Use consistent language — "shall" for mandatory requirements, "should" for desirable/optional ones; (3) Use text highlighting (bold/italics/color) for key parts; (4) Avoid technical jargon and unexplained acronyms; (5) Include a Rationale explaining WHY the requirement is needed.'],
            ['7 Elements of a Structured Specification Template', '(1) Description of Function (what it does); (2) Inputs (data and source); (3) Outputs (result and destination); (4) Requires (other data/components needed); (5) Action (exact computation/operation); (6) Pre-condition & Post-condition (truth conditions before and after); (7) Side Effects (additional state updates, e.g., updating insulin dose log).']
          ]
        },
        {
          heading: '4. Structure of a Software Requirements Document / SRS (Fig. 4.6 & 4.7)',
          intro: 'Used by 5 stakeholder groups (System Customers, Managers, System Engineers, System Test Engineers, System Maintenance Engineers — Fig. 4.6). Standard IEEE / Sommerville SRS structure contains 10 chapters:',
          table: {
            headers: ['Chapter', 'Contents to Include in Exam'],
            rows: [
              ['1. Preface', 'Expected readership, version history, rationale for new version, and summary of changes.'],
              ['2. Introduction', 'Need for the system, brief description of functions, how it interacts with other systems and supports business/strategic goals.'],
              ['3. Glossary', 'Definitions of all technical and domain terms used; no assumptions about reader expertise.'],
              ['4. User Requirements Definition', 'Services provided to users and non-functional requirements written in natural language/diagrams plus product & process standards.'],
              ['5. System Architecture', 'High-level overview of anticipated architecture showing distribution of functions across modules and reused components.'],
              ['6. System Requirements Specification', 'Detailed functional and non-functional requirements plus interfaces to external systems.'],
              ['7. System Models', 'Graphical models (object/class models, data-flow models, sequence/state models) showing component and environment relationships.'],
              ['8. System Evolution', 'Fundamental assumptions on which the system is based and anticipated future changes (hardware evolution, changing user needs).'],
              ['9. Appendices', 'Detailed application-specific info: hardware minimum/optimal configs and logical database schemas.'],
              ['10. Index', 'Alphabetic index plus optional index of diagrams and index of functions.']
            ]
          }
        },
        {
          heading: '5. Use Cases in Requirements Specification (Fig. 4.15)',
          points: [
            ['Components', 'Actor (stick figure representing a user or external system), Use Case (oval representing one specific system function), and Connecting Line (association).'],
            ['MHC-PMS Example (Fig. 4.15)', 'Medical Receptionist (Register Patient, View Personal Info.), Nurse (View Record, Edit Record), Doctor (View Record, Edit Record, Setup Consultation, Generate Report), Manager (View Personal Info., Generate Report, Export Statistics).']
          ]
        }
      ],
      examTip: 'For SEE Q3b (5M "Notations for system requirements"): reproduce the exact 5-row table from Fig. 4.8. For IA-I Q4 (10M "Build IEEE SRS for Banking App"): list all 10 chapters from Fig. 4.7 populated with concrete Banking App details (functional + non-functional)!'
    },
    {
      id: 'm2-validation-mgmt',
      section: '4.5 & 4.6',
      title: 'Requirements Validation (Checks & Techniques) & Requirements Management',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q4c (5M)', 'IA-I Nov 2024 Q6: 4 Review Checks for Library System (10M)'],
      definition: 'Requirements validation is the process of checking that the documented requirements accurately define the system that the customer really wants. Requirements management is the process of tracking, controlling, and managing changing requirements throughout the project.',
      diagrams: ['m2-req-change'],
      blocks: [
        {
          heading: '1. Five Requirements Validation Checks (Review Checks)',
          table: {
            headers: ['Check', 'What It Verifies', 'Example'],
            rows: [
              ['1. Validity Check', 'Do the requirements truly reflect the actual needs of all user groups?', 'Checking that both students and librarians have their required book-search/issue functions covered.'],
              ['2. Consistency Check', 'Are there any contradictions or conflicts between requirements?', 'Conflict: Req 1 says "Password must be 8 chars" while Req 2 says "Password must be 12 chars."'],
              ['3. Completeness Check', 'Are all required functions, constraints, and error conditions included?', 'If login is specified, handling an invalid password or locked account must also be specified.'],
              ['4. Realism Check', 'Can the requirements actually be implemented within available technology, budget, and schedule?', 'Rejecting an unrealistically expensive AI feature on a low-budget, 2-month college project.'],
              ['5. Verifiability Check', 'Can each requirement be objectively tested to prove the delivered system meets it?', 'Replace vague "respond quickly" with verifiable "respond within 2 seconds."']
            ]
          }
        },
        {
          heading: '2. Three Requirements Validation Techniques',
          points: [
            ['1. Requirements Reviews', 'A team of customer and contractor reviewers systematically reads and analyzes the SRS to detect errors, omissions, and contradictions.'],
            ['2. Prototyping', 'An executable model (prototype) of the system is demonstrated to end-users and customers so they can experiment and confirm whether it meets their needs.'],
            ['3. Test-Case Generation', 'Deriving test cases directly from requirements before coding. If a test is difficult or impossible to design, the requirement is ambiguous or flawed.']
          ]
        },
        {
          heading: '3. Requirements Management & Why Requirements Change (Fig. 4.17)',
          points: [
            ['Why Requirements Evolve After Delivery', '(1) Business & technology environment changes (new hardware, integrations, new laws); (2) Customers (who pay) have different priorities from end-users (who operate it); (3) Diverse user communities have conflicting needs resulting in initial compromises that later evolve.'],
            ['Requirements Management Planning (4 Decisions)', '(1) Requirements Identification — unique ID per requirement (REQ-01, REQ-02); (2) Change Management Process — analyze impact, time, and cost before approval; (3) Traceability Policies — link REQ-01 → Design Module → Code → Test Case; (4) Tool Support — spreadsheets, databases, or dedicated RM tools providing Storage, Change Management, and Traceability Management (sometimes using NLP).']
          ]
        },
        {
          heading: '4. Three Stages of Requirements Change Management (Fig. 4.18)',
          points: [
            ['1. Problem Analysis and Change Specification', 'Receive identified problem/change request, verify it is valid and necessary, and refine or withdraw the request.'],
            ['2. Change Analysis and Costing', 'Assess impact on other requirements and system components via traceability; estimate cost, effort, and schedule impact; approve or reject.'],
            ['3. Change Implementation', 'If approved, update the modular SRS document, system design, and implementation to produce Revised Requirements.']
          ]
        }
      ],
      examTip: 'For SEE Q4c (5M) & IA-I Q6 (Review checks): Always list all 5 checks (Validity, Consistency, Completeness, Realism, Verifiability) with crisp examples + mention the 3 validation techniques (Reviews, Prototyping, Test-case generation) to guarantee full marks!'
    },
    {
      id: 'm2-agile',
      section: '3.1 & 3.2',
      title: 'Agile Software Development — Agile Methods, Plan-Driven vs Agile & Extreme Programming (XP)',
      marks: '8–10 marks',
      pyqs: ['Newly added to Module 2 in 2026–27 Syllabus (Sec 3.1 & 3.2) — High probability in 2026–27 exams!'],
      definition: 'Agile methods are flexible, incremental software development approaches introduced in the 1990s that focus on rapid delivery of working software, close customer collaboration, and embracing changing requirements over heavyweight upfront documentation.',
      diagrams: ['m2-plandriven-agile', 'm2-xp-cycle'],
      blocks: [
        {
          heading: '1. Five Principles of Agile Methods (Fig. 3.1)',
          table: {
            headers: ['Principle', 'Explanation'],
            rows: [
              ['1. Customer Involvement', 'Customers participate closely throughout development, providing/prioritizing new requirements and evaluating every iteration.'],
              ['2. Incremental Delivery', 'Software is developed and delivered in small increments; customers specify which features go into each increment.'],
              ['3. People, Not Process', 'Recognize and exploit team members\' skills; allow teams to develop their own ways of working without rigid prescriptive processes.'],
              ['4. Embrace Change', 'Expect requirements to change and design the system to accommodate change easily.'],
              ['5. Maintain Simplicity', 'Focus on simplicity in both the software and the development process; actively eliminate unnecessary complexity.']
            ]
          }
        },
        {
          heading: '2. Five Difficulties in Applying Agile Principles in Practice',
          points: [
            ['1. Limited Customer Involvement', 'Customers are often too busy with daily jobs to attend meetings and give continuous feedback.'],
            ['2. Teamwork & Personality Barriers', 'Close daily collaboration can be difficult for developers who prefer working independently.'],
            ['3. Prioritizing Changes', 'Multiple stakeholders have competing priorities, making it hard to agree which change comes first.'],
            ['4. Maintaining Simplicity Under Deadlines', 'Refactoring and keeping design clean takes time that teams often skip under schedule pressure.'],
            ['5. Organizational Culture', 'Large enterprises rely on formal contracts, rigid hierarchies, and heavy documentation that conflict with agile flexibility.']
          ]
        },
        {
          heading: '3. Plan-Driven vs Agile Development Techniques (Fig. 3.2)',
          table: {
            headers: ['Dimension', 'Plan-Driven Development', 'Agile Development'],
            rows: [
              ['Process Flow', 'Separate, sequential stages; full Requirements Specification completed before design/coding.', 'Requirements, design, and implementation are interleaved in continuous iterations.'],
              ['Handling Change', 'Requires formal Requirements Change Requests and updating earlier documents/plans.', 'Changes are welcomed and absorbed into the next iteration directly.'],
              ['Best Suited For', 'Large, complex, safety-critical systems with stable requirements (e.g., aircraft control).', 'Small-to-medium business/web apps with rapidly changing requirements (e.g., e-commerce).']
            ]
          }
        },
        {
          heading: '4. Extreme Programming (XP) — Release Cycle (Fig. 3.3) & 10 Practices (Fig. 3.4)',
          points: [
            ['XP Release Cycle (6 Steps — Fig. 3.3)', '(1) Select User Stories for this Release → (2) Break Down Stories to Tasks → (3) Plan Release → (4) Develop / Integrate / Test Software → (5) Release Software → (6) Evaluate System → loop back to step 1.'],
            ['10 XP Practices (Fig. 3.4)', '(1) Incremental planning (Story & Task cards); (2) Small releases (minimal valuable set first); (3) Simple design (just enough for current needs); (4) Test-first development (automated unit tests written before code); (5) Refactoring (continuous code cleanup); (6) Pair programming (two programmers, one workstation); (7) Collective ownership (anyone can improve any code); (8) Continuous integration (integrate immediately & pass all unit tests); (9) Sustainable pace (no excessive overtime); (10) On-site customer (full-time end-user representative on team).'],
            ['Pair Programming Advantages', '(1) Supports collective ownership & responsibility; (2) Acts as continuous informal code review catching bugs early at low cost; (3) Encourages refactoring because benefits are shared across the team.'],
            ['Four Key Features of Testing in XP', '(1) Test-first development (write failing test → code → pass → refactor, e.g., Fig. 3.7 Dose Checking test case); (2) Incremental test development from scenarios/stories; (3) User involvement in defining acceptance tests; (4) Automated testing frameworks (e.g., JUnit) for instant regression runs.'],
            ['Story Cards & Task Cards (Fig. 3.5 & 3.6)', 'Story Card captures a customer usage scenario (e.g., "Prescribing Medication" by Dr. Kate). Developers split it into concrete Task Cards: Task 1 (Change Dose), Task 2 (Formulary Selection), Task 3 (Dose Checking against safe min/max limits).']
          ]
        }
      ],
      examTip: 'Because Agile (Sec 3.1–3.2) was specifically moved into Module 2 in the 2026–27 syllabus, expect at least one 8–10M question on Agile Principles (Fig. 3.1), Plan-Driven vs Agile (Fig. 3.2), or Extreme Programming (Fig. 3.3 Release Cycle + Pair Programming + XP Testing)!'
    }
  ]
});
