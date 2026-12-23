/* BCS501 SEPM Study Guide — Blueprint SVG Diagrams (Module 3: System Models & Architectural Design) */
window.SEPM = window.SEPM || {};
window.SEPM.diagrams = window.SEPM.diagrams || {};

(function (D) {
  const DEFS = `
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diag-arrow)"/>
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

  function stickFigure(x, y, label1, label2) {
    return `
      <circle cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x}" y1="${y+9}" x2="${x}" y2="${y+36}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x-14}" y1="${y+20}" x2="${x+14}" y2="${y+20}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x}" y1="${y+36}" x2="${x-12}" y2="${y+54}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x}" y1="${y+36}" x2="${x+12}" y2="${y+54}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="${x}" y="${y+70}" text-anchor="middle" class="lbl d-sm">${label1}</text>
      ${label2 ? `<text x="${x}" y="${y+84}" text-anchor="middle" class="lbl d-sm">${label2}</text>` : ''}
    `;
  }

  /* ===================== MODULE 3 DIAGRAMS ===================== */

  D['m3-mhcpms-context'] = {
    module: 3,
    fig: 'Fig. 5.1',
    title: 'Context Model of the MHC-PMS',
    questions: ['Context Models & System Boundaries (M3)'],
    drawSteps: [
      'Draw the central box: «system» MHC-PMS.',
      'Surround it with 6 external «system» boxes: Top (Patient Record System), Bottom (Appointments System), Left (Management Reporting System, HC Statistics System), Right (Admissions System, Prescription System).',
      'Connect each external system box to MHC-PMS with solid lines (no arrows needed in a structural context model).'
    ],
    svg: wrap(680, 290, `
      <!-- Center -->
      <rect x="260" y="114" width="160" height="58" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="340" y="137" text-anchor="middle" class="d-mono">«system»</text>
      <text x="340" y="157" text-anchor="middle" class="lbl d-bold">MHC-PMS</text>

      <!-- Top -->
      <rect x="255" y="16" width="170" height="56" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="340" y="37" text-anchor="middle" class="d-mono">«system»</text>
      <text x="340" y="55" text-anchor="middle" class="lbl d-sm">Patient Record System</text>

      <!-- Bottom -->
      <rect x="255" y="216" width="170" height="56" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="340" y="237" text-anchor="middle" class="d-mono">«system»</text>
      <text x="340" y="255" text-anchor="middle" class="lbl d-sm">Appointments System</text>

      <!-- Left Top -->
      <rect x="24" y="48" width="176" height="66" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="112" y="68" text-anchor="middle" class="d-mono">«system»</text>
      <text x="112" y="86" text-anchor="middle" class="lbl d-sm">Management Reporting</text>
      <text x="112" y="102" text-anchor="middle" class="lbl d-sm">System</text>

      <!-- Left Bottom -->
      <rect x="24" y="174" width="176" height="62" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="112" y="194" text-anchor="middle" class="d-mono">«system»</text>
      <text x="112" y="212" text-anchor="middle" class="lbl d-sm">HC Statistics</text>
      <text x="112" y="227" text-anchor="middle" class="lbl d-sm">System</text>

      <!-- Right Top -->
      <rect x="480" y="52" width="176" height="60" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="568" y="73" text-anchor="middle" class="d-mono">«system»</text>
      <text x="568" y="92" text-anchor="middle" class="lbl d-sm">Admissions System</text>

      <!-- Right Bottom -->
      <rect x="480" y="174" width="176" height="60" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="568" y="195" text-anchor="middle" class="d-mono">«system»</text>
      <text x="568" y="214" text-anchor="middle" class="lbl d-sm">Prescription System</text>

      <!-- Lines -->
      <line x1="340" y1="72" x2="340" y2="114" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <line x1="340" y1="172" x2="340" y2="216" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <polyline points="200,82 292,82 292,114" fill="none" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <polyline points="200,205 292,205 292,172" fill="none" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <polyline points="480,82 388,82 388,114" fill="none" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <polyline points="480,205 388,205 388,172" fill="none" stroke="var(--diag-stroke)" stroke-width="1.6"/>
    `)
  };

  D['m3-detention-activity'] = {
    module: 3,
    fig: 'Fig. 5.2',
    title: 'UML Activity Diagram — Involuntary Detention Process',
    questions: ['Context Models: Process Model / Activity Diagram (M3)'],
    drawSteps: [
      'Start (filled dot) → Confirm Detention Decision → Horizontal Fork bar splitting into Inform Patient of Rights AND Record Detention Decision (linked to «system» MHC-PMS).',
      'Join bar → Decision diamond: [Dangerous] goes to Find Secure Place → [Available] Transfer to Secure Hospital OR [Not Available] Transfer to Police Station; [Not Dangerous] goes to Admit to Hospital (linked to «system» Admissions System).',
      'Merge bar splits into 3 parallel final actions: Inform Social Care, Inform Next of Kin, Update Register (linked to «system» MHC-PMS) → Join bar → End (double circle).'
    ],
    svg: wrap(780, 340, `
      <!-- Start -->
      <circle cx="72" cy="24" r="9" fill="var(--diag-stroke)"/>
      <line x1="72" y1="33" x2="72" y2="50" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <rect x="18" y="52" width="108" height="46" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="72" y="71" text-anchor="middle" class="lbl d-xs">Confirm</text>
      <text x="72" y="84" text-anchor="middle" class="lbl d-xs">Detention</text>
      <text x="72" y="95" text-anchor="middle" class="lbl d-xs">Decision</text>

      <line x1="72" y1="98" x2="72" y2="116" stroke="var(--diag-arrow)" stroke-width="1.5"/>
      <!-- Fork bar 1 -->
      <line x1="34" y1="118" x2="110" y2="118" stroke="var(--diag-stroke)" stroke-width="4"/>

      <!-- Parallel 1 -->
      <polyline points="88,118 88,144 108,144" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="56,118 56,216 108,216" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="110" y="122" width="104" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="162" y="140" text-anchor="middle" class="lbl d-xs">Inform Patient</text>
      <text x="162" y="155" text-anchor="middle" class="lbl d-xs">of Rights</text>

      <rect x="110" y="194" width="104" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="162" y="212" text-anchor="middle" class="lbl d-xs">Record Detention</text>
      <text x="162" y="227" text-anchor="middle" class="lbl d-xs">Decision</text>

      <!-- System box 1 -->
      <rect x="110" y="274" width="104" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="162" y="292" text-anchor="middle" class="d-mono">«system»</text>
      <text x="162" y="308" text-anchor="middle" class="lbl d-xs">MHC-PMS</text>
      <line x1="162" y1="238" x2="162" y2="272" stroke="var(--diag-arrow)" stroke-width="1.3" marker-end="url(#arr)"/>

      <!-- Join bar 1 -->
      <line x1="214" y1="144" x2="236" y2="144" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="214" y1="216" x2="236" y2="216" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="238" y1="128" x2="238" y2="230" stroke="var(--diag-stroke)" stroke-width="4"/>

      <!-- Decision diamond -->
      <line x1="238" y1="184" x2="262" y2="184" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polygon points="278,168 294,184 278,200 262,184" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>

      <!-- Dangerous branch up -->
      <line x1="278" y1="168" x2="278" y2="118" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="315" y="148" text-anchor="middle" class="lbl d-xs">[Dangerous]</text>

      <rect x="232" y="74" width="96" height="42" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="280" y="92" text-anchor="middle" class="lbl d-xs">Find Secure</text>
      <text x="280" y="106" text-anchor="middle" class="lbl d-xs">Place</text>

      <!-- Not available / Available -->
      <polyline points="328,84 365,84 365,52 396,52" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="366" y="44" text-anchor="middle" class="lbl d-xs">[Not Available]</text>

      <polyline points="328,104 365,104 365,134 396,134" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="368" y="124" text-anchor="middle" class="lbl d-xs">[Available]</text>

      <!-- Not Dangerous branch -->
      <polyline points="278,200 278,224 396,224" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="334" y="242" text-anchor="middle" class="lbl d-xs">[Not Dangerous]</text>

      <!-- 3 Destination boxes -->
      <rect x="398" y="30" width="114" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="455" y="49" text-anchor="middle" class="lbl d-xs">Transfer to</text>
      <text x="455" y="64" text-anchor="middle" class="lbl d-xs">Police Station</text>

      <rect x="398" y="112" width="114" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="455" y="131" text-anchor="middle" class="lbl d-xs">Transfer to</text>
      <text x="455" y="146" text-anchor="middle" class="lbl d-xs">Secure Hospital</text>

      <rect x="398" y="202" width="114" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="455" y="221" text-anchor="middle" class="lbl d-xs">Admit to</text>
      <text x="455" y="236" text-anchor="middle" class="lbl d-xs">Hospital</text>

      <!-- Admissions system -->
      <rect x="398" y="274" width="114" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="455" y="292" text-anchor="middle" class="d-mono">«system»</text>
      <text x="455" y="308" text-anchor="middle" class="lbl d-xs">Admissions Sys.</text>
      <line x1="455" y1="246" x2="455" y2="272" stroke="var(--diag-arrow)" stroke-width="1.3" marker-end="url(#arr)"/>

      <!-- Sync bar 2 -->
      <line x1="512" y1="52" x2="544" y2="96" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="512" y1="134" x2="544" y2="134" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="512" y1="224" x2="544" y2="180" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="546" y1="68" x2="546" y2="236" stroke="var(--diag-stroke)" stroke-width="4"/>

      <!-- 3 final parallel actions -->
      <line x1="546" y1="90" x2="574" y2="90" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="546" y1="154" x2="574" y2="154" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="546" y1="218" x2="574" y2="218" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="576" y="68" width="106" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="629" y="87" text-anchor="middle" class="lbl d-xs">Inform</text>
      <text x="629" y="102" text-anchor="middle" class="lbl d-xs">Social Care</text>

      <rect x="576" y="132" width="106" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="629" y="151" text-anchor="middle" class="lbl d-xs">Inform</text>
      <text x="629" y="166" text-anchor="middle" class="lbl d-xs">Next of Kin</text>

      <rect x="576" y="196" width="106" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="629" y="215" text-anchor="middle" class="lbl d-xs">Update</text>
      <text x="629" y="230" text-anchor="middle" class="lbl d-xs">Register</text>

      <!-- MHC-PMS bottom right -->
      <rect x="576" y="274" width="106" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="629" y="292" text-anchor="middle" class="d-mono">«system»</text>
      <text x="629" y="308" text-anchor="middle" class="lbl d-xs">MHC-PMS</text>
      <line x1="629" y1="240" x2="629" y2="272" stroke="var(--diag-arrow)" stroke-width="1.3" marker-end="url(#arr)"/>

      <!-- Final Join & End -->
      <line x1="682" y1="90" x2="706" y2="90" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="682" y1="154" x2="706" y2="154" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="682" y1="218" x2="706" y2="218" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="708" y1="74" x2="708" y2="232" stroke="var(--diag-stroke)" stroke-width="4"/>
      <line x1="708" y1="154" x2="736" y2="154" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <circle cx="752" cy="154" r="12" fill="none" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <circle cx="752" cy="154" r="7" fill="var(--diag-stroke)"/>
    `)
  };

  D['m3-usecase-receptionist'] = {
    module: 3,
    fig: 'Fig. 5.3 & 5.5',
    title: 'UML Use Case Diagrams — Transfer Data & Medical Receptionist',
    questions: ['SEE Feb 2025 Q6a: Use-Case Diagram (10M)', 'Interaction Models: Use Cases (M3)'],
    drawSteps: [
      'Left (Fig 5.3): Medical Receptionist (stick figure) — (Transfer Data oval) — Patient Record System (stick figure, external system actor).',
      'Right (Fig 5.5): Medical Receptionist connected to 5 stacked use-case ovals: Register Patient, Unregister Patient, View Patient Info., Transfer Data, Contact Patient.'
    ],
    svg: wrap(740, 275, `
      <text x="16" y="20" class="d-bold">A. Transfer-Data Use Case (Fig. 5.3)</text>
      ${stickFigure(60, 105, 'Medical', 'Receptionist')}
      <ellipse cx="185" cy="128" rx="56" ry="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="185" y="133" text-anchor="middle" class="lbl d-sm">Transfer Data</text>
      ${stickFigure(308, 105, 'Patient Record', 'System')}
      <line x1="78" y1="128" x2="129" y2="128" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <line x1="241" y1="128" x2="290" y2="128" stroke="var(--diag-stroke)" stroke-width="1.5"/>

      <line x1="378" y1="16" x2="378" y2="262" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <text x="398" y="20" class="d-bold">B. Role: Medical Receptionist (Fig. 5.5)</text>
      ${stickFigure(440, 105, 'Medical', 'Receptionist')}
      ${['Register Patient', 'Unregister Patient', 'View Patient Info.', 'Transfer Data', 'Contact Patient'].map((u, i) => {
        const cy = 48 + i * 50;
        return `
          <ellipse cx="630" cy="${cy}" rx="84" ry="19" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
          <text x="630" y="${cy+5}" text-anchor="middle" class="lbl d-sm">${u}</text>
          <line x1="458" y1="128" x2="546" y2="${cy}" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        `;
      }).join('')}
    `)
  };

  D['m3-seq-viewinfo'] = {
    module: 3,
    fig: 'Fig. 5.6',
    title: 'Sequence Diagram — View Patient Information',
    questions: ['SEE Feb 2025 Q6a: Sequence Diagram (10M)', 'Interaction Models: Sequence Diagrams (M3)'],
    drawSteps: [
      'Place 4 lifelines left to right: Medical Receptionist (actor), P: PatientInfo, D: MHCPMS-DB, AS: Authorization.',
      'Draw messages downward in time order: ViewInfo(PID) → Report(Info, PID, UID) → Authorize(Info, UID) → dashed return Authorization.',
      'Draw an "Alt" combined fragment box split by a horizontal dashed line: top [Authorization OK] returns Patient Info; bottom [Authorization Fail] returns Error (No Access).'
    ],
    svg: wrap(700, 330, `
      ${stickFigure(75, 16, 'Medical Receptionist', '')}
      <!-- Object boxes -->
      <rect x="195" y="34" width="116" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="253" y="55" text-anchor="middle" class="lbl d-mono">P: PatientInfo</text>

      <rect x="355" y="34" width="132" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="421" y="55" text-anchor="middle" class="lbl d-mono">D: MHCPMS-DB</text>

      <rect x="526" y="34" width="140" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="596" y="55" text-anchor="middle" class="lbl d-mono">AS: Authorization</text>

      <!-- Lifelines -->
      <line x1="75" y1="92" x2="75" y2="318" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="253" y1="66" x2="253" y2="318" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="421" y1="66" x2="421" y2="318" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="596" y1="66" x2="596" y2="318" stroke="var(--diag-muted)" stroke-width="1.4" stroke-dasharray="5 4"/>

      <!-- Activation bars -->
      <rect x="69" y="102" width="12" height="202" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <rect x="247" y="112" width="12" height="186" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <rect x="415" y="136" width="12" height="156" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <rect x="590" y="160" width="12" height="34" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>

      <!-- Messages -->
      <line x1="81" y1="116" x2="245" y2="116" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="164" y="110" text-anchor="middle" class="lbl d-mono">ViewInfo (PID)</text>

      <line x1="259" y1="142" x2="413" y2="142" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="336" y="135" text-anchor="middle" class="lbl d-mono">Report (Info, PID, UID)</text>

      <line x1="427" y1="164" x2="588" y2="164" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="508" y="157" text-anchor="middle" class="lbl d-mono">Authorize (Info, UID)</text>

      <line x1="590" y1="190" x2="429" y2="190" stroke="var(--diag-arrow)" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="508" y="184" text-anchor="middle" class="lbl d-mono">Authorization</text>

      <!-- Alt Box -->
      <rect x="40" y="204" width="600" height="104" fill="none" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <polygon points="40,204 82,204 82,220 74,226 40,226" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="58" y="219" text-anchor="middle" class="d-bold">Alt</text>
      <text x="90" y="224" class="lbl d-mono">[Authorization OK]</text>
      <line x1="415" y1="242" x2="261" y2="242" stroke="var(--diag-arrow)" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="338" y="236" text-anchor="middle" class="lbl d-mono">Patient Info</text>

      <line x1="40" y1="258" x2="640" y2="258" stroke="var(--diag-stroke)" stroke-width="1.4" stroke-dasharray="6 4"/>
      <text x="90" y="275" class="lbl d-mono">[Authorization Fail]</text>
      <line x1="415" y1="290" x2="261" y2="290" stroke="var(--diag-arrow)" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="338" y="284" text-anchor="middle" class="lbl d-mono">Error (No Access)</text>
    `)
  };

  D['m3-seq-transfer'] = {
    module: 3,
    fig: 'Fig. 5.7',
    title: 'Sequence Diagram — Transfer Data to PRS',
    questions: ['Interaction Models: Transfer Data Sequence Diagram (M3)'],
    drawSteps: [
      'Lifelines: Medical Receptionist, P: PatientInfo, D: MHCPMS-DB, AS: Authorization, PRS (right actor).',
      'Top: Receptionist calls Login() directly on PRS and receives OK.',
      'Alt box: [SendInfo] UpdateInfo() → UpdatePRS(UID) → Authorize → Update(PID) → Update OK → Message(OK). [SendSummary] UpdateSummary() → Summarize(UID) → Authorize → creates new :Summary object → Update(PID) on PRS → Update OK → Message(OK).',
      'Bottom: Receptionist calls Logout() on PRS.'
    ],
    svg: wrap(750, 390, `
      ${stickFigure(62, 12, 'Receptionist', '')}
      <rect x="140" y="30" width="106" height="28" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="193" y="49" text-anchor="middle" class="lbl d-mono">P: PatientInfo</text>
      <rect x="266" y="30" width="116" height="28" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="324" y="49" text-anchor="middle" class="lbl d-mono">D: MHCPMS-DB</text>
      <rect x="400" y="30" width="124" height="28" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="462" y="49" text-anchor="middle" class="lbl d-mono">AS: Authorization</text>
      ${stickFigure(685, 12, 'PRS', '')}

      <!-- Lifelines -->
      <line x1="62" y1="86" x2="62" y2="380" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="193" y1="58" x2="193" y2="380" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="324" y1="58" x2="324" y2="380" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="462" y1="58" x2="462" y2="380" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="685" y1="86" x2="685" y2="380" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>

      <!-- Activation -->
      <rect x="57" y="92" width="10" height="278" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="680" y="96" width="10" height="274" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="188" y="152" width="10" height="190" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="319" y="164" width="10" height="176" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>

      <!-- Login / OK -->
      <line x1="67" y1="100" x2="678" y2="100" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="580" y="95" class="lbl d-mono">Login()</text>
      <line x1="680" y1="116" x2="69" y2="116" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="128" y="112" class="lbl d-mono">OK</text>

      <!-- Alt Box -->
      <rect x="36" y="128" width="684" height="218" fill="none" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <polygon points="36,128 74,128 74,144 66,150 36,150" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <text x="53" y="143" text-anchor="middle" class="d-bold">Alt</text>
      <text x="82" y="144" class="lbl d-mono">[SendInfo]</text>

      <line x1="67" y1="158" x2="186" y2="158" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="126" y="154" text-anchor="middle" class="lbl d-xs">UpdateInfo()</text>
      <line x1="198" y1="170" x2="317" y2="170" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="258" y="166" text-anchor="middle" class="lbl d-xs">Update PRS(UID)</text>
      <line x1="329" y1="182" x2="460" y2="182" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="394" y="178" text-anchor="middle" class="lbl d-xs">Authorize(TF,UID)</text>
      <line x1="460" y1="196" x2="331" y2="196" stroke="var(--diag-arrow)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <text x="394" y="192" text-anchor="middle" class="lbl d-xs">Authorization</text>
      <line x1="329" y1="208" x2="678" y2="208" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="580" y="204" text-anchor="middle" class="lbl d-xs">Update(PID)</text>
      <line x1="680" y1="220" x2="331" y2="220" stroke="var(--diag-arrow)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <text x="580" y="217" text-anchor="middle" class="lbl d-xs">Update OK</text>
      <line x1="319" y1="230" x2="200" y2="230" stroke="var(--diag-arrow)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <text x="260" y="227" text-anchor="middle" class="lbl d-xs">Message(OK)</text>

      <!-- Divider -->
      <line x1="36" y1="240" x2="720" y2="240" stroke="var(--diag-stroke)" stroke-width="1.3" stroke-dasharray="6 4"/>
      <text x="82" y="255" class="lbl d-mono">[SendSummary]</text>

      <line x1="67" y1="266" x2="186" y2="266" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="126" y="262" text-anchor="middle" class="lbl d-xs">UpdateSummary()</text>
      <line x1="198" y1="278" x2="317" y2="278" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="258" y="274" text-anchor="middle" class="lbl d-xs">Summarize(UID)</text>
      <line x1="329" y1="290" x2="460" y2="290" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="394" y="286" text-anchor="middle" class="lbl d-xs">Authorize(TF,UID)</text>
      <line x1="460" y1="302" x2="331" y2="302" stroke="var(--diag-arrow)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>

      <!-- Created :Summary object -->
      <rect x="530" y="294" width="84" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="572" y="310" text-anchor="middle" class="lbl d-mono">:Summary</text>
      <line x1="329" y1="308" x2="528" y2="308" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="572" y1="318" x2="572" y2="344" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="576" y1="324" x2="678" y2="324" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="628" y="320" text-anchor="middle" class="lbl d-xs">Update(PID)</text>
      <line x1="680" y1="336" x2="578" y2="336" stroke="var(--diag-arrow)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <text x="628" y="334" text-anchor="middle" class="lbl d-xs">Update OK</text>
      <line x1="319" y1="336" x2="200" y2="336" stroke="var(--diag-arrow)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
      <text x="260" y="333" text-anchor="middle" class="lbl d-xs">Message(OK)</text>

      <!-- Logout -->
      <line x1="67" y1="364" x2="678" y2="364" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="540" y="359" class="lbl d-mono">Logout()</text>
    `)
  };

  D['m3-class-mhcpms'] = {
    module: 3,
    fig: 'Fig. 5.8, 5.9 & 5.10',
    title: 'UML Class Diagram — MHC-PMS Associations & Consultation Class',
    questions: ['Structural Models: Class Diagrams & Associations (M3)'],
    drawSteps: [
      'Left (Fig 5.9): Place Patient at the center connected to Consultant (1 Referred-to 1..*), Condition (1..* Diagnosed-with 1..*), General Practitioner (1 Referred-by 1..*), Consultation (1..* Attends 1..*).',
      'Connect Consultation to Hospital Doctor (1..4 Runs 1..*), Medication (1..* Prescribes 1..*), and Treatment (1..* Prescribes 1..*).',
      'Right (Fig 5.10): Draw a 3-compartment UML class box for Consultation: Top = Class Name, Middle = Attributes (Doctors, Date, Time, Clinic, Reason, Medication Prescribed...), Bottom = Operations (New(), Prescribe(), RecordNotes(), Transcribe()).'
    ],
    svg: wrap(760, 340, `
      <text x="16" y="20" class="d-bold">A. Classes &amp; Associations (Fig. 5.9)</text>

      <rect x="172" y="34" width="102" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="223" y="55" text-anchor="middle" class="lbl d-bold">Consultant</text>

      <rect x="20" y="114" width="96" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="68" y="135" text-anchor="middle" class="lbl d-bold">Condition</text>

      <rect x="172" y="114" width="102" height="32" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="223" y="135" text-anchor="middle" class="lbl d-bold">Patient</text>

      <rect x="348" y="110" width="114" height="40" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="405" y="128" text-anchor="middle" class="lbl d-sm">General</text>
      <text x="405" y="143" text-anchor="middle" class="lbl d-sm">Practitioner</text>

      <rect x="172" y="202" width="102" height="34" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="223" y="224" text-anchor="middle" class="lbl d-bold">Consultation</text>

      <rect x="358" y="182" width="104" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="410" y="203" text-anchor="middle" class="lbl d-bold">Medication</text>

      <rect x="358" y="232" width="104" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="410" y="253" text-anchor="middle" class="lbl d-bold">Treatment</text>

      <rect x="172" y="286" width="102" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="223" y="303" text-anchor="middle" class="lbl d-sm">Hospital</text>
      <text x="223" y="318" text-anchor="middle" class="lbl d-sm">Doctor</text>

      <!-- Associations & Multiplicities -->
      <line x1="223" y1="66" x2="223" y2="114" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="214" y="80" text-anchor="end" class="d-mono">1</text>
      <text x="214" y="108" text-anchor="end" class="d-mono">1..*</text>
      <text x="230" y="94" class="lbl d-xs">Referred-to</text>

      <line x1="116" y1="130" x2="172" y2="130" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="122" y="124" class="d-mono">1..*</text>
      <text x="152" y="124" class="d-mono">1..*</text>
      <text x="144" y="144" text-anchor="middle" class="lbl d-xs">Diagnosed-with</text>

      <line x1="274" y1="130" x2="348" y2="130" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="280" y="124" class="d-mono">1..*</text>
      <text x="336" y="124" class="d-mono">1</text>
      <text x="311" y="144" text-anchor="middle" class="lbl d-xs">Referred-by</text>

      <line x1="223" y1="146" x2="223" y2="202" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="214" y="160" text-anchor="end" class="d-mono">1..*</text>
      <text x="214" y="196" text-anchor="end" class="d-mono">1..*</text>
      <text x="230" y="178" class="lbl d-xs">Attends</text>

      <line x1="223" y1="236" x2="223" y2="286" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="214" y="250" text-anchor="end" class="d-mono">1..*</text>
      <text x="214" y="280" text-anchor="end" class="d-mono">1..4</text>
      <text x="230" y="266" class="lbl d-xs">Runs</text>

      <polyline points="274,212 315,212 315,198 358,198" fill="none" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="334" y="193" text-anchor="middle" class="lbl d-xs">Prescribes</text>
      <text x="342" y="210" class="d-mono">1..*</text>

      <polyline points="274,226 315,226 315,248 358,248" fill="none" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="334" y="243" text-anchor="middle" class="lbl d-xs">Prescribes</text>
      <text x="342" y="260" class="d-mono">1..*</text>

      <!-- Divider -->
      <line x1="484" y1="16" x2="484" y2="328" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Right: Fig 5.10 Consultation Class -->
      <text x="502" y="20" class="d-bold">B. 3-Part Class (Fig. 5.10)</text>
      <rect x="515" y="38" width="218" height="34" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="624" y="60" text-anchor="middle" class="lbl d-bold">Consultation</text>

      <rect x="515" y="72" width="218" height="148" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="528" y="92" class="lbl d-sm">Doctors</text>
      <text x="528" y="109" class="lbl d-sm">Date</text>
      <text x="528" y="126" class="lbl d-sm">Time</text>
      <text x="528" y="143" class="lbl d-sm">Clinic</text>
      <text x="528" y="160" class="lbl d-sm">Reason</text>
      <text x="528" y="177" class="lbl d-sm">Medication Prescribed</text>
      <text x="528" y="194" class="lbl d-sm">Treatment Prescribed</text>
      <text x="528" y="211" class="lbl d-sm">Voice Notes / Transcript</text>

      <rect x="515" y="220" width="218" height="92" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="528" y="240" class="lbl d-mono">New()</text>
      <text x="528" y="259" class="lbl d-mono">Prescribe()</text>
      <text x="528" y="278" class="lbl d-mono">RecordNotes()</text>
      <text x="528" y="297" class="lbl d-mono">Transcribe()</text>
    `)
  };

  D['m3-generalization-agg'] = {
    module: 3,
    fig: 'Fig. 5.11, 5.12 & 5.13',
    title: 'Generalization (Inheritance) & Aggregation in UML',
    questions: ['Structural Models: Generalization & Aggregation (M3)'],
    drawSteps: [
      'Left (Generalization — IS-A): Hollow triangle arrow points upward to superclass Doctor (Name, Phone#, E-mail | Register(), De-Register()). Subclasses: Hospital Doctor (Staff#, Pager#) and General Practitioner (Practice, Address). Hospital Doctor further generalizes Consultant & Team Doctor (→ Trainee, Qualified).',
      'Right (Aggregation — Whole/Part): Hollow diamond ◇ placed next to the whole (Patient Record), connected to Patient (1 to 1) and Consultation (1 to 1..*).'
    ],
    svg: wrap(750, 310, `
      <text x="16" y="20" class="d-bold">A. Generalization Hierarchy (Fig. 5.11 &amp; 5.12)</text>

      <!-- Doctor -->
      <rect x="148" y="34" width="146" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="221" y="51" text-anchor="middle" class="lbl d-bold">Doctor</text>
      <rect x="148" y="58" width="146" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="156" y="73" class="lbl d-xs">Name, Phone #, E-mail</text>
      <line x1="148" y1="80" x2="294" y2="80" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="156" y="95" class="lbl d-mono">Register(), De-Register()</text>

      <!-- Hospital Doctor -->
      <rect x="34" y="142" width="144" height="24" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="106" y="159" text-anchor="middle" class="lbl d-bold">Hospital Doctor</text>
      <rect x="34" y="166" width="144" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="42" y="185" class="lbl d-xs">Staff #, Pager #</text>

      <!-- General Practitioner -->
      <rect x="260" y="142" width="154" height="24" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="337" y="159" text-anchor="middle" class="lbl d-bold">General Practitioner</text>
      <rect x="260" y="166" width="154" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="268" y="185" class="lbl d-xs">Practice, Address</text>

      <!-- Generalization arrows to Doctor -->
      <polyline points="106,142 106,122 337,122 337,142" fill="none" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <line x1="221" y1="122" x2="221" y2="104" stroke="var(--diag-stroke)" stroke-width="1.5" marker-end="url(#tri-hollow)"/>

      <!-- Subclasses of Hospital Doctor -->
      <rect x="16" y="232" width="90" height="28" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="61" y="250" text-anchor="middle" class="lbl d-xs">Consultant</text>
      <rect x="130" y="232" width="96" height="28" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="178" y="250" text-anchor="middle" class="lbl d-xs">Team Doctor</text>
      <polyline points="61,232 61,214 178,214 178,232" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <line x1="106" y1="214" x2="106" y2="198" stroke="var(--diag-stroke)" stroke-width="1.4" marker-end="url(#tri-hollow)"/>

      <rect x="78" y="276" width="90" height="26" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <text x="123" y="293" text-anchor="middle" class="lbl d-xs">Trainee Doc.</text>
      <rect x="184" y="276" width="96" height="26" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <text x="232" y="293" text-anchor="middle" class="lbl d-xs">Qualified Doc.</text>
      <polyline points="123,276 123,268 232,268 232,276" fill="none" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <line x1="178" y1="268" x2="178" y2="262" stroke="var(--diag-stroke)" stroke-width="1.3" marker-end="url(#tri-hollow)"/>

      <!-- Divider -->
      <line x1="444" y1="16" x2="444" y2="300" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Right: Aggregation Fig 5.13 -->
      <text x="464" y="20" class="d-bold">B. Aggregation (Fig. 5.13)</text>
      <rect x="526" y="72" width="142" height="42" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="597" y="98" text-anchor="middle" class="lbl d-bold">Patient Record</text>
      <text x="597" y="62" text-anchor="middle" class="d-xs" fill="var(--diag-muted)">(Whole)</text>

      <!-- Hollow diamonds -->
      <polygon points="555,114 563,125 555,136 547,125" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <polygon points="639,114 647,125 639,136 631,125" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>

      <line x1="555" y1="136" x2="555" y2="196" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <line x1="639" y1="136" x2="639" y2="196" stroke="var(--diag-stroke)" stroke-width="1.6"/>

      <text x="544" y="150" text-anchor="end" class="d-mono">1</text>
      <text x="544" y="188" text-anchor="end" class="d-mono">1</text>
      <text x="650" y="150" class="d-mono">1</text>
      <text x="650" y="188" class="d-mono">1..*</text>

      <rect x="478" y="196" width="114" height="38" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="535" y="220" text-anchor="middle" class="lbl d-bold">Patient</text>

      <rect x="610" y="196" width="118" height="38" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="669" y="220" text-anchor="middle" class="lbl d-bold">Consultation</text>
      <text x="597" y="256" text-anchor="middle" class="d-xs" fill="var(--diag-muted)">(Parts — ◇ points to Whole)</text>
    `)
  };

  D['m3-datadriven'] = {
    module: 3,
    fig: 'Fig. 5.14 & 5.15',
    title: 'Data-Driven Behavioral Models — Insulin Pump & Order Processing',
    questions: ['Behavioral Models: Data-Driven Modeling (M3)'],
    drawSteps: [
      'Top (Insulin Pump Data-Flow / Activity Model): Blood Sugar Sensor → (Get Sensor Value) → Sensor Data → (Compute Sugar Level) → Blood Sugar Level → (Calculate Insulin Delivery) → Insulin Requirement → (Calculate Pump Commands) → Pump Control Commands → (Control Pump) → Insulin Pump.',
      'Bottom (Order Processing Sequence Model): Purchase Officer → :Order [Fillin(), Validate()] → Budget [Validation OK: Update(Amount)] → «datastore» Orders [Save()] → Supplier [Send()].'
    ],
    svg: wrap(760, 355, `
      <text x="16" y="20" class="d-bold">A. Data-Flow / Activity Model — Insulin Pump Operation</text>
      <!-- Top row -->
      <rect x="16" y="34" width="110" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="71" y="50" text-anchor="middle" class="lbl d-xs">Blood Sugar</text>
      <text x="71" y="64" text-anchor="middle" class="lbl d-xs">Sensor</text>

      <rect x="150" y="34" width="114" height="38" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="207" y="50" text-anchor="middle" class="lbl d-xs">Get Sensor</text>
      <text x="207" y="64" text-anchor="middle" class="lbl d-xs">Value</text>

      <rect x="288" y="34" width="96" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="336" y="50" text-anchor="middle" class="lbl d-xs">Sensor</text>
      <text x="336" y="64" text-anchor="middle" class="lbl d-xs">Data</text>

      <rect x="408" y="34" width="120" height="38" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="468" y="50" text-anchor="middle" class="lbl d-xs">Compute</text>
      <text x="468" y="64" text-anchor="middle" class="lbl d-xs">Sugar Level</text>

      <rect x="554" y="34" width="106" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="607" y="50" text-anchor="middle" class="lbl d-xs">Blood Sugar</text>
      <text x="607" y="64" text-anchor="middle" class="lbl d-xs">Level</text>

      <!-- Right middle -->
      <rect x="668" y="78" width="84" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="710" y="96" text-anchor="middle" class="lbl d-xs">Calculate</text>
      <text x="710" y="109" text-anchor="middle" class="lbl d-xs">Insulin</text>
      <text x="710" y="119" text-anchor="middle" class="lbl d-xs">Delivery</text>

      <!-- Second row (right to left) -->
      <rect x="554" y="128" width="106" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="607" y="144" text-anchor="middle" class="lbl d-xs">Insulin</text>
      <text x="607" y="158" text-anchor="middle" class="lbl d-xs">Requirement</text>

      <rect x="408" y="128" width="120" height="38" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="468" y="144" text-anchor="middle" class="lbl d-xs">Calculate Pump</text>
      <text x="468" y="158" text-anchor="middle" class="lbl d-xs">Commands</text>

      <rect x="280" y="128" width="104" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="332" y="144" text-anchor="middle" class="lbl d-xs">Pump Control</text>
      <text x="332" y="158" text-anchor="middle" class="lbl d-xs">Commands</text>

      <rect x="150" y="128" width="106" height="38" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="203" y="144" text-anchor="middle" class="lbl d-xs">Control</text>
      <text x="203" y="158" text-anchor="middle" class="lbl d-xs">Pump</text>

      <rect x="16" y="128" width="106" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="69" y="144" text-anchor="middle" class="lbl d-xs">Insulin</text>
      <text x="69" y="158" text-anchor="middle" class="lbl d-xs">Pump</text>

      <!-- Arrows Top -->
      <line x1="126" y1="53" x2="148" y2="53" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="264" y1="53" x2="286" y2="53" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="384" y1="53" x2="406" y2="53" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="528" y1="53" x2="552" y2="53" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="660,53 710,53 710,76" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="710,122 710,147 662,147" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="554" y1="147" x2="530" y2="147" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="408" y1="147" x2="386" y2="147" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="280" y1="147" x2="258" y2="147" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="150" y1="147" x2="124" y2="147" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <!-- Divider -->
      <line x1="16" y1="184" x2="744" y2="184" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Bottom: Order Processing Sequence -->
      <text x="16" y="204" class="d-bold">B. Sequence Model — Order Processing</text>
      <rect x="24" y="216" width="114" height="26" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="81" y="233" text-anchor="middle" class="lbl d-xs">Purchase Officer</text>
      <rect x="176" y="216" width="84" height="26" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="218" y="233" text-anchor="middle" class="lbl d-mono">:Order</text>
      <rect x="318" y="216" width="84" height="26" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="360" y="233" text-anchor="middle" class="lbl d-xs">Budget</text>
      <rect x="454" y="212" width="122" height="32" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="515" y="226" text-anchor="middle" class="d-mono">«datastore»</text>
      <text x="515" y="239" text-anchor="middle" class="lbl d-xs">Orders</text>
      <rect x="632" y="216" width="90" height="26" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="677" y="233" text-anchor="middle" class="lbl d-xs">Supplier</text>

      <!-- Lifelines -->
      <line x1="81" y1="242" x2="81" y2="346" stroke="var(--diag-muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="218" y1="242" x2="218" y2="346" stroke="var(--diag-muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="360" y1="242" x2="360" y2="346" stroke="var(--diag-muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="515" y1="244" x2="515" y2="346" stroke="var(--diag-muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="677" y1="242" x2="677" y2="346" stroke="var(--diag-muted)" stroke-width="1.2" stroke-dasharray="4 3"/>

      <!-- Messages -->
      <line x1="81" y1="262" x2="216" y2="262" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="148" y="257" text-anchor="middle" class="lbl d-mono">Fillin()</text>

      <path d="M 218 274 L 258 274 L 258 292 L 220 292" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="264" y="286" class="lbl d-mono">Validate()</text>

      <line x1="218" y1="308" x2="358" y2="308" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="288" y="303" text-anchor="middle" class="lbl d-xs">[OK] Update(Amount)</text>

      <line x1="218" y1="326" x2="513" y2="326" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="435" y="321" text-anchor="middle" class="lbl d-mono">Save()</text>

      <line x1="515" y1="340" x2="675" y2="340" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="595" y="335" text-anchor="middle" class="lbl d-mono">Send()</text>
    `)
  };

  D['m3-microwave-state'] = {
    module: 3,
    fig: 'Fig. 5.16',
    title: 'State Transition Diagram of a Microwave Oven',
    questions: ['IA-I Nov 2024 Q7: State Transition Diagram for Microwave Oven (10M)', 'Behavioral Models: Event-Driven Modeling (M3)'],
    drawSteps: [
      'Start (filled dot) → Waiting (Do: Display Time).',
      'Branch to Full Power (Do: Set Power = 600) on "Full Power", and Half Power (Do: Set Power = 300) on "Half Power" (allow switching between them).',
      'On "Timer", both lead to Set Time (Do: Get Number, Exit: Set Time) with a self-loop labeled "Number".',
      'From Set Time: "Door Open" → Disabled (Do: Display \'Not Ready\'/\'Waiting\'); "Door Closed" → Enabled (Do: Display \'Ready\'). Disabled ↔ Enabled on Door Closed / Door Open.',
      'From Enabled: "Start" → Operation (Do: Operate Oven). From Operation: "Door Open" → Disabled; "Cancel" or timer completion → Waiting → End (double circle).'
    ],
    svg: wrap(830, 395, `
      <!-- Start dot -->
      <circle cx="24" cy="158" r="9" fill="var(--diag-stroke)"/>
      <line x1="33" y1="158" x2="60" y2="158" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <!-- Waiting (initial) -->
      <rect x="62" y="128" width="104" height="58" rx="12" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="114" y="147" text-anchor="middle" class="lbl d-bold">Waiting</text>
      <line x1="62" y1="155" x2="166" y2="155" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="114" y="173" text-anchor="middle" class="lbl d-xs">Do: Display Time</text>

      <!-- Full Power -->
      <rect x="206" y="24" width="118" height="58" rx="12" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="265" y="43" text-anchor="middle" class="lbl d-bold">Full Power</text>
      <line x1="206" y1="51" x2="324" y2="51" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="265" y="69" text-anchor="middle" class="lbl d-xs">Do: Set Power=600</text>

      <!-- Half Power -->
      <rect x="206" y="236" width="118" height="58" rx="12" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="265" y="255" text-anchor="middle" class="lbl d-bold">Half Power</text>
      <line x1="206" y1="263" x2="324" y2="263" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="265" y="281" text-anchor="middle" class="lbl d-xs">Do: Set Power=300</text>

      <!-- Set Time -->
      <rect x="376" y="126" width="116" height="62" rx="12" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="434" y="145" text-anchor="middle" class="lbl d-bold">Set Time</text>
      <line x1="376" y1="152" x2="492" y2="152" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="434" y="167" text-anchor="middle" class="lbl d-xs">Do: Get Number</text>
      <text x="434" y="181" text-anchor="middle" class="lbl d-xs">Exit: Set Time</text>
      <!-- Self-loop Number -->
      <path d="M 434 126 L 434 94 L 510 94 L 510 142 L 494 142" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="474" y="86" text-anchor="middle" class="lbl d-xs d-halo">Number</text>

      <!-- Disabled -->
      <rect x="366" y="318" width="136" height="54" rx="12" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="434" y="336" text-anchor="middle" class="lbl d-bold">Disabled</text>
      <line x1="366" y1="343" x2="502" y2="343" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="434" y="360" text-anchor="middle" class="lbl d-xs">Do: Display 'Not Ready'</text>

      <!-- Enabled -->
      <rect x="546" y="218" width="116" height="54" rx="12" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="604" y="237" text-anchor="middle" class="lbl d-bold">Enabled</text>
      <line x1="546" y1="244" x2="662" y2="244" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="604" y="261" text-anchor="middle" class="lbl d-xs">Do: Display 'Ready'</text>

      <!-- Operation -->
      <rect x="614" y="76" width="118" height="56" rx="12" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="673" y="95" text-anchor="middle" class="lbl d-bold">Operation</text>
      <line x1="614" y1="102" x2="732" y2="102" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="673" y="120" text-anchor="middle" class="lbl d-xs">Do: Operate Oven</text>

      <!-- Waiting (final) -->
      <rect x="708" y="218" width="104" height="54" rx="12" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="760" y="237" text-anchor="middle" class="lbl d-bold">Waiting</text>
      <line x1="708" y1="244" x2="812" y2="244" stroke="var(--diag-stroke)" stroke-width="1"/>
      <text x="760" y="261" text-anchor="middle" class="lbl d-xs">Do: Display Time</text>

      <!-- End dot -->
      <line x1="760" y1="272" x2="760" y2="322" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <circle cx="760" cy="338" r="12" fill="none" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <circle cx="760" cy="338" r="7" fill="var(--diag-stroke)"/>

      <!-- Transitions -->
      <polyline points="114,128 114,53 204,53" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="152" y="45" text-anchor="middle" class="lbl d-xs d-halo">Full Power</text>

      <polyline points="114,186 114,265 204,265" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="152" y="257" text-anchor="middle" class="lbl d-xs d-halo">Half Power</text>

      <!-- Switch between Full and Half -->
      <line x1="246" y1="82" x2="246" y2="234" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="238" y="160" text-anchor="end" class="lbl d-xs d-halo">Half Power</text>
      <line x1="276" y1="236" x2="276" y2="84" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="284" y="160" class="lbl d-xs d-halo">Full Power</text>

      <!-- Power to Set Time -->
      <line x1="312" y1="82" x2="378" y2="132" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="358" y="98" class="lbl d-xs d-halo">Timer</text>
      <line x1="312" y1="236" x2="378" y2="180" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="354" y="220" class="lbl d-xs d-halo">Timer</text>

      <!-- Set Time to Disabled -->
      <line x1="434" y1="188" x2="434" y2="316" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="424" y="256" text-anchor="end" class="lbl d-xs d-halo">Door Open</text>

      <!-- Set Time to Enabled -->
      <polyline points="492,166 574,166 574,216" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="550" y="158" text-anchor="middle" class="lbl d-xs d-halo">Door Closed</text>

      <!-- Disabled -> Enabled -->
      <polyline points="502,336 588,336 588,274" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="546" y="328" text-anchor="middle" class="lbl d-xs d-halo">Door Closed</text>

      <!-- Enabled -> Operation -->
      <line x1="612" y1="218" x2="646" y2="134" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="616" y="176" text-anchor="end" class="lbl d-xs d-halo">Start</text>

      <!-- Operation -> Disabled (Door Open) -->
      <polyline points="673,132 673,356 504,356" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="642" y="372" text-anchor="middle" class="lbl d-xs d-halo">Door Open</text>

      <!-- Operation -> Waiting (Cancel) -->
      <polyline points="710,132 710,174 736,174 736,216" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="720" y="166" text-anchor="middle" class="lbl d-xs d-halo">Cancel</text>

      <!-- Operation -> Waiting (Cooking Complete) -->
      <polyline points="732,104 786,104 786,216" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="786" y="96" text-anchor="middle" class="lbl d-xs d-halo">Complete</text>
    `)
  };

  D['m3-packing-robot'] = {
    module: 3,
    fig: 'Fig. 6.1',
    title: 'Architecture of a Packing Robot Control System',
    questions: ['Architectural Design & Conceptual View (M3)'],
    drawSteps: [
      'Top-left: Vision System → Object Identification System (and arrow right to Arm & Gripper Controllers panel).',
      'Center vertical panel: Packaging Selection System ↔ Packing System.',
      'Bottom-right: Conveyor Controller connected bidirectionally to Packing System; Packing System also connects up to Arm & Gripper Controllers.'
    ],
    svg: wrap(680, 290, `
      <rect x="65" y="18" width="140" height="44" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="135" y="38" text-anchor="middle" class="lbl d-bold">Vision</text>
      <text x="135" y="53" text-anchor="middle" class="lbl d-bold">System</text>

      <rect x="65" y="92" width="140" height="50" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="135" y="110" text-anchor="middle" class="lbl d-sm">Object</text>
      <text x="135" y="124" text-anchor="middle" class="lbl d-sm">Identification</text>
      <text x="135" y="137" text-anchor="middle" class="lbl d-sm">System</text>

      <!-- Arm + Gripper panel -->
      <rect x="278" y="84" width="335" height="62" rx="5" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.3" stroke-dasharray="4 3"/>
      <rect x="294" y="96" width="140" height="40" rx="4" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="364" y="114" text-anchor="middle" class="lbl d-sm">Arm</text>
      <text x="364" y="129" text-anchor="middle" class="lbl d-sm">Controller</text>
      <rect x="458" y="96" width="140" height="40" rx="4" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="528" y="114" text-anchor="middle" class="lbl d-sm">Gripper</text>
      <text x="528" y="129" text-anchor="middle" class="lbl d-sm">Controller</text>

      <!-- Packaging panel -->
      <rect x="215" y="168" width="176" height="106" rx="5" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.3" stroke-dasharray="4 3"/>
      <rect x="232" y="176" width="142" height="44" rx="4" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="303" y="194" text-anchor="middle" class="lbl d-xs">Packaging</text>
      <text x="303" y="207" text-anchor="middle" class="lbl d-xs">Selection System</text>

      <rect x="232" y="232" width="142" height="36" rx="4" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="303" y="255" text-anchor="middle" class="lbl d-bold">Packing System</text>

      <!-- Conveyor -->
      <rect x="498" y="226" width="142" height="44" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="569" y="245" text-anchor="middle" class="lbl d-bold">Conveyor</text>
      <text x="569" y="261" text-anchor="middle" class="lbl d-bold">Controller</text>

      <!-- Arrows -->
      <line x1="135" y1="62" x2="135" y2="90" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="205,40 445,40 445,82" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="205" y1="117" x2="276" y2="117" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="135,142 135,212 213,212" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="303" y1="220" x2="303" y2="232" stroke="var(--diag-arrow)" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <polyline points="374,244 445,244 445,148" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="376" y1="254" x2="496" y2="254" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
    `)
  };

  D['m3-4plus1-views'] = {
    module: 3,
    fig: 'Kruchten 4+1',
    title: 'The 4+1 Architectural View Model',
    questions: ['Architectural Views: 4+1 View Model (M3)'],
    drawSteps: [
      'Draw 4 corner boxes: Top-Left (Logical View), Top-Right (Development View), Bottom-Left (Process View), Bottom-Right (Physical View).',
      'Draw a central oval "+1 Scenarios / Use Cases" connected to all 4 views, showing how use cases unify and validate all four perspectives.'
    ],
    svg: wrap(680, 265, `
      <rect x="34" y="20" width="210" height="72" rx="6" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="139" y="44" text-anchor="middle" class="lbl d-bold">1. Logical View</text>
      <text x="139" y="63" text-anchor="middle" class="d-xs">Key objects, classes &amp; relationships</text>
      <text x="139" y="78" text-anchor="middle" class="d-xs">(End-user functionality)</text>

      <rect x="436" y="20" width="210" height="72" rx="6" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="541" y="44" text-anchor="middle" class="lbl d-bold">3. Development View</text>
      <text x="541" y="63" text-anchor="middle" class="d-xs">Decomposition into modules/components</text>
      <text x="541" y="78" text-anchor="middle" class="d-xs">(Programmers &amp; managers)</text>

      <rect x="34" y="172" width="210" height="72" rx="6" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="139" y="196" text-anchor="middle" class="lbl d-bold">2. Process View</text>
      <text x="139" y="215" text-anchor="middle" class="d-xs">Runtime processes &amp; concurrency</text>
      <text x="139" y="230" text-anchor="middle" class="d-xs">(Performance &amp; availability)</text>

      <rect x="436" y="172" width="210" height="72" rx="6" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="541" y="196" text-anchor="middle" class="lbl d-bold">4. Physical View</text>
      <text x="541" y="215" text-anchor="middle" class="d-xs">Hardware &amp; software deployment</text>
      <text x="541" y="230" text-anchor="middle" class="d-xs">(System engineers)</text>

      <!-- Center +1 -->
      <ellipse cx="340" cy="132" rx="88" ry="38" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="340" y="128" text-anchor="middle" class="lbl d-bold">+1 Scenarios</text>
      <text x="340" y="145" text-anchor="middle" class="lbl d-sm">(Use Cases)</text>

      <line x1="268" y1="108" x2="215" y2="92" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="412" y1="108" x2="465" y2="92" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="268" y1="156" x2="215" y2="172" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="412" y1="156" x2="465" y2="172" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
    `)
  };

  D['m3-mvc'] = {
    module: 3,
    fig: 'Fig. 6.3 & 6.4',
    title: 'Model–View–Controller (MVC) Conceptual & Web Architecture',
    questions: ['Architectural Patterns: MVC Pattern (M3)'],
    drawSteps: [
      'Left (Fig 6.3 Conceptual MVC): Controller (top-left), View (top-right), Model (bottom-center). Arrows: View → Controller (User Events), Controller → View (View Selection), Controller → Model (State Change), View → Model (State Query), Model → View (Change Notification).',
      'Right (Fig 6.4 Web MVC): Add "Browser" oval on top connecting to Controller and View; Controller handles HTTP/Logic/Validation, View handles Dynamic Page/Forms, Model handles Business Logic & Database.'
    ],
    svg: wrap(780, 315, `
      <!-- Left: Conceptual MVC -->
      <text x="16" y="20" class="d-bold">A. Conceptual View of MVC (Fig. 6.3)</text>
      <rect x="20" y="38" width="150" height="84" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="20" y="38" width="150" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="95" y="55" text-anchor="middle" class="lbl d-bold">Controller</text>
      <text x="28" y="78" class="lbl d-xs">Maps User Actions</text>
      <text x="28" y="93" class="lbl d-xs">to Model Updates</text>
      <text x="28" y="109" class="lbl d-xs">Selects View</text>

      <rect x="228" y="38" width="144" height="84" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="228" y="38" width="144" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="300" y="55" text-anchor="middle" class="lbl d-bold">View</text>
      <text x="236" y="78" class="lbl d-xs">Renders Model</text>
      <text x="236" y="93" class="lbl d-xs">Requests Updates</text>
      <text x="236" y="109" class="lbl d-xs">Sends User Events</text>

      <rect x="118" y="212" width="158" height="84" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="118" y="212" width="158" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="197" y="229" text-anchor="middle" class="lbl d-bold">Model</text>
      <text x="126" y="252" class="lbl d-xs">Encapsulates State</text>
      <text x="126" y="268" class="lbl d-xs">Notifies View of</text>
      <text x="126" y="283" class="lbl d-xs">State Changes</text>

      <line x1="170" y1="74" x2="226" y2="74" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="198" y="68" text-anchor="middle" class="lbl d-xs">View Sel.</text>
      <line x1="228" y1="96" x2="172" y2="96" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="198" y="110" text-anchor="middle" class="lbl d-xs">User Events</text>

      <polyline points="80,122 80,254 116,254" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="74" y="190" text-anchor="end" class="lbl d-xs">State</text>
      <text x="74" y="203" text-anchor="end" class="lbl d-xs">Change</text>

      <polyline points="318,122 318,254 278,254" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="324" y="190" class="lbl d-xs">State</text>
      <text x="324" y="203" class="lbl d-xs">Query</text>

      <line x1="252" y1="212" x2="252" y2="124" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="246" y="168" text-anchor="end" class="lbl d-xs">Change</text>
      <text x="246" y="181" text-anchor="end" class="lbl d-xs">Notification</text>

      <!-- Divider -->
      <line x1="396" y1="16" x2="396" y2="302" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Right: Web App MVC -->
      <text x="412" y="20" class="d-bold">B. Web Application MVC (Fig. 6.4)</text>
      <ellipse cx="590" cy="48" rx="64" ry="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="590" y="53" text-anchor="middle" class="lbl d-bold">Browser</text>

      <rect x="414" y="96" width="144" height="74" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="414" y="96" width="144" height="22" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="486" y="111" text-anchor="middle" class="lbl d-bold">Controller</text>
      <text x="422" y="132" class="lbl d-xs">HTTP Processing</text>
      <text x="422" y="146" class="lbl d-xs">App Logic</text>
      <text x="422" y="160" class="lbl d-xs">Data Validation</text>

      <rect x="626" y="96" width="138" height="74" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="626" y="96" width="138" height="22" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="695" y="111" text-anchor="middle" class="lbl d-bold">View</text>
      <text x="634" y="134" class="lbl d-xs">Dynamic Page Gen.</text>
      <text x="634" y="150" class="lbl d-xs">Forms Management</text>

      <rect x="524" y="232" width="138" height="64" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <rect x="524" y="232" width="138" height="22" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="593" y="247" text-anchor="middle" class="lbl d-bold">Model</text>
      <text x="534" y="269" class="lbl d-xs">Business Logic</text>
      <text x="534" y="284" class="lbl d-xs">Database</text>

      <line x1="546" y1="62" x2="500" y2="94" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="680" y1="96" x2="634" y2="62" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="558" y1="126" x2="624" y2="126" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="591" y="121" text-anchor="middle" class="lbl d-xs">Form</text>
      <line x1="626" y1="146" x2="560" y2="146" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="591" y="160" text-anchor="middle" class="lbl d-xs">User Events</text>

      <polyline points="476,170 476,264 522,264" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="470" y="220" text-anchor="end" class="lbl d-xs">Update</text>
      <text x="470" y="233" text-anchor="end" class="lbl d-xs">Request</text>

      <polyline points="710,170 710,264 664,264" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="716" y="220" class="lbl d-xs">Refresh</text>
      <text x="716" y="233" class="lbl d-xs">Request</text>

      <line x1="646" y1="232" x2="646" y2="172" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="640" y="200" text-anchor="end" class="lbl d-xs">Change</text>
      <text x="640" y="213" text-anchor="end" class="lbl d-xs">Notif.</text>
    `)
  };

  D['m3-layered'] = {
    module: 3,
    fig: 'Fig. 6.6 & 6.7',
    title: 'Layered Architecture — Generic 4-Layer & LIBSYS 5-Layer',
    questions: ['Architectural Patterns: Layered Architecture (M3)'],
    drawSteps: [
      'Left (Generic 4-Layer): Stack 4 equal boxes top-to-bottom: (1) User Interface, (2) UI Management, Authentication & Authorization, (3) Core Business Logic / Application Functionality & System Utilities, (4) System Support (OS, Database, etc.).',
      'Right (LIBSYS 5-Layer): (1) Web Browser Interface, (2) LIBSYS Login | Forms & Query Manager | Print Manager, (3) Distributed Search | Document Retrieval | Rights Manager | Accounting, (4) Library Index, (5) DB1..DBn.'
    ],
    svg: wrap(760, 290, `
      <text x="16" y="20" class="d-bold">A. Generic Layered Architecture (Fig. 6.6)</text>
      ${[
        ['User Interface', ''],
        ['User Interface Management', 'Authentication and Authorization'],
        ['Core Business Logic / App Functionality', 'System Utilities'],
        ['System Support (OS, Database, etc.)', '']
      ].map((l, i) => {
        const y = 38 + i * 60;
        return `
          <rect x="20" y="${y}" width="320" height="48" rx="4" fill="${i===0?'var(--diag-accent-soft)':'var(--diag-highlight)'}" stroke="var(--diag-stroke)" stroke-width="1.6"/>
          <text x="180" y="${y + (l[1]?20:29)}" text-anchor="middle" class="lbl d-bold">${l[0]}</text>
          ${l[1] ? `<text x="180" y="${y + 37}" text-anchor="middle" class="lbl d-xs">${l[1]}</text>` : ''}
        `;
      }).join('')}

      <line x1="364" y1="16" x2="364" y2="278" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <text x="384" y="20" class="d-bold">B. Architecture of LIBSYS (Fig. 6.7)</text>
      <rect x="388" y="34" width="352" height="36" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="564" y="57" text-anchor="middle" class="lbl d-bold">Web Browser Interface</text>

      <rect x="388" y="80" width="352" height="42" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="444" y="105" text-anchor="middle" class="lbl d-xs">LIBSYS Login</text>
      <text x="564" y="105" text-anchor="middle" class="lbl d-xs">Forms &amp; Query Mgr</text>
      <text x="688" y="105" text-anchor="middle" class="lbl d-xs">Print Manager</text>

      <rect x="388" y="132" width="352" height="44" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="434" y="150" text-anchor="middle" class="lbl d-xs">Distributed</text>
      <text x="434" y="164" text-anchor="middle" class="lbl d-xs">Search</text>
      <text x="522" y="150" text-anchor="middle" class="lbl d-xs">Document</text>
      <text x="522" y="164" text-anchor="middle" class="lbl d-xs">Retrieval</text>
      <text x="610" y="150" text-anchor="middle" class="lbl d-xs">Rights</text>
      <text x="610" y="164" text-anchor="middle" class="lbl d-xs">Manager</text>
      <text x="698" y="158" text-anchor="middle" class="lbl d-xs">Accounting</text>

      <rect x="388" y="186" width="352" height="36" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="564" y="209" text-anchor="middle" class="lbl d-bold">Library Index</text>

      ${['DB1', 'DB2', 'DB3', 'DB4', 'DBn'].map((db, i) => `
        <rect x="${388 + i * 73}" y="234" width="60" height="38" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${418 + i * 73}" y="258" text-anchor="middle" class="lbl d-bold">${db}</text>
      `).join('')}
    `)
  };

  D['m3-repository'] = {
    module: 3,
    fig: 'Fig. 6.9',
    title: 'Repository Architecture for an IDE',
    questions: ['Architectural Patterns: Repository Pattern (M3)'],
    drawSteps: [
      'Draw the central box: "Project Repository".',
      'Surround it with 7 tools: UML Editors & Code Generators (top), Design Translator (left), Java Editor & Python Editor (right), Design Analyser & Report Generator (bottom).',
      'Connect every tool to the central Project Repository with bidirectional arrows — NO direct arrows between tools!'
    ],
    svg: wrap(680, 290, `
      <rect x="235" y="114" width="190" height="58" rx="5" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="2"/>
      <text x="330" y="140" text-anchor="middle" class="lbl d-bold">Project</text>
      <text x="330" y="157" text-anchor="middle" class="lbl d-bold">Repository</text>

      <rect x="195" y="18" width="115" height="46" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="252" y="38" text-anchor="middle" class="lbl d-sm">UML</text>
      <text x="252" y="53" text-anchor="middle" class="lbl d-sm">Editors</text>

      <rect x="350" y="18" width="115" height="46" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="407" y="38" text-anchor="middle" class="lbl d-sm">Code</text>
      <text x="407" y="53" text-anchor="middle" class="lbl d-sm">Generators</text>

      <rect x="34" y="118" width="128" height="50" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="98" y="140" text-anchor="middle" class="lbl d-sm">Design</text>
      <text x="98" y="156" text-anchor="middle" class="lbl d-sm">Translator</text>

      <rect x="520" y="64" width="126" height="46" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="583" y="84" text-anchor="middle" class="lbl d-sm">Java</text>
      <text x="583" y="99" text-anchor="middle" class="lbl d-sm">Editor</text>

      <rect x="520" y="176" width="126" height="46" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="583" y="196" text-anchor="middle" class="lbl d-sm">Python</text>
      <text x="583" y="211" text-anchor="middle" class="lbl d-sm">Editor</text>

      <rect x="195" y="222" width="115" height="48" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="252" y="243" text-anchor="middle" class="lbl d-sm">Design</text>
      <text x="252" y="258" text-anchor="middle" class="lbl d-sm">Analyser</text>

      <rect x="350" y="222" width="115" height="48" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="407" y="243" text-anchor="middle" class="lbl d-sm">Report</text>
      <text x="407" y="258" text-anchor="middle" class="lbl d-sm">Generator</text>

      <!-- Bidirectional links -->
      <line x1="270" y1="66" x2="270" y2="112" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="390" y1="66" x2="390" y2="112" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="164" y1="143" x2="233" y2="143" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="427" y1="132" x2="518" y2="88" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="427" y1="154" x2="518" y2="198" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="270" y1="174" x2="270" y2="220" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="390" y1="174" x2="390" y2="220" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
    `)
  };

  D['m3-client-server'] = {
    module: 3,
    fig: 'Fig. 6.11',
    title: 'Client–Server Architecture for a Film Library',
    questions: ['Architectural Patterns: Client–Server Architecture (M3)'],
    drawSteps: [
      'Top row: 4 rounded ovals — Client 1, Client 2, Client 3, Client 4.',
      'Middle horizontal bar: "Internet" (Network) with bidirectional arrows to all clients and servers.',
      'Bottom row: 4 divided server capsules — Catalogue Server (Library Catalogue), Video Server (Film Store), Picture Server (Photo Store), Web Server (Film & Photo Info.).'
    ],
    svg: wrap(700, 275, `
      ${['Client 1', 'Client 2', 'Client 3', 'Client 4'].map((c, i) => `
        <rect x="${42 + i * 165}" y="22" width="120" height="38" rx="19" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        <text x="${102 + i * 165}" y="46" text-anchor="middle" class="lbl d-bold">${c}</text>
        <line x1="${102 + i * 165}" y1="62" x2="${102 + i * 165}" y2="108" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      `).join('')}

      <rect x="42" y="110" width="615" height="36" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="350" y="133" text-anchor="middle" class="lbl d-bold">Internet (Network)</text>

      ${[
        ['Catalogue Server', 'Library Catalogue'],
        ['Video Server', 'Film Store'],
        ['Picture Server', 'Photo Store'],
        ['Web Server', 'Film & Photo Info.']
      ].map((s, i) => `
        <line x1="${102 + i * 165}" y1="148" x2="${102 + i * 165}" y2="188" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
        <rect x="${34 + i * 165}" y="190" width="136" height="68" rx="16" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        <text x="${102 + i * 165}" y="214" text-anchor="middle" class="lbl d-bold">${s[0]}</text>
        <line x1="${34 + i * 165}" y1="224" x2="${170 + i * 165}" y2="224" stroke="var(--diag-stroke)" stroke-width="1.2"/>
        <text x="${102 + i * 165}" y="245" text-anchor="middle" class="lbl d-xs">${s[1]}</text>
      `).join('')}
    `)
  };

  D['m3-pipe-filter'] = {
    module: 3,
    fig: 'Pipe & Filter',
    title: 'Pipe and Filter Architecture — Generic & Invoice Processing',
    questions: ['Architectural Patterns: Pipe and Filter Architecture (M3)'],
    drawSteps: [
      'Top (Generic): Input Data → [Filter 1: Process] → [Filter 2: Process] → Output (arrows represent pipes).',
      'Bottom (Invoice Processing Example): Invoice Received → [Filter 1: Validate Invoice] → [Filter 2: Calculate Amount] → [Filter 3: Generate Bill] → Processed Invoice.'
    ],
    svg: wrap(740, 225, `
      <text x="18" y="22" class="d-bold">A. Generic Pipe and Filter Flow</text>
      <text x="58" y="64" text-anchor="middle" class="lbl d-sm">Input Data</text>
      <line x1="100" y1="59" x2="152" y2="59" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <rect x="155" y="36" width="160" height="46" rx="6" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="235" y="56" text-anchor="middle" class="lbl d-bold">Filter 1</text>
      <text x="235" y="72" text-anchor="middle" class="d-xs">First Transformation</text>
      <line x1="315" y1="59" x2="380" y2="59" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <text x="348" y="51" text-anchor="middle" class="d-xs" fill="var(--diag-muted)">Pipe</text>
      <rect x="383" y="36" width="160" height="46" rx="6" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="463" y="56" text-anchor="middle" class="lbl d-bold">Filter 2</text>
      <text x="463" y="72" text-anchor="middle" class="d-xs">Next Transformation</text>
      <line x1="543" y1="59" x2="600" y2="59" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>
      <text x="646" y="64" text-anchor="middle" class="lbl d-sm">Output Data</text>

      <line x1="18" y1="104" x2="722" y2="104" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="18" y="128" class="d-bold">B. Example: Invoice Processing System</text>

      <rect x="18" y="148" width="102" height="52" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="69" y="171" text-anchor="middle" class="lbl d-xs">Invoice</text>
      <text x="69" y="186" text-anchor="middle" class="lbl d-xs">Received</text>

      <line x1="120" y1="174" x2="146" y2="174" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="148" y="146" width="136" height="56" rx="6" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="216" y="168" text-anchor="middle" class="lbl d-bold">Filter 1</text>
      <text x="216" y="185" text-anchor="middle" class="lbl d-xs">Validate Invoice</text>

      <line x1="284" y1="174" x2="310" y2="174" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="312" y="146" width="136" height="56" rx="6" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="380" y="168" text-anchor="middle" class="lbl d-bold">Filter 2</text>
      <text x="380" y="185" text-anchor="middle" class="lbl d-xs">Calculate Amount</text>

      <line x1="448" y1="174" x2="474" y2="174" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="476" y="146" width="128" height="56" rx="6" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="540" y="168" text-anchor="middle" class="lbl d-bold">Filter 3</text>
      <text x="540" y="185" text-anchor="middle" class="lbl d-xs">Generate Bill</text>

      <line x1="604" y1="174" x2="628" y2="174" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="630" y="148" width="96" height="52" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="678" y="171" text-anchor="middle" class="lbl d-xs">Processed</text>
      <text x="678" y="186" text-anchor="middle" class="lbl d-xs">Invoice</text>
    `)
  };

  D['m3-object-diag'] = {
    module: 3,
    fig: 'UML Object',
    title: 'UML Object Diagram — MHC-PMS Consultation Instance Snapshot',
    questions: ['SEE Feb 2025 Q6a: Use-Case, Sequence & Object Diagram (10M)'],
    drawSteps: [
      'Draw rectangles with underlined objectName : ClassName headers (underline distinguishes objects from classes!).',
      'Show concrete attribute values inside each box (e.g., p1 : Patient, c1 : Consultation with Date = "3 Oct 2026", d1 : HospitalDoctor).',
      'Connect objects with solid links showing runtime associations (Attends, Runs).'
    ],
    svg: wrap(680, 175, `
      <rect x="20" y="34" width="174" height="30" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="107" y="54" text-anchor="middle" class="lbl d-bold" text-decoration="underline">p1 : Patient</text>
      <rect x="20" y="64" width="174" height="66" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="30" y="84" class="lbl d-mono">patientID = "P104"</text>
      <text x="30" y="102" class="lbl d-mono">name = "Asha Rao"</text>
      <text x="30" y="120" class="lbl d-mono">age = 34</text>

      <line x1="194" y1="84" x2="254" y2="84" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="224" y="76" text-anchor="middle" class="lbl d-xs">Attends</text>

      <rect x="254" y="24" width="194" height="30" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="351" y="44" text-anchor="middle" class="lbl d-bold" text-decoration="underline">c1 : Consultation</text>
      <rect x="254" y="54" width="194" height="92" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="264" y="74" class="lbl d-mono">date = "3 Oct 2026"</text>
      <text x="264" y="92" class="lbl d-mono">time = "10:30 AM"</text>
      <text x="264" y="110" class="lbl d-mono">clinic = "Mental Health"</text>
      <text x="264" y="128" class="lbl d-mono">reason = "Follow-up"</text>

      <line x1="448" y1="84" x2="498" y2="84" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="473" y="76" text-anchor="middle" class="lbl d-xs">Runs</text>

      <rect x="498" y="34" width="164" height="30" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="580" y="54" text-anchor="middle" class="lbl d-bold" text-decoration="underline">d1 : HospitalDoctor</text>
      <rect x="498" y="64" width="164" height="66" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="508" y="84" class="lbl d-mono">name = "Dr. Menon"</text>
      <text x="508" y="102" class="lbl d-mono">staffNo = "HD-22"</text>
      <text x="508" y="120" class="lbl d-mono">pagerNo = "4410"</text>
    `)
  };
})(window.SEPM.diagrams);
