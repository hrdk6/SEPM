/* BCS501 SEPM Study Guide — Blueprint SVG Diagrams (Modules 1 & 2)
 * Every diagram uses CSS theme tokens so it adapts cleanly to Light, Night, and Print modes.
 * Labels carry class="lbl" so Practice Recall Mode can mask and reveal them interactively.
 */
window.SEPM = window.SEPM || {};
window.SEPM.diagrams = window.SEPM.diagrams || {};

(function (D) {
  const DEFS = `
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diag-arrow)"/>
      </marker>
      <marker id="arr-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5"/>
      </marker>
      <marker id="tri-hollow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
        <path d="M 1 1 L 11 6 L 1 11 z" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      </marker>
      <marker id="diamond-hollow" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="12" markerHeight="9" orient="auto">
        <path d="M 1 5 L 7 1 L 13 5 L 7 9 z" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      </marker>
    </defs>`;

  function wrap(w, h, body) {
    return `<svg class="bp-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${DEFS}${body}</svg>`;
  }

  /* ===================== MODULE 1 DIAGRAMS ===================== */

  D['m1-insulin-hw'] = {
    module: 1,
    fig: 'Fig. 1.4',
    title: 'Insulin Pump Hardware Architecture',
    questions: ['Case Study 1: Insulin Pump Control System (M1)'],
    drawSteps: [
      'Draw an outer frame: top bar "Insulin Reservoir", bottom bar "Power Supply".',
      'Draw 3 rows inside: Left column (Needle Assembly, Sensor), Center column (Pump, Controller), Right column (Clock, Alarm).',
      'Draw Display1 and Display2 below Controller, then connect arrows from Reservoir → Pump → Needle Assembly, Sensor/Clock → Controller → Pump/Alarm/Displays.'
    ],
    svg: wrap(680, 340, `
      <rect x="40" y="18" width="600" height="304" rx="4" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <!-- Top Reservoir -->
      <rect x="40" y="18" width="600" height="44" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="340" y="45" text-anchor="middle" class="lbl d-bold">Insulin Reservoir</text>
      <!-- Bottom Power Supply -->
      <rect x="40" y="278" width="600" height="44" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="340" y="305" text-anchor="middle" class="lbl d-bold">Power Supply</text>
      <!-- Components -->
      <rect x="85" y="84" width="120" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="145" y="103" text-anchor="middle" class="lbl d-txt">Needle</text>
      <text x="145" y="120" text-anchor="middle" class="lbl d-txt">Assembly</text>

      <rect x="285" y="84" width="110" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="340" y="111" text-anchor="middle" class="lbl d-txt">Pump</text>

      <rect x="485" y="84" width="110" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="540" y="111" text-anchor="middle" class="lbl d-txt">Clock</text>

      <rect x="85" y="156" width="120" height="40" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="145" y="181" text-anchor="middle" class="lbl d-txt">Sensor</text>

      <rect x="285" y="156" width="110" height="40" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="340" y="181" text-anchor="middle" class="lbl d-bold">Controller</text>

      <rect x="485" y="156" width="110" height="40" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="540" y="181" text-anchor="middle" class="lbl d-txt">Alarm</text>

      <rect x="215" y="220" width="105" height="38" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="267" y="244" text-anchor="middle" class="lbl d-txt">Display 1</text>

      <rect x="360" y="220" width="105" height="38" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="412" y="244" text-anchor="middle" class="lbl d-txt">Display 2</text>

      <!-- Connections -->
      <line x1="332" y1="62" x2="332" y2="84" stroke="var(--diag-arrow)" stroke-width="1.6"/>
      <line x1="348" y1="62" x2="348" y2="84" stroke="var(--diag-arrow)" stroke-width="1.6"/>
      <line x1="285" y1="101" x2="205" y2="101" stroke="var(--diag-arrow)" stroke-width="1.6"/>
      <line x1="285" y1="111" x2="205" y2="111" stroke="var(--diag-arrow)" stroke-width="1.6"/>
      <line x1="145" y1="128" x2="145" y2="156" stroke="var(--diag-arrow)" stroke-width="1.6"/>

      <line x1="205" y1="176" x2="283" y2="176" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="340" y1="156" x2="340" y2="130" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="485" y1="106" x2="397" y2="160" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="395" y1="176" x2="483" y2="176" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="340,196 340,208 267,208 267,218" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="340,208 412,208 412,218" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
    `)
  };

  D['m1-insulin-act'] = {
    module: 1,
    fig: 'Fig. 1.5',
    title: 'Activity Model of the Insulin Pump',
    questions: ['Case Study 1: Insulin Pump Control System (M1)'],
    drawSteps: [
      'Draw a filled start dot on top-left and double-ring end dot on bottom-left.',
      'Top row (left to right): Blood Sensor → (Analyze Sensor Reading) → Blood Sugar → (Compute Insulin) → Insulin Log.',
      'Drop down from Compute Insulin → Insulin Dose → (Compute Pump Commands) → Pump Data → (Control Insulin Pump) → Insulin Pump → End, plus branch right from Compute Pump Commands → (Log Dose) → Insulin Log.'
    ],
    svg: wrap(760, 220, `
      <circle cx="32" cy="48" r="10" fill="var(--diag-stroke)"/>
      <rect x="68" y="28" width="90" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="113" y="45" text-anchor="middle" class="lbl d-sm">Blood</text>
      <text x="113" y="60" text-anchor="middle" class="lbl d-sm">Sensor</text>

      <rect x="190" y="26" width="122" height="44" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="251" y="45" text-anchor="middle" class="lbl d-sm">Analyze Sensor</text>
      <text x="251" y="60" text-anchor="middle" class="lbl d-sm">Reading</text>

      <rect x="342" y="28" width="84" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="384" y="45" text-anchor="middle" class="lbl d-sm">Blood</text>
      <text x="384" y="60" text-anchor="middle" class="lbl d-sm">Sugar</text>

      <rect x="458" y="26" width="112" height="44" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="514" y="45" text-anchor="middle" class="lbl d-sm">Compute</text>
      <text x="514" y="60" text-anchor="middle" class="lbl d-sm">Insulin</text>

      <rect x="626" y="28" width="92" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="672" y="45" text-anchor="middle" class="lbl d-sm">Insulin</text>
      <text x="672" y="60" text-anchor="middle" class="lbl d-sm">Log</text>

      <!-- Middle box -->
      <rect x="468" y="92" width="92" height="36" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="514" y="108" text-anchor="middle" class="lbl d-sm">Insulin</text>
      <text x="514" y="122" text-anchor="middle" class="lbl d-sm">Dose</text>

      <!-- Bottom row -->
      <circle cx="32" cy="174" r="12" fill="none" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <circle cx="32" cy="174" r="7" fill="var(--diag-stroke)"/>

      <rect x="74" y="154" width="86" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="117" y="171" text-anchor="middle" class="lbl d-sm">Insulin</text>
      <text x="117" y="186" text-anchor="middle" class="lbl d-sm">Pump</text>

      <rect x="190" y="152" width="116" height="44" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="248" y="171" text-anchor="middle" class="lbl d-sm">Control Insulin</text>
      <text x="248" y="186" text-anchor="middle" class="lbl d-sm">Pump</text>

      <rect x="336" y="154" width="82" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="377" y="171" text-anchor="middle" class="lbl d-sm">Pump</text>
      <text x="377" y="186" text-anchor="middle" class="lbl d-sm">Data</text>

      <rect x="448" y="152" width="132" height="44" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="514" y="171" text-anchor="middle" class="lbl d-sm">Compute Pump</text>
      <text x="514" y="186" text-anchor="middle" class="lbl d-sm">Commands</text>

      <rect x="616" y="152" width="112" height="44" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="672" y="179" text-anchor="middle" class="lbl d-sm">Log Dose</text>

      <!-- Arrows -->
      <line x1="42" y1="48" x2="66" y2="48" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="158" y1="48" x2="188" y2="48" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="312" y1="48" x2="340" y2="48" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="426" y1="48" x2="456" y2="48" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="570" y1="48" x2="624" y2="48" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="514" y1="70" x2="514" y2="90" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="514" y1="128" x2="514" y2="150" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="580" y1="174" x2="614" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="672" y1="152" x2="672" y2="70" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="448" y1="174" x2="420" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="336" y1="174" x2="308" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="190" y1="174" x2="162" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="74" y1="174" x2="46" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
    `)
  };

  D['m1-mhcpms-org'] = {
    module: 1,
    fig: 'Fig. 1.6',
    title: 'Organization of the MHC-PMS',
    questions: ['Case Study 2: Mental Health Care Patient Management System (M1)'],
    drawSteps: [
      'Draw three boxes at the top labeled "MHC-PMS Local" (one per clinic).',
      'Draw a wide central box below them: "MHC-PMS Server" with bidirectional arrows to each local clinic.',
      'Draw "Patient Database" at the bottom connected to the MHC-PMS Server via bidirectional arrows.'
    ],
    svg: wrap(620, 230, `
      <rect x="45" y="20" width="145" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="117" y="47" text-anchor="middle" class="lbl d-txt">MHC-PMS Local</text>
      <rect x="237" y="20" width="145" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="310" y="47" text-anchor="middle" class="lbl d-txt">MHC-PMS Local</text>
      <rect x="430" y="20" width="145" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="502" y="47" text-anchor="middle" class="lbl d-txt">MHC-PMS Local</text>

      <rect x="145" y="102" width="330" height="44" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="310" y="129" text-anchor="middle" class="lbl d-bold">MHC-PMS Server</text>

      <rect x="175" y="176" width="270" height="40" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="310" y="201" text-anchor="middle" class="lbl d-bold">Patient Database</text>

      <line x1="117" y1="66" x2="170" y2="100" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="310" y1="66" x2="310" y2="100" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="502" y1="66" x2="450" y2="100" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="250" y1="148" x2="250" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="370" y1="148" x2="370" y2="174" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
    `)
  };

  D['m1-weather-env'] = {
    module: 1,
    fig: 'Fig. 1.7',
    title: "The Weather Station's Environment",
    questions: ['Case Study 3: Wilderness Weather Station (M1)'],
    drawSteps: [
      'Draw three UML package boxes (rectangle with small top-left tab) each stereotyped «system».',
      'Top-left: «system» Weather Station; Top-right: «system» Data Management and Archiving; Bottom-left: «system» Station Maintenance.',
      'Connect Weather Station horizontally to Data Management & Archiving, and vertically down to Station Maintenance.'
    ],
    svg: wrap(620, 225, `
      <!-- Package 1 -->
      <path d="M 80 35 L 80 20 L 145 20 L 155 35 Z" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="80" y="35" width="180" height="62" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="170" y="59" text-anchor="middle" class="d-mono">«system»</text>
      <text x="170" y="80" text-anchor="middle" class="lbl d-bold">Weather Station</text>

      <!-- Package 2 -->
      <path d="M 355 35 L 355 20 L 420 20 L 430 35 Z" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="355" y="35" width="205" height="62" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="457" y="55" text-anchor="middle" class="d-mono">«system»</text>
      <text x="457" y="74" text-anchor="middle" class="lbl d-bold">Data Management</text>
      <text x="457" y="90" text-anchor="middle" class="lbl d-bold">and Archiving</text>

      <!-- Package 3 -->
      <path d="M 80 148 L 80 133 L 145 133 L 155 148 Z" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="80" y="148" width="180" height="62" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="170" y="172" text-anchor="middle" class="d-mono">«system»</text>
      <text x="170" y="193" text-anchor="middle" class="lbl d-bold">Station Maintenance</text>

      <line x1="260" y1="66" x2="355" y2="66" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <line x1="170" y1="97" x2="170" y2="133" stroke="var(--diag-stroke)" stroke-width="1.8"/>
    `)
  };

  D['m1-waterfall'] = {
    module: 1,
    fig: 'Fig. 2.1',
    title: 'The Waterfall Model',
    questions: ['SEE Feb 2025 Q1c (8M)', 'IA-I Nov 2024 Q2: Inventory Management System (10M)'],
    drawSteps: [
      'Draw 5 rounded boxes cascading diagonally from top-left to bottom-right.',
      'Label them in order: (1) Requirements Definition, (2) System & Software Design, (3) Implementation & Unit Testing, (4) Integration & System Testing, (5) Operation & Maintenance.',
      'Draw forward stepped arrows from the right side of each box down into the top of the next box, plus upward feedback arrows from the bottom of each phase back to earlier phases.'
    ],
    svg: wrap(700, 340, `
      <!-- Boxes -->
      <rect x="30" y="20" width="165" height="46" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="112" y="40" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="112" y="56" text-anchor="middle" class="lbl d-bold">Definition</text>

      <rect x="145" y="84" width="175" height="46" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="232" y="104" text-anchor="middle" class="lbl d-bold">System and</text>
      <text x="232" y="120" text-anchor="middle" class="lbl d-bold">Software Design</text>

      <rect x="265" y="148" width="185" height="46" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="357" y="168" text-anchor="middle" class="lbl d-bold">Implementation</text>
      <text x="357" y="184" text-anchor="middle" class="lbl d-bold">and Unit Testing</text>

      <rect x="385" y="212" width="175" height="46" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="472" y="232" text-anchor="middle" class="lbl d-bold">Integration and</text>
      <text x="472" y="248" text-anchor="middle" class="lbl d-bold">System Testing</text>

      <rect x="505" y="276" width="170" height="46" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="590" y="296" text-anchor="middle" class="lbl d-bold">Operation and</text>
      <text x="590" y="312" text-anchor="middle" class="lbl d-bold">Maintenance</text>

      <!-- Forward arrows -->
      <polyline points="195,43 232,43 232,82" fill="none" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <polyline points="320,107 357,107 357,146" fill="none" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <polyline points="450,171 472,171 472,210" fill="none" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <polyline points="560,235 590,235 590,274" fill="none" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>

      <!-- Feedback line along bottom to all earlier stages -->
      <polyline points="505,299 112,299 112,68" fill="none" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <line x1="232" y1="299" x2="232" y2="132" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <line x1="357" y1="299" x2="357" y2="196" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <line x1="472" y1="299" x2="472" y2="260" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <text x="122" y="318" class="d-sm" fill="var(--diag-muted)">Feedback / Iteration on errors or changes</text>
    `)
  };

  D['m1-incremental'] = {
    module: 1,
    fig: 'Fig. 2.2',
    title: 'Incremental Development Model',
    questions: ['SEE Feb 2025 Q2a (12M)', 'Software Process Models (M1)'],
    drawSteps: [
      'Left box: "Outline Description". Center tall shaded panel: "Concurrent Activities". Right column: 3 version boxes.',
      'Inside Concurrent Activities, stack 3 ovals: Specification, Development, Validation with bidirectional arrows between them.',
      'Connect Outline Description → Concurrent Activities, and draw arrows out to Initial Version, Intermediate Versions (stacked sheets), and Final Version.'
    ],
    svg: wrap(680, 295, `
      <rect x="28" y="128" width="136" height="50" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="96" y="150" text-anchor="middle" class="lbl d-bold">Outline</text>
      <text x="96" y="167" text-anchor="middle" class="lbl d-bold">Description</text>

      <!-- Concurrent Activities container -->
      <text x="320" y="24" text-anchor="middle" class="lbl d-bold">Concurrent Activities</text>
      <rect x="215" y="34" width="210" height="240" rx="6" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5" stroke-dasharray="5 3"/>

      <rect x="242" y="54" width="156" height="44" rx="22" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="320" y="81" text-anchor="middle" class="lbl d-bold">Specification</text>

      <rect x="242" y="132" width="156" height="44" rx="22" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="320" y="159" text-anchor="middle" class="lbl d-bold">Development</text>

      <rect x="242" y="210" width="156" height="44" rx="22" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="320" y="237" text-anchor="middle" class="lbl d-bold">Validation</text>

      <!-- Interleaved arrows -->
      <line x1="308" y1="98" x2="308" y2="130" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="332" y1="132" x2="332" y2="100" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="308" y1="176" x2="308" y2="208" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="332" y1="210" x2="332" y2="178" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>

      <!-- Output versions -->
      <rect x="495" y="34" width="160" height="240" rx="6" fill="var(--diag-accent-soft)" stroke="none"/>
      <rect x="510" y="50" width="130" height="48" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="575" y="71" text-anchor="middle" class="lbl d-txt">Initial</text>
      <text x="575" y="87" text-anchor="middle" class="lbl d-txt">Version</text>

      <rect x="520" y="138" width="128" height="48" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <rect x="515" y="133" width="128" height="48" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <rect x="510" y="128" width="128" height="48" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="574" y="149" text-anchor="middle" class="lbl d-txt">Intermediate</text>
      <text x="574" y="165" text-anchor="middle" class="lbl d-txt">Versions</text>

      <rect x="510" y="210" width="130" height="48" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="575" y="231" text-anchor="middle" class="lbl d-txt">Final</text>
      <text x="575" y="247" text-anchor="middle" class="lbl d-txt">Version</text>

      <!-- Connecting arrows -->
      <line x1="164" y1="154" x2="240" y2="154" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="425" y1="74" x2="508" y2="74" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="425" y1="152" x2="508" y2="152" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="425" y1="234" x2="508" y2="234" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
    `)
  };

  D['m1-reuse'] = {
    module: 1,
    fig: 'Fig. 2.3',
    title: 'Reuse-Oriented Software Engineering',
    questions: ['Software Process Models — Reuse-Oriented SE (M1)'],
    drawSteps: [
      'Draw 4 rounded boxes in the top row: Requirements Specification → Component Analysis → Requirements Modification → System Design with Reuse.',
      'From System Design with Reuse, draw an arrow down to Development and Integration → System Validation.'
    ],
    svg: wrap(740, 195, `
      <rect x="20" y="28" width="145" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="92" y="52" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="92" y="69" text-anchor="middle" class="lbl d-bold">Specification</text>

      <rect x="200" y="28" width="145" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="272" y="52" text-anchor="middle" class="lbl d-bold">Component</text>
      <text x="272" y="69" text-anchor="middle" class="lbl d-bold">Analysis</text>

      <rect x="380" y="28" width="145" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="452" y="52" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="452" y="69" text-anchor="middle" class="lbl d-bold">Modification</text>

      <rect x="560" y="28" width="155" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="637" y="52" text-anchor="middle" class="lbl d-bold">System Design</text>
      <text x="637" y="69" text-anchor="middle" class="lbl d-bold">with Reuse</text>

      <rect x="380" y="122" width="155" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="457" y="146" text-anchor="middle" class="lbl d-bold">Development</text>
      <text x="457" y="163" text-anchor="middle" class="lbl d-bold">and Integration</text>

      <rect x="570" y="122" width="145" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="642" y="146" text-anchor="middle" class="lbl d-bold">System</text>
      <text x="642" y="163" text-anchor="middle" class="lbl d-bold">Validation</text>

      <line x1="165" y1="55" x2="198" y2="55" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="345" y1="55" x2="378" y2="55" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="525" y1="55" x2="558" y2="55" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="637,82 637,102 457,102 457,120" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="535" y1="149" x2="568" y2="149" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
    `)
  };

  D['m1-spiral'] = {
    module: 1,
    fig: 'Fig. 2.11',
    title: "Boehm's Spiral Model of the Software Process",
    questions: ['SEE Feb 2025 Q2a (12M)', 'IA-I Nov 2024 Q3: College Management System (10M)'],
    drawSteps: [
      'Draw perpendicular X and Y axes dividing the page into 4 quadrants.',
      'Label the 4 quadrants clockwise: (1) Top-Left: Objective Setting (Determine Objectives, Alternatives, Constraints), (2) Top-Right: Risk Assessment & Reduction (Evaluate Alternatives, Identify & Resolve Risks), (3) Bottom-Right: Development & Validation (Develop, Verify Next-Level Product), (4) Bottom-Left: Planning (Plan Next Phase & Review).',
      'Draw 4 expanding spiral loops starting near the center, labeling Risk Analysis + Prototypes 1, 2, 3, Operational Prototype in Q2, and Requirements → Design → Code → Integration/Acceptance Test → Service in Q3.'
    ],
    svg: wrap(820, 480, `
      <!-- Subtle quadrant tints for effortless exam memorization -->
      <rect x="20" y="16" width="388" height="224" fill="var(--diag-box)" opacity="0.35"/>
      <rect x="412" y="16" width="388" height="224" fill="var(--diag-highlight)" opacity="0.35"/>
      <rect x="412" y="244" width="388" height="220" fill="var(--diag-box)" opacity="0.35"/>
      <rect x="20" y="244" width="388" height="220" fill="var(--diag-highlight)" opacity="0.35"/>

      <!-- Axes -->
      <line x1="20" y1="242" x2="800" y2="242" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <line x1="410" y1="18" x2="410" y2="466" stroke="var(--diag-stroke)" stroke-width="1.8" marker-start="url(#arr)"/>

      <!-- 4 clean, widely-spaced expanding spiral loops -->
      <path d="M 410 242
               C 410 212, 468 212, 468 242
               C 468 278, 344 278, 344 242
               C 344 188, 536 188, 536 242
               C 536 314, 276 314, 276 242
               C 276 146, 610 146, 610 242
               C 610 360, 198 360, 198 242
               C 198 100, 690 100, 690 242
               C 690 408, 126 408, 126 242
               C 126 60, 760 60, 766 238"
            fill="none" stroke="var(--diag-stroke)" stroke-width="1.9" opacity="0.82"/>

      <!-- Radial divider lines in Q2 (Risk -> Prototype) and Q3 (Dev stages) -->
      <line x1="410" y1="242" x2="670" y2="92" stroke="var(--diag-muted)" stroke-width="1.1" stroke-dasharray="4 3"/>
      <line x1="410" y1="242" x2="682" y2="392" stroke="var(--diag-muted)" stroke-width="1.1" stroke-dasharray="4 3"/>

      <!-- Quadrant Corner Headers (outside spiral) -->
      <text x="155" y="38" text-anchor="middle" class="lbl d-bold">1. Objective Setting</text>
      <text x="155" y="54" text-anchor="middle" class="d-xs">Determine Objectives, Alternatives &amp; Constraints</text>

      <text x="665" y="38" text-anchor="middle" class="lbl d-bold">2. Risk Assessment &amp; Reduction</text>
      <text x="665" y="54" text-anchor="middle" class="d-xs">Evaluate Alternatives, Identify &amp; Resolve Risks</text>

      <text x="665" y="444" text-anchor="middle" class="lbl d-bold">3. Development &amp; Validation</text>
      <text x="665" y="460" text-anchor="middle" class="d-xs">Develop &amp; Verify Next-Level Product</text>

      <text x="155" y="444" text-anchor="middle" class="lbl d-bold">4. Planning</text>
      <text x="155" y="460" text-anchor="middle" class="d-xs">Review &amp; Plan Next Phase</text>

      <!-- Q2 Risk Analysis & Prototypes (cleanly placed in each ring lane with halo) -->
      <text x="458" y="182" text-anchor="middle" class="lbl d-xs d-halo">Risk Analysis</text>
      <text x="498" y="142" text-anchor="middle" class="lbl d-xs d-halo">Risk Analysis</text>
      <text x="540" y="96" text-anchor="middle" class="lbl d-xs d-halo">Risk Analysis</text>

      <text x="502" y="232" text-anchor="middle" class="lbl d-xs d-halo">Proto 1</text>
      <text x="572" y="224" text-anchor="middle" class="lbl d-xs d-halo">Proto 2</text>
      <text x="646" y="212" text-anchor="middle" class="lbl d-xs d-halo">Proto 3</text>
      <text x="726" y="198" text-anchor="middle" class="lbl d-xs d-halo">Operational</text>
      <text x="726" y="211" text-anchor="middle" class="lbl d-xs d-halo">Prototype</text>

      <!-- Q3 Development & Validation (placed cleanly in concentric lanes) -->
      <text x="502" y="264" text-anchor="middle" class="lbl d-xs d-halo">Concept of Ops</text>
      <text x="572" y="286" text-anchor="middle" class="lbl d-xs d-halo">S/W Reqs</text>
      <text x="646" y="308" text-anchor="middle" class="lbl d-xs d-halo">Product Design</text>
      <text x="722" y="328" text-anchor="middle" class="lbl d-xs d-halo">Detailed Design</text>

      <text x="470" y="304" text-anchor="middle" class="lbl d-xs d-halo">Req. Validation</text>
      <text x="496" y="344" text-anchor="middle" class="lbl d-xs d-halo">Design V&amp;V</text>
      <text x="556" y="378" text-anchor="middle" class="lbl d-xs d-halo">Code &amp; Unit Test</text>
      <text x="502" y="408" text-anchor="middle" class="lbl d-xs d-halo">Integration &amp; Acceptance Test → Service</text>

      <!-- Q4 Planning & Review (cleanly separated per lane) -->
      <text x="318" y="234" text-anchor="middle" class="lbl d-xs d-halo">REVIEW</text>
      <text x="306" y="294" text-anchor="middle" class="lbl d-xs d-halo">Requirements &amp; Life-Cycle Plan</text>
      <text x="278" y="340" text-anchor="middle" class="lbl d-xs d-halo">Development Plan</text>
      <text x="248" y="388" text-anchor="middle" class="lbl d-xs d-halo">Integration &amp; Test Plan</text>
    `)
  };

  D['m1-re-process'] = {
    module: 1,
    fig: 'Fig. 2.4',
    title: 'The Requirements Engineering Process',
    questions: ['Process Activities: Software Specification (M1)'],
    drawSteps: [
      'Draw 4 rounded activity ovals stepping down-right: Feasibility Study → Requirements Elicitation & Analysis → Requirements Specification → Requirements Validation.',
      'Draw rectangular output artifacts below each: Feasibility Report, System Models, User and System Requirements, Requirements Document.',
      'Connect Validation back to Elicitation & Specification and feed System Models + User/System Reqs into Requirements Document.'
    ],
    svg: wrap(720, 290, `
      <rect x="35" y="22" width="120" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="95" y="43" text-anchor="middle" class="lbl d-bold">Feasibility</text>
      <text x="95" y="59" text-anchor="middle" class="lbl d-bold">Study</text>

      <rect x="200" y="22" width="150" height="52" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="275" y="42" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="275" y="57" text-anchor="middle" class="lbl d-bold">Elicitation &amp;</text>
      <text x="275" y="70" text-anchor="middle" class="lbl d-bold">Analysis</text>

      <rect x="385" y="72" width="145" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="457" y="93" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="457" y="109" text-anchor="middle" class="lbl d-bold">Specification</text>

      <rect x="555" y="114" width="140" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="625" y="135" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="625" y="151" text-anchor="middle" class="lbl d-bold">Validation</text>

      <!-- Document outputs -->
      <rect x="40" y="116" width="110" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="95" y="135" text-anchor="middle" class="lbl d-sm">Feasibility</text>
      <text x="95" y="150" text-anchor="middle" class="lbl d-sm">Report</text>

      <rect x="215" y="150" width="120" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="275" y="169" text-anchor="middle" class="lbl d-sm">System</text>
      <text x="275" y="184" text-anchor="middle" class="lbl d-sm">Models</text>

      <rect x="385" y="188" width="145" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="457" y="207" text-anchor="middle" class="lbl d-sm">User and System</text>
      <text x="457" y="222" text-anchor="middle" class="lbl d-sm">Requirements</text>

      <rect x="555" y="232" width="140" height="44" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="625" y="251" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="625" y="266" text-anchor="middle" class="lbl d-bold">Document</text>

      <!-- Arrows -->
      <line x1="155" y1="46" x2="198" y2="46" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="95" y1="70" x2="95" y2="114" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="275" y1="74" x2="275" y2="148" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="350,48 457,48 457,70" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="385,96 310,96 310,76" fill="none" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <polyline points="530,96 625,96 625,112" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="555,138 485,138 485,122" fill="none" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <line x1="457" y1="120" x2="457" y2="186" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="625" y1="162" x2="625" y2="230" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="275,194 275,260 553,260" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="457,232 457,248 553,248" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
    `)
  };

  D['m1-design-process'] = {
    module: 1,
    fig: 'Fig. 2.5',
    title: 'General Model of the Design Process',
    questions: ['Process Activities: Software Design & Implementation (M1)'],
    drawSteps: [
      'Draw 3 stacked tiers: Design Inputs (top), Design Activities (middle), Design Outputs (bottom).',
      'Inputs: Platform Information, Requirements Specification, Data Description.',
      'Activities: Architectural Design, Interface Design, Component Design (all connected to Database Design below them). Outputs: System Architecture, Database Spec, Interface Spec, Component Spec.'
    ],
    svg: wrap(700, 315, `
      <!-- Tier 1 -->
      <text x="645" y="20" text-anchor="end" class="d-bold">Design Inputs</text>
      <rect x="65" y="28" width="570" height="62" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <rect x="90" y="40" width="150" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="165" y="57" text-anchor="middle" class="lbl d-sm">Platform</text>
      <text x="165" y="71" text-anchor="middle" class="lbl d-sm">Information</text>

      <rect x="275" y="40" width="150" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="350" y="57" text-anchor="middle" class="lbl d-sm">Requirements</text>
      <text x="350" y="71" text-anchor="middle" class="lbl d-sm">Specification</text>

      <rect x="460" y="40" width="150" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="535" y="57" text-anchor="middle" class="lbl d-sm">Data</text>
      <text x="535" y="71" text-anchor="middle" class="lbl d-sm">Description</text>

      <line x1="350" y1="90" x2="350" y2="116" stroke="var(--diag-arrow)" stroke-width="1.8" marker-end="url(#arr)"/>

      <!-- Tier 2 -->
      <text x="645" y="112" text-anchor="end" class="d-bold">Design Activities</text>
      <rect x="65" y="118" width="570" height="106" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <rect x="92" y="130" width="145" height="40" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="164" y="147" text-anchor="middle" class="lbl d-sm">Architectural</text>
      <text x="164" y="161" text-anchor="middle" class="lbl d-sm">Design</text>

      <rect x="277" y="130" width="145" height="40" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="350" y="147" text-anchor="middle" class="lbl d-sm">Interface</text>
      <text x="350" y="161" text-anchor="middle" class="lbl d-sm">Design</text>

      <rect x="462" y="130" width="145" height="40" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="534" y="147" text-anchor="middle" class="lbl d-sm">Component</text>
      <text x="534" y="161" text-anchor="middle" class="lbl d-sm">Design</text>

      <rect x="195" y="182" width="310" height="32" rx="15" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="350" y="203" text-anchor="middle" class="lbl d-sm">Database Design</text>

      <line x1="239" y1="150" x2="275" y2="150" stroke="var(--diag-arrow)" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="424" y1="150" x2="460" y2="150" stroke="var(--diag-arrow)" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="220" y1="171" x2="245" y2="182" stroke="var(--diag-arrow)" stroke-width="1.3" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="480" y1="171" x2="455" y2="182" stroke="var(--diag-arrow)" stroke-width="1.3" marker-start="url(#arr)" marker-end="url(#arr)"/>

      <line x1="350" y1="224" x2="350" y2="246" stroke="var(--diag-arrow)" stroke-width="1.8" marker-end="url(#arr)"/>

      <!-- Tier 3 -->
      <text x="645" y="242" text-anchor="end" class="d-bold">Design Outputs</text>
      <rect x="35" y="248" width="630" height="58" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <rect x="52" y="258" width="136" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="120" y="275" text-anchor="middle" class="lbl d-sm">System</text>
      <text x="120" y="289" text-anchor="middle" class="lbl d-sm">Architecture</text>

      <rect x="206" y="258" width="136" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="274" y="275" text-anchor="middle" class="lbl d-sm">Database</text>
      <text x="274" y="289" text-anchor="middle" class="lbl d-sm">Specification</text>

      <rect x="360" y="258" width="136" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="428" y="275" text-anchor="middle" class="lbl d-sm">Interface</text>
      <text x="428" y="289" text-anchor="middle" class="lbl d-sm">Specification</text>

      <rect x="514" y="258" width="136" height="38" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="582" y="275" text-anchor="middle" class="lbl d-sm">Component</text>
      <text x="582" y="289" text-anchor="middle" class="lbl d-sm">Specification</text>
    `)
  };

  D['m1-test-stages'] = {
    module: 1,
    fig: 'Fig. 2.6',
    title: 'Stages of Testing',
    questions: ['Process Activities: Software Validation (M1)'],
    drawSteps: [
      'Draw 3 ovals in a horizontal row: Component Testing → System Testing → Acceptance Testing.',
      'Add a top forward bypass arrow from Component Testing → Acceptance Testing and a bottom feedback arrow from Acceptance Testing back to Component Testing.'
    ],
    svg: wrap(620, 160, `
      <rect x="50" y="56" width="150" height="50" rx="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="125" y="78" text-anchor="middle" class="lbl d-bold">Component</text>
      <text x="125" y="95" text-anchor="middle" class="lbl d-bold">Testing</text>

      <rect x="235" y="56" width="150" height="50" rx="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="310" y="86" text-anchor="middle" class="lbl d-bold">System Testing</text>

      <rect x="420" y="56" width="150" height="50" rx="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="495" y="78" text-anchor="middle" class="lbl d-bold">Acceptance</text>
      <text x="495" y="95" text-anchor="middle" class="lbl d-bold">Testing</text>

      <line x1="200" y1="81" x2="233" y2="81" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="385" y1="81" x2="418" y2="81" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <polyline points="125,56 125,22 495,22 495,54" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="495,106 495,138 125,138 125,108" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
    `)
  };

  D['m1-vmodel'] = {
    module: 1,
    fig: 'Fig. 2.7',
    title: 'Testing Phases in a Plan-Driven Process (V-Model)',
    questions: ['Process Activities: Software Validation & V-Model (M1)'],
    drawSteps: [
      'Top row (left to right): Requirements Specification → System Specification → System Design → Detailed Design.',
      'Far right center oval: Module and Unit Code and Test.',
      'Middle row (Test Plans): Acceptance Test Plan, System Integration Test Plan, Sub-System Integration Test Plan.',
      'Bottom row (right to left): Sub-System Integration Test → System Integration Test → Acceptance Test → Service.'
    ],
    svg: wrap(760, 290, `
      <!-- Top row -->
      <rect x="20" y="20" width="130" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="85" y="41" text-anchor="middle" class="lbl d-sm">Requirements</text>
      <text x="85" y="56" text-anchor="middle" class="lbl d-sm">Specification</text>

      <rect x="175" y="20" width="130" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="240" y="41" text-anchor="middle" class="lbl d-sm">System</text>
      <text x="240" y="56" text-anchor="middle" class="lbl d-sm">Specification</text>

      <rect x="330" y="20" width="130" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="395" y="41" text-anchor="middle" class="lbl d-sm">System</text>
      <text x="395" y="56" text-anchor="middle" class="lbl d-sm">Design</text>

      <rect x="485" y="20" width="130" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="550" y="41" text-anchor="middle" class="lbl d-sm">Detailed</text>
      <text x="550" y="56" text-anchor="middle" class="lbl d-sm">Design</text>

      <!-- Middle Test Plans -->
      <rect x="105" y="116" width="120" height="52" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="165" y="138" text-anchor="middle" class="lbl d-sm">Acceptance</text>
      <text x="165" y="154" text-anchor="middle" class="lbl d-sm">Test Plan</text>

      <rect x="260" y="116" width="130" height="52" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="325" y="133" text-anchor="middle" class="lbl d-sm">System</text>
      <text x="325" y="147" text-anchor="middle" class="lbl d-sm">Integration</text>
      <text x="325" y="161" text-anchor="middle" class="lbl d-sm">Test Plan</text>

      <rect x="420" y="116" width="135" height="52" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="487" y="133" text-anchor="middle" class="lbl d-sm">Sub-System</text>
      <text x="487" y="147" text-anchor="middle" class="lbl d-sm">Integration</text>
      <text x="487" y="161" text-anchor="middle" class="lbl d-sm">Test Plan</text>

      <!-- Right vertex -->
      <ellipse cx="672" cy="142" rx="74" ry="34" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="672" y="138" text-anchor="middle" class="lbl d-sm">Module &amp; Unit</text>
      <text x="672" y="153" text-anchor="middle" class="lbl d-sm">Code and Test</text>

      <!-- Bottom row -->
      <ellipse cx="66" cy="242" rx="46" ry="26" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="66" y="247" text-anchor="middle" class="lbl d-bold">Service</text>

      <rect x="148" y="218" width="122" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="209" y="239" text-anchor="middle" class="lbl d-sm">Acceptance</text>
      <text x="209" y="254" text-anchor="middle" class="lbl d-sm">Test</text>

      <rect x="304" y="218" width="132" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="370" y="239" text-anchor="middle" class="lbl d-sm">System</text>
      <text x="370" y="254" text-anchor="middle" class="lbl d-sm">Integration Test</text>

      <rect x="468" y="218" width="142" height="48" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="539" y="239" text-anchor="middle" class="lbl d-sm">Sub-System</text>
      <text x="539" y="254" text-anchor="middle" class="lbl d-sm">Integration Test</text>

      <!-- Arrows top -->
      <line x1="150" y1="44" x2="173" y2="44" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="305" y1="44" x2="328" y2="44" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="460" y1="44" x2="483" y2="44" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="600" y1="68" x2="640" y2="110" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="640" y1="172" x2="595" y2="216" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <!-- Arrows bottom (right to left) -->
      <line x1="468" y1="242" x2="438" y2="242" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="304" y1="242" x2="272" y2="242" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="148" y1="242" x2="114" y2="242" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <!-- Vertical connectors through test plans -->
      <line x1="130" y1="68" x2="130" y2="114" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="200" y1="68" x2="200" y2="114" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="185" y1="168" x2="185" y2="216" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>

      <line x1="285" y1="68" x2="285" y2="114" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="360" y1="68" x2="360" y2="114" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="340" y1="168" x2="340" y2="216" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>

      <line x1="440" y1="68" x2="440" y2="114" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="525" y1="68" x2="525" y2="114" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="505" y1="168" x2="505" y2="216" stroke="var(--diag-muted)" stroke-width="1.3" marker-end="url(#arr)"/>
    `)
  };

  D['m1-evolution'] = {
    module: 1,
    fig: 'Fig. 2.8',
    title: 'System Evolution Process',
    questions: ['Process Activities: Software Evolution (M1)'],
    drawSteps: [
      'Top row: Define System Requirements ↔ Assess Existing Systems → Propose System Changes → Modify Systems.',
      'Bottom row: Existing Systems feeds into Assess Existing Systems; Modify Systems produces New System, which loops back to Assess Existing Systems.'
    ],
    svg: wrap(700, 190, `
      <rect x="25" y="34" width="136" height="48" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="93" y="55" text-anchor="middle" class="lbl d-sm">Define System</text>
      <text x="93" y="70" text-anchor="middle" class="lbl d-sm">Requirements</text>

      <rect x="195" y="34" width="136" height="48" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="263" y="55" text-anchor="middle" class="lbl d-sm">Assess Existing</text>
      <text x="263" y="70" text-anchor="middle" class="lbl d-sm">Systems</text>

      <rect x="365" y="34" width="136" height="48" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="433" y="55" text-anchor="middle" class="lbl d-sm">Propose System</text>
      <text x="433" y="70" text-anchor="middle" class="lbl d-sm">Changes</text>

      <rect x="535" y="34" width="136" height="48" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="603" y="55" text-anchor="middle" class="lbl d-sm">Modify</text>
      <text x="603" y="70" text-anchor="middle" class="lbl d-sm">Systems</text>

      <rect x="195" y="124" width="120" height="42" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="255" y="142" text-anchor="middle" class="lbl d-sm">Existing</text>
      <text x="255" y="157" text-anchor="middle" class="lbl d-sm">Systems</text>

      <rect x="543" y="124" width="120" height="42" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="603" y="142" text-anchor="middle" class="lbl d-bold">New</text>
      <text x="603" y="157" text-anchor="middle" class="lbl d-bold">System</text>

      <line x1="161" y1="58" x2="193" y2="58" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="331" y1="58" x2="363" y2="58" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="501" y1="58" x2="533" y2="58" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="603,34 603,14 93,14 93,32" fill="none" stroke="var(--diag-muted)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="255" y1="124" x2="255" y2="84" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="603" y1="82" x2="603" y2="122" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="543,145 300,145 300,84" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
    `)
  };

  /* ===================== MODULE 2 DIAGRAMS ===================== */

  D['m2-nfr-tree'] = {
    module: 2,
    fig: 'Fig. 4.3',
    title: 'Classification of Non-Functional Requirements',
    questions: ['SEE Feb 2025 Q3a: E-Commerce NFRs (5M)', 'IA-I Q4 & Q6: Banking & Library NFRs (10M)'],
    drawSteps: [
      'Root node: Non-Functional Requirements.',
      'Branch into 3 main categories: Product Requirements, Organizational Requirements, External Requirements.',
      'Under Product: Usability, Efficiency (→ Performance, Space), Dependability, Security. Under Organizational: Environmental, Operational, Development. Under External: Regulatory, Ethical, Legislative (→ Accounting, Safety/Security).'
    ],
    svg: wrap(780, 325, `
      <!-- Root -->
      <rect x="295" y="14" width="190" height="38" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="390" y="38" text-anchor="middle" class="lbl d-bold">Non-Functional Requirements</text>

      <!-- Level 1 -->
      <rect x="75" y="84" width="160" height="36" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="155" y="107" text-anchor="middle" class="lbl d-bold">Product Requirements</text>

      <rect x="300" y="84" width="180" height="36" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="390" y="107" text-anchor="middle" class="lbl d-bold">Organizational Req.</text>

      <rect x="545" y="84" width="160" height="36" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="625" y="107" text-anchor="middle" class="lbl d-bold">External Requirements</text>

      <!-- Root to L1 -->
      <line x1="390" y1="52" x2="390" y2="84" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <polyline points="155,84 155,68 625,68 625,84" fill="none" stroke="var(--diag-stroke)" stroke-width="1.5"/>

      <!-- Product children -->
      <rect x="14" y="160" width="76" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="52" y="182" text-anchor="middle" class="lbl d-xs">Usability</text>

      <rect x="98" y="160" width="76" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="136" y="182" text-anchor="middle" class="lbl d-xs">Efficiency</text>

      <rect x="182" y="160" width="82" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="223" y="182" text-anchor="middle" class="lbl d-xs">Dependability</text>

      <rect x="272" y="160" width="66" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="305" y="182" text-anchor="middle" class="lbl d-xs">Security</text>

      <line x1="155" y1="120" x2="155" y2="142" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <polyline points="52,160 52,142 305,142 305,160" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="136" y1="142" x2="136" y2="160" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="223" y1="142" x2="223" y2="160" stroke="var(--diag-stroke)" stroke-width="1.4"/>

      <!-- Efficiency sub-children -->
      <rect x="34" y="246" width="90" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="79" y="268" text-anchor="middle" class="lbl d-xs">Performance</text>
      <rect x="142" y="246" width="84" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="184" y="268" text-anchor="middle" class="lbl d-xs">Space</text>
      <line x1="136" y1="196" x2="136" y2="224" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <polyline points="79,246 79,224 184,224 184,246" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4"/>

      <!-- Org children -->
      <rect x="310" y="204" width="84" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="352" y="226" text-anchor="middle" class="lbl d-xs">Environmental</text>
      <rect x="400" y="204" width="76" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="438" y="226" text-anchor="middle" class="lbl d-xs">Operational</text>
      <rect x="482" y="204" width="80" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="522" y="226" text-anchor="middle" class="lbl d-xs">Development</text>
      <line x1="390" y1="120" x2="390" y2="186" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <polyline points="352,204 352,186 522,186 522,204" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="438" y1="186" x2="438" y2="204" stroke="var(--diag-stroke)" stroke-width="1.4"/>

      <!-- External children -->
      <rect x="525" y="156" width="78" height="34" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="564" y="177" text-anchor="middle" class="lbl d-xs">Regulatory</text>
      <rect x="610" y="156" width="66" height="34" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="643" y="177" text-anchor="middle" class="lbl d-xs">Ethical</text>
      <rect x="684" y="156" width="80" height="34" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="724" y="177" text-anchor="middle" class="lbl d-xs">Legislative</text>
      <line x1="625" y1="120" x2="625" y2="140" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <polyline points="564,156 564,140 724,140 724,156" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="643" y1="140" x2="643" y2="156" stroke="var(--diag-stroke)" stroke-width="1.4"/>

      <!-- Legislative sub-children -->
      <rect x="582" y="246" width="84" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="624" y="268" text-anchor="middle" class="lbl d-xs">Accounting</text>
      <rect x="676" y="246" width="90" height="36" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="721" y="268" text-anchor="middle" class="lbl d-xs">Safety/Security</text>
      <line x1="724" y1="190" x2="724" y2="224" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <polyline points="624,246 624,224 724,224 724,246" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4"/>
    `)
  };

  D['m2-re-spiral'] = {
    module: 2,
    fig: 'Fig. 4.12',
    title: 'Spiral View of the Requirements Engineering Process',
    questions: ['SEE Feb 2025 Q4a: Explain Requirements Engineering in detail (10M)'],
    drawSteps: [
      'Draw 3 radial lines from the center creating 3 sectors: Top (Requirements Specification), Right (Requirements Validation), Left (Requirements Elicitation).',
      'Draw 3 expanding clockwise spiral loops starting from "Start" at the center.',
      'Label stages spiraling outward: Feasibility Study → User Req Elicitation → Business Req Spec → Prototyping → User Req Spec → System Req Elicitation → System Req Spec & Modeling → Reviews → System Requirements Document.'
    ],
    svg: wrap(680, 355, `
      <!-- 3 sector dividers -->
      <line x1="340" y1="185" x2="180" y2="95" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="340" y1="185" x2="500" y2="95" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="340" y1="185" x2="340" y2="338" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <!-- Spiral -->
      <path d="M 340 185 C 340 155, 395 155, 395 190 C 395 230, 275 230, 275 182 C 275 122, 435 122, 435 188 C 435 268, 225 268, 225 182 C 225 84, 488 84, 488 188 C 488 308, 178 308, 178 182 C 178 44, 535 44, 535 188 C 535 322, 420 340, 340 340"
            fill="none" stroke="var(--diag-stroke)" stroke-width="1.9"/>

      <!-- Sector Labels -->
      <text x="340" y="24" text-anchor="middle" class="lbl d-bold">Requirements Specification</text>
      <text x="98" y="232" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="98" y="248" text-anchor="middle" class="lbl d-bold">Elicitation</text>
      <text x="598" y="232" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="598" y="248" text-anchor="middle" class="lbl d-bold">Validation</text>

      <!-- Loop labels -->
      <text x="312" y="182" text-anchor="middle" class="lbl d-xs">Start</text>
      <text x="380" y="200" text-anchor="middle" class="lbl d-xs">Feasibility</text>
      <text x="380" y="212" text-anchor="middle" class="lbl d-xs">Study</text>
      <text x="290" y="238" text-anchor="middle" class="lbl d-xs">User Req.</text>
      <text x="290" y="250" text-anchor="middle" class="lbl d-xs">Elicitation</text>
      <text x="340" y="138" text-anchor="middle" class="lbl d-xs">Business Req. Spec</text>
      <text x="415" y="248" text-anchor="middle" class="lbl d-xs">Prototyping</text>
      <text x="340" y="102" text-anchor="middle" class="lbl d-xs">User Req. Spec</text>
      <text x="218" y="226" text-anchor="middle" class="lbl d-xs">System Req.</text>
      <text x="218" y="238" text-anchor="middle" class="lbl d-xs">Elicitation</text>
      <text x="340" y="64" text-anchor="middle" class="lbl d-xs">System Req. Spec &amp; Modeling</text>
      <text x="455" y="294" text-anchor="middle" class="lbl d-xs">Reviews</text>

      <rect x="200" y="325" width="215" height="24" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="307" y="341" text-anchor="middle" class="lbl d-bold">System Requirements Document</text>
    `)
  };

  D['m2-elicitation'] = {
    module: 2,
    fig: 'Fig. 4.13',
    title: 'Requirements Elicitation and Analysis Process',
    questions: ['SEE Feb 2025 Q3c (10M)', 'IA-I Nov 2024 Q5: Hospital Management System (10M)'],
    drawSteps: [
      'Draw a circle (or diamond ring) connecting 4 rectangular boxes clockwise.',
      'Top: 1. Requirements Discovery → Right: 2. Requirements Classification and Organization → Bottom: 3. Requirements Prioritization and Negotiation → Left: 4. Requirements Specification → back to 1.'
    ],
    svg: wrap(620, 290, `
      <!-- Circular guide -->
      <circle cx="310" cy="145" r="96" fill="none" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <!-- Directional arrowheads on circle -->
      <polygon points="384,78 394,88 380,91" fill="var(--diag-arrow)"/>
      <polygon points="384,212 374,221 371,207" fill="var(--diag-arrow)"/>
      <polygon points="236,212 226,202 240,199" fill="var(--diag-arrow)"/>
      <polygon points="236,78 246,69 249,83" fill="var(--diag-arrow)"/>

      <rect x="218" y="22" width="184" height="52" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="310" y="45" text-anchor="middle" class="lbl d-bold">1. Requirements</text>
      <text x="310" y="62" text-anchor="middle" class="lbl d-bold">Discovery</text>

      <rect x="405" y="116" width="195" height="58" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="502" y="138" text-anchor="middle" class="lbl d-bold">2. Requirements</text>
      <text x="502" y="154" text-anchor="middle" class="lbl d-bold">Classification and</text>
      <text x="502" y="168" text-anchor="middle" class="lbl d-bold">Organization</text>

      <rect x="212" y="216" width="196" height="54" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="310" y="239" text-anchor="middle" class="lbl d-bold">3. Requirements</text>
      <text x="310" y="256" text-anchor="middle" class="lbl d-bold">Prioritization &amp; Negotiation</text>

      <rect x="20" y="118" width="188" height="54" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="114" y="142" text-anchor="middle" class="lbl d-bold">4. Requirements</text>
      <text x="114" y="159" text-anchor="middle" class="lbl d-bold">Specification</text>

      <text x="310" y="149" text-anchor="middle" class="d-sm" fill="var(--diag-muted)">Iterative Cycle</text>
    `)
  };

  D['m2-srs-users'] = {
    module: 2,
    fig: 'Fig. 4.6',
    title: 'Users of a Requirements Document (SRS)',
    questions: ['Software Requirements Document (SRS) (M2)', 'IA-I Q4: IEEE SRS for Banking App'],
    drawSteps: [
      'Draw 5 boxes stacked on the left for the 5 user groups: System Customers, Managers, System Engineers, System Test Engineers, System Maintenance Engineers.',
      'Draw 5 wider boxes on the right describing what each group uses the SRS for, connected by horizontal lines.'
    ],
    svg: wrap(700, 310, `
      ${[
        ['System Customers', 'Specify requirements, check they meet needs, and specify changes.'],
        ['Managers', 'Plan a bid for the system and plan the system development process.'],
        ['System Engineers', 'Understand what system is to be developed and design it.'],
        ['System Test Engineers', 'Develop validation tests for the system.'],
        ['System Maintenance Eng.', 'Understand the system and the relationships between its parts.']
      ].map((r, i) => {
        const y = 16 + i * 58;
        return `
          <rect x="24" y="${y}" width="186" height="44" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
          <text x="117" y="${y + 27}" text-anchor="middle" class="lbl d-bold">${r[0]}</text>
          <line x1="210" y1="${y + 22}" x2="262" y2="${y + 22}" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
          <rect x="264" y="${y}" width="412" height="44" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
          <text x="278" y="${y + 27}" class="lbl d-sm">${r[1]}</text>
        `;
      }).join('')}
    `)
  };

  D['m2-mhcpms-usecase'] = {
    module: 2,
    fig: 'Fig. 4.15',
    title: 'Use Cases for the MHC-PMS',
    questions: ['Requirements Specification: Use Cases (M2)'],
    drawSteps: [
      'Draw 4 stick-figure actors: Medical Receptionist (top-left), Nurse (bottom-left), Manager (top-right), Doctor (bottom-right).',
      'Draw 7 ovals: Register Patient, View Personal Info., View Record, Edit Record, Setup Consultation, Export Statistics, Generate Report.',
      'Connect each actor to its permitted use cases (e.g., Doctor connects to View Record, Edit Record, Setup Consultation, Generate Report).'
    ],
    svg: wrap(700, 320, `
      <!-- Helper stick figure macro -->
      <!-- Medical Receptionist (75, 70) -->
      <circle cx="75" cy="52" r="10" fill="none" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="75" y1="62" x2="75" y2="92" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="58" y1="74" x2="92" y2="74" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="75" y1="92" x2="62" y2="112" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="75" y1="92" x2="88" y2="112" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="75" y="128" text-anchor="middle" class="lbl d-sm">Medical</text>
      <text x="75" y="142" text-anchor="middle" class="lbl d-sm">Receptionist</text>

      <!-- Nurse (75, 225) -->
      <circle cx="75" cy="205" r="10" fill="none" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="75" y1="215" x2="75" y2="245" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="58" y1="227" x2="92" y2="227" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="75" y1="245" x2="62" y2="265" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="75" y1="245" x2="88" y2="265" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="75" y="282" text-anchor="middle" class="lbl d-sm">Nurse</text>

      <!-- Manager (475, 65) -->
      <circle cx="475" cy="48" r="10" fill="none" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="475" y1="58" x2="475" y2="88" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="458" y1="70" x2="492" y2="70" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="475" y1="88" x2="462" y2="108" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="475" y1="88" x2="488" y2="108" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="475" y="124" text-anchor="middle" class="lbl d-sm">Manager</text>

      <!-- Doctor (475, 225) -->
      <circle cx="475" cy="205" r="10" fill="none" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="475" y1="215" x2="475" y2="245" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="458" y1="227" x2="492" y2="227" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="475" y1="245" x2="462" y2="265" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="475" y1="245" x2="488" y2="265" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="475" y="282" text-anchor="middle" class="lbl d-sm">Doctor</text>

      <!-- Use cases -->
      <ellipse cx="275" cy="42" rx="74" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="275" y="47" text-anchor="middle" class="lbl d-sm">Register Patient</text>

      <ellipse cx="275" cy="102" rx="78" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="275" y="107" text-anchor="middle" class="lbl d-sm">View Personal Info.</text>

      <ellipse cx="275" cy="168" rx="68" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="275" y="173" text-anchor="middle" class="lbl d-sm">View Record</text>

      <ellipse cx="275" cy="230" rx="68" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="275" y="235" text-anchor="middle" class="lbl d-sm">Edit Record</text>

      <ellipse cx="275" cy="290" rx="76" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="275" y="295" text-anchor="middle" class="lbl d-sm">Setup Consultation</text>

      <ellipse cx="615" cy="48" rx="68" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="615" y="53" text-anchor="middle" class="lbl d-sm">Export Statistics</text>

      <ellipse cx="615" cy="128" rx="68" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="615" y="133" text-anchor="middle" class="lbl d-sm">Generate Report</text>

      <!-- Associations -->
      <line x1="95" y1="74" x2="201" y2="42" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="95" y1="78" x2="197" y2="102" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="95" y1="224" x2="207" y2="170" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="95" y1="228" x2="207" y2="230" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="455" y1="72" x2="353" y2="102" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="495" y1="68" x2="547" y2="48" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="495" y1="76" x2="554" y2="118" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="455" y1="220" x2="343" y2="172" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="455" y1="228" x2="343" y2="230" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="455" y1="236" x2="351" y2="288" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="495" y1="212" x2="578" y2="148" stroke="var(--diag-stroke)" stroke-width="1.4"/>
    `)
  };

  D['m2-req-change'] = {
    module: 2,
    fig: 'Fig. 4.17 & 4.18',
    title: 'Requirements Evolution & Change Management',
    questions: ['Requirements Management & Change Management (M2)'],
    drawSteps: [
      'Top diagram (Evolution): Initial Understanding → Initial Requirements → Changed Understanding → Changed Requirements over a Time arrow.',
      'Bottom diagram (Change Management): Identified Problem → [Problem Analysis & Change Specification] → [Change Analysis & Costing] → [Change Implementation] → Revised Requirements.'
    ],
    svg: wrap(740, 290, `
      <!-- Top: Evolution -->
      <text x="20" y="22" class="d-bold">A. Requirements Evolution (Fig. 4.17)</text>
      <rect x="110" y="34" width="165" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="192" y="51" text-anchor="middle" class="lbl d-sm">Initial Understanding</text>
      <text x="192" y="66" text-anchor="middle" class="lbl d-sm">of Problem</text>

      <rect x="440" y="34" width="175" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="527" y="51" text-anchor="middle" class="lbl d-sm">Changed Understanding</text>
      <text x="527" y="66" text-anchor="middle" class="lbl d-sm">of Problem</text>

      <rect x="110" y="96" width="165" height="36" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="192" y="119" text-anchor="middle" class="lbl d-sm">Initial Requirements</text>

      <rect x="440" y="96" width="175" height="36" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="527" y="119" text-anchor="middle" class="lbl d-sm">Changed Requirements</text>

      <line x1="192" y1="74" x2="192" y2="94" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="275,114 360,114 360,54 438,54" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="527" y1="74" x2="527" y2="94" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="95" y1="148" x2="640" y2="148" stroke="var(--diag-stroke)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="646" y="152" class="d-bold">Time</text>

      <!-- Bottom: Change Management -->
      <line x1="20" y1="170" x2="720" y2="170" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="20" y="192" class="d-bold">B. Requirements Change Management (Fig. 4.18)</text>

      <text x="68" y="231" text-anchor="middle" class="lbl d-sm">Identified</text>
      <text x="68" y="246" text-anchor="middle" class="lbl d-sm">Problem</text>
      <line x1="18" y1="254" x2="124" y2="254" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>

      <rect x="128" y="216" width="152" height="58" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="204" y="241" text-anchor="middle" class="lbl d-bold">Problem Analysis &amp;</text>
      <text x="204" y="258" text-anchor="middle" class="lbl d-bold">Change Specification</text>

      <line x1="280" y1="245" x2="310" y2="245" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>

      <rect x="314" y="216" width="136" height="58" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="382" y="241" text-anchor="middle" class="lbl d-bold">Change Analysis</text>
      <text x="382" y="258" text-anchor="middle" class="lbl d-bold">and Costing</text>

      <line x1="450" y1="245" x2="480" y2="245" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>

      <rect x="484" y="216" width="128" height="58" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="548" y="241" text-anchor="middle" class="lbl d-bold">Change</text>
      <text x="548" y="258" text-anchor="middle" class="lbl d-bold">Implementation</text>

      <line x1="612" y1="254" x2="718" y2="254" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="668" y="231" text-anchor="middle" class="lbl d-sm">Revised</text>
      <text x="668" y="246" text-anchor="middle" class="lbl d-sm">Requirements</text>
    `)
  };

  D['m2-plandriven-agile'] = {
    module: 2,
    fig: 'Fig. 3.2',
    title: 'Plan-Driven vs Agile Development Specification',
    questions: ['Agile Software Development: Plan-Driven vs Agile (M2)'],
    drawSteps: [
      'Top (Plan-Based Development): Requirements Engineering (with self-loop) → [Requirements Specification doc] → Design & Implementation (with self-loop), plus a long return arrow labeled "Requirements Change Requests".',
      'Bottom (Agile Development): Requirements Engineering and Design & Implementation connected directly in a tight continuous circular loop.'
    ],
    svg: wrap(680, 290, `
      <text x="36" y="24" class="d-bold">Plan-Based Development</text>
      <rect x="46" y="64" width="150" height="48" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="121" y="85" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="121" y="101" text-anchor="middle" class="lbl d-bold">Engineering</text>
      <!-- Self loop 1 -->
      <path d="M 95 64 C 95 34, 185 34, 175 64" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="265" y="66" width="145" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="337" y="85" text-anchor="middle" class="lbl d-sm">Requirements</text>
      <text x="337" y="100" text-anchor="middle" class="lbl d-sm">Specification</text>

      <rect x="478" y="64" width="160" height="48" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="558" y="85" text-anchor="middle" class="lbl d-bold">Design and</text>
      <text x="558" y="101" text-anchor="middle" class="lbl d-bold">Implementation</text>
      <!-- Self loop 2 -->
      <path d="M 528 64 C 528 34, 618 34, 608 64" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <line x1="196" y1="88" x2="263" y2="88" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="410" y1="88" x2="476" y2="88" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <path d="M 558 112 C 470 154, 210 154, 121 114" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="340" y="156" text-anchor="middle" class="lbl d-sm">Requirements Change Requests</text>

      <!-- Divider -->
      <line x1="25" y1="178" x2="655" y2="178" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Bottom Agile -->
      <text x="36" y="202" class="d-bold">Agile Development</text>
      <rect x="135" y="218" width="160" height="48" rx="20" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="215" y="239" text-anchor="middle" class="lbl d-bold">Requirements</text>
      <text x="215" y="255" text-anchor="middle" class="lbl d-bold">Engineering</text>

      <rect x="385" y="218" width="165" height="48" rx="20" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="467" y="239" text-anchor="middle" class="lbl d-bold">Design and</text>
      <text x="467" y="255" text-anchor="middle" class="lbl d-bold">Implementation</text>

      <path d="M 275 218 C 315 188, 365 188, 405 218" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <path d="M 405 266 C 365 292, 315 292, 275 266" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
    `)
  };

  D['m2-xp-cycle'] = {
    module: 2,
    fig: 'Fig. 3.3',
    title: 'The Extreme Programming (XP) Release Cycle',
    questions: ['Agile Development Techniques: Extreme Programming (M2)'],
    drawSteps: [
      'Draw 6 rounded boxes in a clockwise 2×3 rectangular loop.',
      'Top row (left → right): Select User Stories for this Release → Break Down Stories to Tasks → Plan Release.',
      'Bottom row (right → left): Develop/Integrate/Test Software → Release Software → Evaluate System → arrow back up to Select User Stories.'
    ],
    svg: wrap(700, 235, `
      <rect x="40" y="24" width="170" height="64" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="125" y="47" text-anchor="middle" class="lbl d-bold">Select User</text>
      <text x="125" y="63" text-anchor="middle" class="lbl d-bold">Stories for this</text>
      <text x="125" y="79" text-anchor="middle" class="lbl d-bold">Release</text>

      <rect x="265" y="28" width="170" height="56" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="350" y="53" text-anchor="middle" class="lbl d-bold">Break Down</text>
      <text x="350" y="70" text-anchor="middle" class="lbl d-bold">Stories to Tasks</text>

      <rect x="490" y="28" width="170" height="56" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="575" y="61" text-anchor="middle" class="lbl d-bold">Plan Release</text>

      <rect x="490" y="148" width="170" height="64" rx="20" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="575" y="171" text-anchor="middle" class="lbl d-bold">Develop /</text>
      <text x="575" y="187" text-anchor="middle" class="lbl d-bold">Integrate /</text>
      <text x="575" y="203" text-anchor="middle" class="lbl d-bold">Test Software</text>

      <rect x="265" y="152" width="170" height="56" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="350" y="177" text-anchor="middle" class="lbl d-bold">Release</text>
      <text x="350" y="194" text-anchor="middle" class="lbl d-bold">Software</text>

      <rect x="40" y="152" width="170" height="56" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="125" y="177" text-anchor="middle" class="lbl d-bold">Evaluate</text>
      <text x="125" y="194" text-anchor="middle" class="lbl d-bold">System</text>

      <line x1="210" y1="56" x2="263" y2="56" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="435" y1="56" x2="488" y2="56" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="575" y1="84" x2="575" y2="146" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="490" y1="180" x2="437" y2="180" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="265" y1="180" x2="212" y2="180" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="125" y1="152" x2="125" y2="90" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
    `)
  };
})(window.SEPM.diagrams);
