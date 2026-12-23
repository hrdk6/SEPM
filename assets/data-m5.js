/* BCS501 SEPM Study Guide — Module 5 Data (Syllabus 2026-27: Sections 22.1, 22.2, 22.3, 23.1, 23.2, 23.3) */
window.SEPM = window.SEPM || {};
window.SEPM.modules = window.SEPM.modules || [];

window.SEPM.modules.push({
  number: 5,
  title: 'Project Management & Project Planning',
  hours: '8 Hours',
  textbook: 'Sommerville 10th Ed: 22.1, 22.2, 22.3, 23.1, 23.2, 23.3',
  co: 'CO5: Infer risk management and project scheduling practices to optimize software project outcomes.',
  syllabusText: 'Project management: Risk management, Managing people, Teamwork. Project planning: Software pricing, Plan-driven development, Project scheduling.',
  topics: [
    {
      id: 'm5-risk-management',
      section: '22.1',
      title: 'Software Project Management & Risk Management (4 Stages, Checklists & Monitoring)',
      marks: '5–10 marks',
      pyqs: ['SEE Feb 2025 Q10a (10M)', 'IA-II Jan 2025 Q5a (5M)', 'IA-II Jan 2025 Q5b (5M)', 'IA-II Jan 2025 Q6a (5M)'],
      definition: 'Software project management plans, organizes, and controls development so quality software is delivered on time and within budget. Risk management is the proactive process of anticipating unwanted future events (risks) that could threaten the schedule, product quality, or business, and planning actions to avoid or minimize them.',
      diagrams: ['m5-risk-process'],
      blocks: [
        {
          heading: '1. Goals & Three Challenges of Software Project Management',
          points: [
            ['Four Main Goals', '(1) Timely Delivery; (2) Budget Management; (3) Customer Satisfaction (quality meeting requirements); (4) Team Management (motivated, coordinated team).'],
            ['Three Unique Challenges of Software PM', '(1) The Product Is Intangible — software cannot be seen or touched like a building, so progress relies on reports/demos; (2) Large Projects Are One-Off — unique problems where past experience may not directly apply; (3) Variable Organization-Specific Processes — every company uses different methodologies (Waterfall vs Agile), making problems hard to predict.']
          ]
        },
        {
          heading: '2. Three Risk Categories (Fig. 22.1)',
          table: {
            headers: ['Category', 'What It Affects', 'Sommerville Examples (Fig. 22.1)'],
            rows: [
              ['Project Risks', 'Schedule, budget, or resources', 'Staff turnover (experienced staff leave), Management change, Hardware unavailability, Specification delays, Size underestimate.'],
              ['Product Risks', 'Quality or performance of software', 'CASE tool underperformance, Requirements change, Specification delays, Size underestimate.'],
              ['Business Risks', 'Organization\'s market, sales, or profit', 'Technology change (underlying tech superseded), Product competition (rival releases better product first).']
            ]
          }
        },
        {
          heading: '3. Four-Stage Risk Management Process (Fig. 22.2)',
          points: [
            ['Stage 1 — Risk Identification (Output: List of Potential Risks)', 'Performed via team brainstorming and manager\'s experience using a 6-category risk checklist (Fig. 22.3): (1) Technology risks (slow DB, defective reusable components); (2) People risks (cannot recruit skilled staff, key staff illness, lack of training); (3) Organizational risks (restructuring, budget cuts); (4) Tools risks (inefficient generated code, incompatible tools); (5) Requirements risks (changes forcing major rework, customer misunderstands impact); (6) Estimation risks (time, defect-repair rate, or software size underestimated).'],
            ['Stage 2 — Risk Analysis / Evaluation (Output: Prioritized Risk List — Fig. 22.4)', 'Assess every risk on two scales using judgment & past experience: (a) Probability — Very Low (<10%), Low (10–25%), Moderate (25–50%), High (50–75%), Very High (>75%); (b) Effects — Catastrophic (complete project failure), Serious (major delays), Tolerable (manageable delays), Insignificant (minimal impact). Example: "Cannot recruit skilled staff" → High probability, Catastrophic effect → Top priority!'],
            ['Stage 3 — Risk Planning (Output: Risk Avoidance & Contingency Plans — Fig. 22.5)', 'Three strategies: (1) Avoidance Strategies — lower probability (e.g., buy reliable components, alert customer early); (2) Minimization Strategies — lower impact if it happens (e.g., cross-train team overlap so staff illness doesn\'t stall work); (3) Contingency Plans — backup recovery plans if the risk strikes (e.g., prepare senior-management briefing defending budget against financial cuts).'],
            ['Stage 4 — Risk Monitoring (Output: Risk Assessment — Fig. 22.6)', 'Regularly reassess each key risk during management reviews to see whether its probability or effect has changed, watching early warning indicators (table below) and updating plans continuously.']
          ]
        },
        {
          heading: '4. Six Risk Types and Their Potential Indicators (Fig. 22.6)',
          table: {
            headers: ['Risk Type', 'Potential Early Indicators (Monitored in Reviews)'],
            rows: [
              ['Technology', 'Late delivery of hardware or support software; many reported technology problems.'],
              ['People', 'Poor staff morale; poor relationships amongst team members; high staff turnover.'],
              ['Organizational', 'Organizational gossip; lack of action by senior management.'],
              ['Tools', 'Reluctance by team members to use tools; complaints about CASE tools; demands for higher-powered workstations.'],
              ['Requirements', 'Many requirements change requests; customer complaints.'],
              ['Estimation', 'Failure to meet agreed schedule; failure to clear reported defects.']
            ]
          }
        }
      ],
      examTip: 'Risk Management was asked FOUR times across IA-II & SEE (Q5a, Q5b, Q6a, Q10a)! Always draw Fig. 22.2 (4 ovals + 4 output boxes + feedback loop), memorize all 6 checklist types (Technology, People, Organizational, Tools, Requirements, Estimation), and know both the Probability/Effect scales and the Indicators table (Fig. 22.6)!'
    },
    {
      id: 'm5-people-teamwork',
      section: '22.2 & 22.3',
      title: 'Managing People, Motivation (Maslow & Personality Types) & Teamwork',
      marks: '5–8 marks',
      pyqs: ['SEE Feb 2025 Q9a (8M)', 'IA-II Jan 2025 Q6b: Motivating Team Members (5M)'],
      definition: 'Managing people involves creating a positive, fair, and motivating work environment where software engineers perform to the best of their abilities. Effective teamwork requires organizing small cohesive groups (≤10 members) with a balanced mix of technical skills, experience, and personality types.',
      diagrams: ['m5-maslow'],
      blocks: [
        {
          heading: '1. Four Critical Factors in Managing People (Sec 22.2)',
          points: [
            ['1. Consistency', 'Treat every team member fairly and reward contributions without favoritism so nobody feels undervalued.'],
            ['2. Respect', 'Respect individual differences in skills and strengths, giving both senior and junior members room to contribute.'],
            ['3. Inclusion', 'Listen actively to all suggestions — including junior developers — so everyone feels involved in decisions.'],
            ['4. Honesty', 'Be transparent about schedules, setbacks, and personal technical limits; admit gaps and seek help openly.']
          ]
        },
        {
          heading: '2. Motivating People — Maslow\'s Hierarchy of Needs (Fig. 22.7)',
          points: [
            ['Five Levels (Bottom to Top)', '(1) Physiological Needs (food, water, rest); (2) Safety Needs (job security, safe workplace); (3) Social Needs (belonging, teamwork, friendship); (4) Esteem Needs (respect, appreciation, recognition); (5) Self-Realization Needs (personal growth, learning, achieving full potential).'],
            ['How Software Project Managers Motivate Staff (Top 3 Levels)', 'Basic physiological & safety needs are normally met by employment; managers focus on: (a) Social Needs — arrange team meetings, group activities, and informal collaboration; (b) Esteem Needs — publicly recognize achievements and provide fair skill-based pay; (c) Self-Realization Needs — delegate ownership, assign challenging-but-achievable work, and fund training (e.g., AI/ML courses).']
          ]
        },
        {
          heading: '3. Individual Characteristics (Personality Types) & Balanced Teams (Bass & Dunteman)',
          table: {
            headers: ['Personality Type', 'What Motivates Them', 'Contribution to a Balanced Team'],
            rows: [
              ['1. Task-Oriented', 'The intellectual challenge of the work itself and solving hard technical problems.', 'Solves complex technical/architectural problems and maintains technical depth.'],
              ['2. Self-Oriented', 'Personal achievement, recognition, and career advancement (not necessarily selfish).', 'Drives work forward toward timely completion and concrete deliverables.'],
              ['3. Interaction-Oriented', 'Working with people, collaboration, communication, and customer engagement.', 'Improves team cohesion, smooths communication, and resolves interpersonal conflicts.']
            ]
          }
        },
        {
          heading: '4. Teamwork — Group Cohesiveness, Organization & Communication (Sec 22.3)',
          points: [
            ['Group Size & Three Factors Affecting Teamwork', 'Ideally keep software groups to ≤ 10 members for smooth communication. Three major factors: (1) People in the group (balanced skills & personalities where team goals override individual goals); (2) Group organization (clear roles & leadership); (3) Group communication (effective information flow).'],
            ['Group Cohesiveness — 4 Benefits & How to Build It', 'Benefits: (1) Team collectively sets & enforces quality standards; (2) Mutual learning & peer support; (3) Knowledge sharing (if someone leaves, others continue smoothly); (4) Continuous collective improvement & refactoring. Build it via team-building/social events, regular informal meetings, open idea sharing, and building mutual trust.'],
            ['Group Organization (5 Key Manager Decisions)', 'Decide: (1) Technical leadership; (2) Technical decision-making authority; (3) Customer/management interaction; (4) Remote collaboration strategy; (5) Knowledge sharing without information overload.'],
            ['Group Communications (5 Influencing Factors)', '(1) Group size (smaller groups communicate far easier); (2) Group structure (informal beats rigid hierarchy); (3) Group composition (balanced personalities); (4) Physical work environment (shared space encourages discussion); (5) Communication channels (meetings, email, Teams/Slack).']
          ]
        }
      ],
      examTip: 'For IA-II Q6b (5M Motivation): Draw Maslow\'s pyramid (Fig. 22.7), explain how managers satisfy Social, Esteem, and Self-Realization needs, and cite the 4 management factors (Consistency, Respect, Inclusion, Honesty). For SEE Q9a (8M Teamwork & Balanced Team): Present Bass & Dunteman\'s 3 personality types table + Group Cohesiveness + Group Organization + Group Communication!'
    },
    {
      id: 'm5-pricing-plandriven',
      section: '23.1 & 23.2',
      title: 'Project Planning, Software Pricing & Plan-Driven Development',
      marks: '4–7 marks',
      pyqs: ['SEE Feb 2025 Q9b (7M)', 'SEE Feb 2025 Q9c (5M)', 'IA-II Jan 2025 Q7a (4M)', 'IA-II Jan 2025 Q8a (4M)'],
      definition: 'Project planning breaks a software project into tasks, estimates resources/cost/schedule, and continuously monitors and adapts the plan. Plan-driven development prepares a comprehensive project plan upfront specifying what work will be done, who will do it, when it finishes, and what deliverables are produced.',
      diagrams: ['m5-planning-process'],
      blocks: [
        {
          heading: '1. Three Stages of Project Planning',
          points: [
            ['1. Proposal Stage (Before Contract)', 'Approximate estimates of resources, time, effort, and cost to prepare a customer bid/price quote before complete requirements exist.'],
            ['2. Project Startup Stage (After Winning Contract)', 'Select team members, break project into tasks/increments, allocate resources, and refine estimates into an actionable initial plan.'],
            ['3. Planning Throughout the Project (During Development)', 'Continuously monitor actual progress and revise tasks/schedules as requirements change or real data replaces early guesses.']
          ]
        },
        {
          heading: '2. Software Pricing & Five Factors Affecting Pricing (Fig. 23.1)',
          points: [
            ['Cost vs Price & "Pricing to Win"', 'In theory: Software Price = Development Cost + Profit. In practice, business conditions override cost — e.g., PharmaSoft spent $1.2M but quoted $0.8M (absorbing $0.4M loss) to enter a strategic market. "Pricing to Win" quotes whatever the customer is expected to pay (e.g., OilSoft quoting $900,000), then negotiates detailed requirements to deliver core features within budget and charges extra for later enhancements.']
          ],
          table: {
            headers: ['Factor (Fig. 23.1)', 'How It Affects Quoted Price'],
            rows: [
              ['1. Market Opportunity', 'Quote a low price (even at a loss) to break into a new market segment and gain experience for profitable future products.'],
              ['2. Cost Estimate Uncertainty', 'If cost estimates are uncertain, add a contingency margin above normal profit to absorb unexpected overruns.'],
              ['3. Contractual Terms', 'If the customer allows the developer to retain source-code ownership for reuse, the developer can charge a lower price.'],
              ['4. Requirements Volatility', 'Bid low initially to win the contract when requirements are likely to change, then charge high prices for subsequent change requests.'],
              ['5. Financial Health', 'Companies in financial difficulty lower prices just to maintain cash flow and stay in business rather than maximize profit.']
            ]
          }
        },
        {
          heading: '3. Plan-Driven Development, Project Plan Structure (7 Sections) & Supplements (Fig. 23.2)',
          points: [
            ['Advantages & Disadvantages', 'Pros: Enables upfront staff/resource planning, identifies task dependencies and risks early, coordinates large multi-organization projects. Cons: Changing requirements force costly rework and schedule disruption.'],
            ['7 Standard Sections of a Project Plan', '(1) Introduction (objectives, budget/time constraints); (2) Project Organization (team structure, roles); (3) Risk Analysis (risks, probabilities, mitigation); (4) Hardware & Software Resource Requirements (tools, costs, delivery dates); (5) Work Breakdown (activities, Milestones [progress checkpoints], and Deliverables [work products handed to customer]); (6) Project Schedule (task durations, dependencies, staff allocation); (7) Monitoring and Reporting Mechanisms (progress reports & frequency).'],
            ['5 Project Plan Supplements (Fig. 23.2)', '(1) Quality Plan (quality procedures & standards); (2) Validation Plan (testing approach, resources, schedule); (3) Configuration Management Plan (CM procedures & version structures); (4) Maintenance Plan (predicted post-release maintenance cost/effort); (5) Staff Development Plan (how team skills will be grown).']
          ]
        },
        {
          heading: '4. The Iterative Project Planning Process (Fig. 23.3)',
          points: [
            ['Step-by-Step Flow', '(1) Identify Constraints (budget, time), Identify Risks, and Define Milestones & Deliverables in parallel → (2) Define Project Schedule (assisted by «system» Project Planner) → (3) Do the Work & Monitor Progress Against Plan concurrently → (4) Take Progress Decision:'],
            ['Three Progress Decision Outcomes', '(a) No Problems → if [unfinished] continue work; if [project finished] terminate; (b) Minor Problems & Slippages → loop back to modify Project Schedule; (c) Serious Problems (e.g., senior developer resigns) → Initiate Risk Mitigation Actions AND Replan Project.']
          ]
        }
      ],
      examTip: 'For Pricing (SEE Q9c / IA-II Q8a): ALWAYS list all 5 exact factors from Fig. 23.1 (Market opportunity, Cost estimate uncertainty, Contractual terms, Requirements volatility, Financial health) + explain Pricing to Win. For Project Planning (IA-II Q7a): draw Fig. 23.3 cleanly and include the 3 progress decision outcomes!'
    },
    {
      id: 'm5-project-scheduling',
      section: '23.3',
      title: 'Project Scheduling, Activity Bar Charts (Gantt) & Staff Allocation Charts',
      marks: '6–10 marks',
      pyqs: ['SEE Feb 2025 Q10b (10M)', 'IA-II Jan 2025 Q7b (6M)', 'IA-II Jan 2025 Q8b (6M)'],
      definition: 'Project scheduling is the process of splitting a software project into separate tasks, estimating the calendar duration and effort for each task, identifying task dependencies and parallel activities, and assigning staff to complete tasks within deadlines.',
      diagrams: ['m5-scheduling-process', 'm5-gantt-12task', 'm5-staff-12task', 'm5-gantt-10task'],
      blocks: [
        {
          heading: '1. Project Scheduling Rules & 6-Step Process (Fig. 23.4)',
          points: [
            ['Task Duration Guideline', 'Each task should last at least 1 week and at most 8–10 weeks. Longer tasks should be decomposed; overly tiny tasks waste management effort.'],
            ['6-Step Scheduling Process (Fig. 23.4)', 'Using software requirements & design info: (1) Identify Activities → (2) Identify Activity Dependencies → (3) Estimate Resources for Activities → (4) Allocate People to Activities → (5) Create Project Charts (Bar/Gantt charts) → (6) Feedback loop back to Estimate Resources whenever time/staff is insufficient.'],
            ['4 Characteristics of Project Activities', '(1) Duration (calendar time); (2) Effort (total person-days of human work — note: Effort ≠ Duration! e.g., T8 has 75 person-days effort across 3 full-time staff = 25 days duration); (3) Deadline; (4) Defined Endpoint (tangible output).'],
            ['Milestone vs Deliverable', 'A Milestone (black diamond ◆) is an internal stage where management assesses progress (e.g., Design Complete). A Deliverable is a work product formally handed to the customer (e.g., SRS Document or Software Release).']
          ]
        },
        {
          heading: '2. Worked Standard 12-Task Problem (Fig. 23.5, 23.6, 23.7 — SEE Q10b & IA-II Q8b)',
          intro: 'Assuming 1 working week = 5 working days. Convert each duration to weeks, place independent tasks (T1, T2, T4) at Week 0, and schedule dependent tasks after the LATEST finishing prerequisite:',
          table: {
            headers: ['Task', 'Effort (p-d)', 'Duration', 'Dependencies', 'Start → Finish (Weeks)'],
            rows: [
              ['T1', '15', '10 d (2w)', '—', 'Week 0 → Week 2 (M1 @ W2)'],
              ['T2', '8', '15 d (3w)', '—', 'Week 0 → Week 3'],
              ['T3', '20', '15 d (3w)', 'T1 (M1)', 'Week 2 → Week 5'],
              ['T4', '5', '10 d (2w)', '—', 'Week 0 → Week 2 (M2 @ W2)'],
              ['T5', '5', '10 d (2w)', 'T2, T4 (M3)', 'max(W3,W2)=W3 → Week 5'],
              ['T6', '10', '5 d (1w)', 'T1, T2 (M4)', 'max(W2,W3)=W3 → Week 4'],
              ['T7', '25', '20 d (4w)', 'T1 (M1)', 'Week 2 → Week 6'],
              ['T8', '75', '25 d (5w)', 'T4 (M2)', 'Week 2 → Week 7'],
              ['T9', '10', '15 d (3w)', 'T3, T6 (M5)', 'max(W5,W4)=W5 → Week 8 (M7 @ W8)'],
              ['T10', '20', '15 d (3w)', 'T7, T8 (M6)', 'max(W6,W7)=W7 → Week 10'],
              ['T11', '10', '10 d (2w)', 'T9 (M7)', 'Week 8 → Week 10'],
              ['T12', '20', '10 d (2w)', 'T10, T11 (M8)', 'max(W10,W10)=W10 → Week 12 (Finish = 60 days)']
            ]
          }
        },
        {
          heading: '3. Activity Bar Chart (Fig. 23.6) vs Staff Allocation Chart (Fig. 23.7)',
          table: {
            headers: ['Project Schedule / Activity Bar Chart (Fig. 23.6)', 'Staff Allocation Chart (Fig. 23.7)'],
            rows: [
              ['Focuses on Tasks (Y-axis = T1..T12).', 'Focuses on Employees (Y-axis = Jane, Ali, Geetha, Maya, Fred, Mary, Hong).'],
              ['Shows task start/finish times, duration, dependencies, and milestones (◆).', 'Shows who works on each task, when they are idle, and full-time vs part-time (diagonal slash ＼).'],
              ['Used to manage overall project timeline and critical path.', 'Used to manage human resources and detect staff conflicts/bottlenecks.']
            ]
          }
        }
      ],
      examTip: 'EASY GUARANTEED 10/10 MARKS IN MODULE 5! In the exam, FIRST draw the small Start/End calculation table (5 working days = 1 week), THEN draw the clean grid with Weeks 0–12, plot every bar with black milestone diamonds (◆), and state "Total Project Duration = 12 weeks (60 working days)"!'
    }
  ]
});
