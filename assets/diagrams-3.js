/* BCS501 SEPM Study Guide — Blueprint SVG Diagrams (Modules 4 & 5 + Worked PYQ Scheduling Charts) */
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
    </defs>`;

  function wrap(w, h, body) {
    return `<svg class="bp-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${DEFS}${body}</svg>`;
  }

  function stickFigure(x, y, label1, label2) {
    return `
      <circle cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x}" y1="${y+9}" x2="${x}" y2="${y+35}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x-14}" y1="${y+20}" x2="${x+14}" y2="${y+20}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x}" y1="${y+35}" x2="${x-11}" y2="${y+52}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <line x1="${x}" y1="${y+35}" x2="${x+11}" y2="${y+52}" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="${x}" y="${y+67}" text-anchor="middle" class="lbl d-xs">${label1}</text>
      ${label2 ? `<text x="${x}" y="${y+80}" text-anchor="middle" class="lbl d-xs">${label2}</text>` : ''}
    `;
  }

  /* ===================== MODULE 4 DIAGRAMS ===================== */

  D['m4-ws-context-usecase'] = {
    module: 4,
    fig: 'Fig. 7.1 & 7.2',
    title: 'Weather Station — System Context & Use Cases',
    questions: ['Object-Oriented Design using UML: Weather Station (M4)'],
    drawSteps: [
      'Left (Context Model Fig 7.1): Diamond layout of 4 boxes — Control System (top), Weather Information System (left), Weather Station (right), Satellite (bottom) with multiplicities 1 and 1..n.',
      'Right (Use Cases Fig 7.2): Weather Information System connects to Report Weather & Report Status; Control System connects to Restart, Shutdown, Reconfigure, Powersave, Remote Control.'
    ],
    svg: wrap(760, 295, `
      <text x="16" y="20" class="d-bold">A. System Context (Fig. 7.1)</text>
      <rect x="132" y="42" width="110" height="42" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="187" y="60" text-anchor="middle" class="lbl d-sm">Control</text>
      <text x="187" y="75" text-anchor="middle" class="lbl d-sm">System</text>

      <rect x="16" y="122" width="116" height="52" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="74" y="140" text-anchor="middle" class="lbl d-xs">Weather</text>
      <text x="74" y="154" text-anchor="middle" class="lbl d-xs">Information</text>
      <text x="74" y="167" text-anchor="middle" class="lbl d-xs">System</text>

      <rect x="242" y="126" width="108" height="44" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="296" y="146" text-anchor="middle" class="lbl d-bold">Weather</text>
      <text x="296" y="161" text-anchor="middle" class="lbl d-bold">Station</text>

      <rect x="132" y="220" width="110" height="38" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="187" y="244" text-anchor="middle" class="lbl d-sm">Satellite</text>

      <!-- Connections + multiplicities -->
      <line x1="132" y1="68" x2="74" y2="122" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="122" y="64" class="d-mono">1</text><text x="80" y="114" class="d-mono">1</text>

      <line x1="242" y1="68" x2="296" y2="126" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="248" y="64" class="d-mono">1</text><text x="282" y="118" class="d-mono">1..n</text>

      <line x1="132" y1="148" x2="242" y2="148" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="138" y="142" class="d-mono">1</text><text x="216" y="142" class="d-mono">1..n</text>

      <line x1="74" y1="174" x2="132" y2="236" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="74" y="190" class="d-mono">1</text><text x="118" y="236" class="d-mono">1</text>

      <line x1="296" y1="170" x2="242" y2="236" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="280" y="186" class="d-mono">1..n</text><text x="248" y="236" class="d-mono">1</text>

      <line x1="374" y1="16" x2="374" y2="284" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Right: Use Cases -->
      <text x="392" y="20" class="d-bold">B. Weather Station Use Cases (Fig. 7.2)</text>
      ${stickFigure(446, 36, 'Weather Info.', 'System')}
      ${stickFigure(446, 166, 'Control', 'System')}

      ${['Report Weather', 'Report Status'].map((u, i) => `
        <ellipse cx="645" cy="${44 + i * 38}" rx="86" ry="15" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="645" y="${48 + i * 38}" text-anchor="middle" class="lbl d-xs">${u}</text>
        <line x1="464" y1="58" x2="559" y2="${44 + i * 38}" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      `).join('')}

      ${['Restart', 'Shutdown', 'Reconfigure', 'Powersave', 'Remote Control'].map((u, i) => `
        <ellipse cx="645" cy="${124 + i * 36}" rx="86" ry="15" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="645" y="${128 + i * 36}" text-anchor="middle" class="lbl d-xs">${u}</text>
        <line x1="464" y1="188" x2="559" y2="${124 + i * 36}" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      `).join('')}
    `)
  };

  D['m4-ws-arch'] = {
    module: 4,
    fig: 'Fig. 7.4 & 7.5',
    title: 'Weather Station Subsystems & Data Collection Architecture',
    questions: ['OO Design: Weather Station Architectural Design (M4)'],
    drawSteps: [
      'Left (Fig 7.4): Central horizontal bus "Communication Link" connecting 3 top «subsystem» packages (Fault Manager, Configuration Manager, Power Manager) and 3 bottom «subsystem» packages (Communications, Data Collection, Instruments).',
      'Right (Fig 7.5): Data Collection package containing Transmitter, Receiver, and WeatherData (arrows: Receiver → WeatherData → Transmitter).'
    ],
    svg: wrap(760, 255, `
      <text x="16" y="20" class="d-bold">A. High-Level Subsystems (Fig. 7.4)</text>
      ${['Fault Manager', 'Configuration Mgr', 'Power Manager'].map((s, i) => `
        <path d="M ${22 + i*152} 44 L ${22 + i*152} 32 L ${68 + i*152} 32 L ${76 + i*152} 44 Z" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <rect x="${22 + i*152}" y="44" width="134" height="50" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${89 + i*152}" y="64" text-anchor="middle" class="d-mono">«subsystem»</text>
        <text x="${89 + i*152}" y="82" text-anchor="middle" class="lbl d-xs">${s}</text>
        <line x1="${89 + i*152}" y1="94" x2="${89 + i*152}" y2="116" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      `).join('')}

      <rect x="22" y="116" width="438" height="32" rx="3" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="241" y="137" text-anchor="middle" class="lbl d-bold">Communication Link</text>

      ${['Communications', 'Data Collection', 'Instruments'].map((s, i) => `
        <line x1="${89 + i*152}" y1="148" x2="${89 + i*152}" y2="184" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        <path d="M ${22 + i*152} 184 L ${22 + i*152} 172 L ${68 + i*152} 172 L ${76 + i*152} 184 Z" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <rect x="${22 + i*152}" y="184" width="134" height="50" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${89 + i*152}" y="204" text-anchor="middle" class="d-mono">«subsystem»</text>
        <text x="${89 + i*152}" y="222" text-anchor="middle" class="lbl d-xs">${s}</text>
      `).join('')}

      <line x1="482" y1="16" x2="482" y2="245" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Right Fig 7.5 -->
      <text x="498" y="20" class="d-bold">B. Data Collection (Fig. 7.5)</text>
      <path d="M 502 58 L 502 38 L 610 38 L 620 58 Z" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="558" y="53" text-anchor="middle" class="lbl d-xs">Data Collection</text>
      <rect x="502" y="58" width="242" height="176" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>

      <rect x="520" y="78" width="96" height="38" rx="3" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="568" y="102" text-anchor="middle" class="lbl d-sm">Transmitter</text>

      <rect x="634" y="78" width="94" height="38" rx="3" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="681" y="102" text-anchor="middle" class="lbl d-sm">Receiver</text>

      <rect x="564" y="172" width="118" height="40" rx="3" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="623" y="197" text-anchor="middle" class="lbl d-bold">WeatherData</text>

      <line x1="681" y1="116" x2="646" y2="170" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="602" y1="172" x2="572" y2="118" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
    `)
  };

  D['m4-ws-classes'] = {
    module: 4,
    fig: 'Fig. 7.6 & 7.9',
    title: 'Weather Station Object Classes & Interfaces',
    questions: ['OO Design: Object Class Identification & Interface Specification (M4)'],
    drawSteps: [
      'Draw the 5 weather station classes with attributes & operations: WeatherStation, WeatherData, GroundThermometer, Anemometer, Barometer.',
      'Draw the two «interface» boxes: Reporting (weatherReport, statusReport) and Remote Control (startInstrument, stopInstrument, collectData, provideData).'
    ],
    svg: wrap(760, 325, `
      <!-- WeatherStation -->
      <rect x="18" y="16" width="218" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="127" y="33" text-anchor="middle" class="lbl d-bold">WeatherStation</text>
      <rect x="18" y="40" width="218" height="22" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="26" y="55" class="lbl d-mono">identifier</text>
      <rect x="18" y="62" width="218" height="104" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="26" y="78" class="lbl d-mono">reportWeather()</text>
      <text x="26" y="92" class="lbl d-mono">reportStatus()</text>
      <text x="26" y="106" class="lbl d-mono">powerSave(instruments)</text>
      <text x="26" y="120" class="lbl d-mono">remoteControl(commands)</text>
      <text x="26" y="134" class="lbl d-mono">reconfigure(commands)</text>
      <text x="26" y="148" class="lbl d-mono">restart / shutdown(instr.)</text>

      <!-- WeatherData -->
      <rect x="256" y="16" width="186" height="24" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="349" y="33" text-anchor="middle" class="lbl d-bold">WeatherData</text>
      <rect x="256" y="40" width="186" height="84" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="264" y="56" class="lbl d-mono">airTemperatures</text>
      <text x="264" y="70" class="lbl d-mono">groundTemperatures</text>
      <text x="264" y="84" class="lbl d-mono">windSpeeds, windDirections</text>
      <text x="264" y="98" class="lbl d-mono">pressures, rainfall</text>
      <rect x="256" y="124" width="186" height="42" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="264" y="141" class="lbl d-mono">collect()</text>
      <text x="264" y="157" class="lbl d-mono">summarize()</text>

      <!-- 3 Instruments -->
      ${[
        ['Ground Thermometer', ['gt_Ident', 'temperature'], ['get()', 'test()']],
        ['Anemometer', ['an_Ident', 'windSpeed, windDir'], ['get()', 'test()']],
        ['Barometer', ['bar_Ident', 'pressure, height'], ['get()', 'test()']]
      ].map((c, i) => `
        <rect x="${18 + i * 144}" y="186" width="134" height="24" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${85 + i * 144}" y="203" text-anchor="middle" class="lbl d-xs">${c[0]}</text>
        <rect x="${18 + i * 144}" y="210" width="134" height="42" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="${24 + i * 144}" y="226" class="lbl d-mono">${c[1][0]}</text>
        <text x="${24 + i * 144}" y="242" class="lbl d-mono">${c[1][1]}</text>
        <rect x="${18 + i * 144}" y="252" width="134" height="42" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="${24 + i * 144}" y="268" class="lbl d-mono">${c[2][0]}</text>
        <text x="${24 + i * 144}" y="284" class="lbl d-mono">${c[2][1]}</text>
      `).join('')}

      <line x1="464" y1="14" x2="464" y2="306" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Interfaces Fig 7.9 -->
      <text x="480" y="28" class="d-bold">Weather Station Interfaces (Fig. 7.9)</text>

      <rect x="484" y="46" width="254" height="36" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="611" y="61" text-anchor="middle" class="d-mono">«interface»</text>
      <text x="611" y="76" text-anchor="middle" class="lbl d-bold">Reporting</text>
      <rect x="484" y="82" width="254" height="50" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="492" y="102" class="lbl d-mono">weatherReport(WS-Ident): Wreport</text>
      <text x="492" y="120" class="lbl d-mono">statusReport(WS-Ident): Sreport</text>

      <rect x="484" y="160" width="254" height="36" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="611" y="175" text-anchor="middle" class="d-mono">«interface»</text>
      <text x="611" y="190" text-anchor="middle" class="lbl d-bold">Remote Control</text>
      <rect x="484" y="196" width="254" height="86" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="492" y="216" class="lbl d-mono">startInstrument(instrument): iStatus</text>
      <text x="492" y="234" class="lbl d-mono">stopInstrument(instrument): iStatus</text>
      <text x="492" y="252" class="lbl d-mono">collectData(instrument): iStatus</text>
      <text x="492" y="270" class="lbl d-mono">provideData(instrument): string</text>
    `)
  };

  D['m4-ws-sequence'] = {
    module: 4,
    fig: 'Fig. 7.7',
    title: 'Sequence Diagram — Data Collection in Weather Station',
    questions: ['IA-I Nov 2024 Q8: Sequence Diagram for Weather Station Data Collection (10M)', 'OO Design: Design Models (M4)'],
    drawSteps: [
      'Draw 5 lifelines left to right: Weather Information System (actor), :SatComms, :WeatherStation, :Commslink, :WeatherData.',
      'Step 1: Weather Info System → :SatComms: request(report), dashed return: acknowledge.',
      'Step 2: :SatComms → :WeatherStation: reportWeather(), dashed return: acknowledge.',
      'Step 3: :WeatherStation → :Commslink: get(summary) → :WeatherData: summarize() → dashed return back to :WeatherStation.',
      'Step 4: :WeatherStation → :SatComms: send(report), dashed return: acknowledge → :SatComms → Weather Info System: reply(report), dashed return: acknowledge.'
    ],
    svg: wrap(740, 355, `
      ${stickFigure(78, 12, 'Weather Info.', 'System')}
      <rect x="174" y="32" width="96" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="222" y="52" text-anchor="middle" class="lbl d-mono">:SatComms</text>

      <rect x="300" y="32" width="118" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="359" y="52" text-anchor="middle" class="lbl d-mono">:WeatherStation</text>

      <rect x="448" y="32" width="104" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="500" y="52" text-anchor="middle" class="lbl d-mono">:Commslink</text>

      <rect x="582" y="32" width="116" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="640" y="52" text-anchor="middle" class="lbl d-mono">:WeatherData</text>

      <!-- Lifelines -->
      <line x1="78" y1="96" x2="78" y2="344" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="222" y1="62" x2="222" y2="344" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="359" y1="62" x2="359" y2="344" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="500" y1="62" x2="500" y2="344" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="640" y1="62" x2="640" y2="344" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="5 4"/>

      <!-- Activation bars -->
      <rect x="72" y="106" width="12" height="222" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="216" y="108" width="12" height="220" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="353" y="156" width="12" height="120" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="494" y="192" width="12" height="46" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <rect x="634" y="198" width="12" height="30" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>

      <!-- Messages -->
      <line x1="84" y1="112" x2="214" y2="112" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="150" y="106" text-anchor="middle" class="lbl d-mono">request(report)</text>

      <line x1="216" y1="142" x2="86" y2="142" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="150" y="136" text-anchor="middle" class="lbl d-mono">acknowledge</text>

      <line x1="228" y1="162" x2="351" y2="162" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="290" y="156" text-anchor="middle" class="lbl d-mono">reportWeather()</text>

      <line x1="353" y1="184" x2="230" y2="184" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="290" y="178" text-anchor="middle" class="lbl d-mono">acknowledge</text>

      <line x1="365" y1="202" x2="492" y2="202" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="429" y="196" text-anchor="middle" class="lbl d-mono">get(summary)</text>

      <line x1="506" y1="206" x2="632" y2="206" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="570" y="200" text-anchor="middle" class="lbl d-mono">summarize()</text>

      <line x1="634" y1="224" x2="508" y2="224" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <line x1="494" y1="234" x2="367" y2="234" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>

      <line x1="353" y1="254" x2="230" y2="254" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="290" y="248" text-anchor="middle" class="lbl d-mono">send(report)</text>

      <line x1="228" y1="274" x2="351" y2="274" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="290" y="269" text-anchor="middle" class="lbl d-mono">acknowledge</text>

      <line x1="216" y1="298" x2="86" y2="298" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="150" y="292" text-anchor="middle" class="lbl d-mono">reply(report)</text>

      <line x1="84" y1="322" x2="214" y2="322" stroke="var(--diag-arrow)" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr)"/>
      <text x="150" y="317" text-anchor="middle" class="lbl d-mono">acknowledge</text>
    `)
  };

  D['m4-ws-state'] = {
    module: 4,
    fig: 'Fig. 7.8',
    title: 'Weather Station State Machine Diagram',
    questions: ['OO Design: Weather Station State Diagram (M4)'],
    drawSteps: [
      'Draw outer Operation superstate box containing: Running, Testing, Transmitting, Summarizing, Collecting.',
      'Outside Operation: Controlled (top), Shutdown (left), Configuring (bottom-left).',
      'Transitions: Shutdown → Running [restart()], Shutdown → Configuring [reconfigure()/powerSave()] → Running [configuration done], Running ↔ Collecting [clock / collection done], Running → Summarizing [reportWeather()] → Transmitting [weather summary complete] → Running [transmission done], Running → Testing [reportStatus()] → Transmitting [test complete], Running ↔ Controlled [remoteControl()].'
    ],
    svg: wrap(740, 320, `
      <!-- Controlled (top) -->
      <rect x="290" y="14" width="110" height="32" rx="16" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="345" y="35" text-anchor="middle" class="lbl d-bold">Controlled</text>

      <!-- Operation superstate -->
      <rect x="224" y="66" width="496" height="236" rx="16" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="242" y="88" class="lbl d-bold">Operation</text>

      <!-- Shutdown & Configuring -->
      <rect x="30" y="128" width="110" height="36" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="85" y="151" text-anchor="middle" class="lbl d-bold">Shutdown</text>

      <rect x="30" y="242" width="114" height="36" rx="18" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="87" y="265" text-anchor="middle" class="lbl d-bold">Configuring</text>

      <!-- Inner states -->
      <rect x="290" y="128" width="110" height="36" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="345" y="151" text-anchor="middle" class="lbl d-bold">Running</text>

      <rect x="556" y="128" width="110" height="36" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="611" y="151" text-anchor="middle" class="lbl d-bold">Testing</text>

      <rect x="556" y="200" width="116" height="36" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="614" y="223" text-anchor="middle" class="lbl d-bold">Transmitting</text>

      <rect x="284" y="232" width="116" height="36" rx="18" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="342" y="255" text-anchor="middle" class="lbl d-bold">Collecting</text>

      <rect x="424" y="258" width="116" height="34" rx="17" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="482" y="280" text-anchor="middle" class="lbl d-bold">Summarizing</text>

      <!-- Transitions -->
      <line x1="140" y1="146" x2="288" y2="146" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="196" y="140" text-anchor="middle" class="lbl d-xs">restart()</text>

      <polyline points="298,128 298,108 85,108 85,126" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="166" y="102" text-anchor="middle" class="lbl d-xs">shutdown()</text>

      <line x1="85" y1="164" x2="85" y2="240" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="80" y="198" text-anchor="end" class="lbl d-xs">reconfigure()</text>
      <text x="80" y="211" text-anchor="end" class="lbl d-xs">powerSave()</text>

      <polyline points="116,242 116,198 310,198 310,166" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="195" y="193" text-anchor="middle" class="lbl d-xs">configuration done</text>

      <line x1="345" y1="128" x2="345" y2="48" stroke="var(--diag-arrow)" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="352" y="96" class="lbl d-xs">remoteControl()</text>

      <line x1="400" y1="146" x2="554" y2="146" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="478" y="140" text-anchor="middle" class="lbl d-xs">reportStatus()</text>

      <line x1="611" y1="164" x2="611" y2="198" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="618" y="186" class="lbl d-xs">test complete</text>

      <polyline points="556,210 475,210 475,180 375,180 375,166" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="480" y="174" text-anchor="middle" class="lbl d-xs">transmission done</text>

      <polyline points="388,164 435,212 435,256" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="488" y="236" text-anchor="middle" class="lbl d-xs">reportWeather()</text>

      <polyline points="540,275 614,275 614,238" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="620" y="264" class="lbl d-xs">summary done</text>

      <line x1="326" y1="164" x2="326" y2="230" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="320" y="216" text-anchor="end" class="lbl d-xs">clock</text>
      <line x1="354" y1="232" x2="354" y2="166" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="359" y="216" class="lbl d-xs">coll. done</text>
    `)
  };

  D['m4-observer'] = {
    module: 4,
    fig: 'Fig. 7.12',
    title: 'UML Model of the Observer Design Pattern',
    questions: ['SEE Feb 2025 Q5b (10M)', 'IA-II Jan 2025 Q1a: Multiple Graphical & Tabular Displays (5M)'],
    drawSteps: [
      'Draw 4 UML class boxes in a 2×2 grid: Top-Left = Subject, Top-Right = Observer, Bottom-Left = ConcreteSubject, Bottom-Right = ConcreteObserver.',
      'Connect Subject ◇───→ Observer (hollow diamond on Subject, solid arrow to Observer).',
      'Draw inheritance arrows (hollow triangle ↑) from ConcreteSubject → Subject and ConcreteObserver → Observer, plus a solid arrow from ConcreteObserver → ConcreteSubject.',
      'Add the 3 UML note boxes: Notify() → "for All o in observers: o -> Update()"; GetState() → "return subjectState"; Update() → "observerState = subject -> GetState()".'
    ],
    svg: wrap(740, 290, `
      <!-- Subject -->
      <rect x="28" y="22" width="174" height="26" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="115" y="40" text-anchor="middle" class="lbl d-bold">Subject</text>
      <rect x="28" y="48" width="174" height="62" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="38" y="66" class="lbl d-mono">Attach(Observer)</text>
      <text x="38" y="83" class="lbl d-mono">Detach(Observer)</text>
      <text x="38" y="100" class="lbl d-mono">Notify()</text>

      <!-- Observer -->
      <rect x="444" y="22" width="160" height="26" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="524" y="40" text-anchor="middle" class="lbl d-bold">Observer</text>
      <rect x="444" y="48" width="160" height="36" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="456" y="71" class="lbl d-mono">Update()</text>

      <!-- Aggregation Subject ◇ -> Observer -->
      <polygon points="202,35 212,28 222,35 212,42" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <line x1="222" y1="35" x2="442" y2="35" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="330" y="28" text-anchor="middle" class="d-xs" fill="var(--diag-muted)">observers (0..*)</text>

      <!-- Note for Notify -->
      <polygon points="236,72 396,72 406,82 406,114 236,114" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <text x="246" y="91" class="lbl d-mono">for All o in observers</text>
      <text x="246" y="106" class="lbl d-mono">  o -&gt; Update()</text>
      <line x1="100" y1="96" x2="236" y2="96" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>

      <!-- ConcreteSubject -->
      <rect x="28" y="176" width="174" height="26" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="115" y="194" text-anchor="middle" class="lbl d-bold">ConcreteSubject</text>
      <rect x="28" y="202" width="174" height="32" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="38" y="223" class="lbl d-mono">GetState()</text>
      <rect x="28" y="234" width="174" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="38" y="254" class="lbl d-mono">subjectState</text>

      <!-- ConcreteObserver -->
      <rect x="444" y="176" width="160" height="26" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="524" y="194" text-anchor="middle" class="lbl d-bold">ConcreteObserver</text>
      <rect x="444" y="202" width="160" height="32" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="456" y="223" class="lbl d-mono">Update()</text>
      <rect x="444" y="234" width="160" height="30" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="456" y="254" class="lbl d-mono">observerState</text>

      <!-- Generalization arrows -->
      <line x1="115" y1="176" x2="115" y2="112" stroke="var(--diag-stroke)" stroke-width="1.6" marker-end="url(#tri-hollow)"/>
      <line x1="524" y1="176" x2="524" y2="86" stroke="var(--diag-stroke)" stroke-width="1.6" marker-end="url(#tri-hollow)"/>

      <!-- ConcreteObserver -> ConcreteSubject -->
      <line x1="444" y1="250" x2="204" y2="250" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="324" y="244" text-anchor="middle" class="d-mono">subject</text>

      <!-- Note GetState -->
      <polygon points="240,198 394,198 404,208 404,230 240,230" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <text x="250" y="219" class="lbl d-mono">return subjectState</text>
      <line x1="115" y1="216" x2="240" y2="216" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>

      <!-- Note Update -->
      <polygon points="622,190 726,190 734,198 734,256 622,256" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>
      <text x="628" y="212" class="lbl d-xs">observerState =</text>
      <text x="628" y="228" class="lbl d-xs">subject -&gt;</text>
      <text x="628" y="244" class="lbl d-xs">GetState()</text>
      <line x1="530" y1="218" x2="622" y2="218" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
    `)
  };

  D['m4-testing-io'] = {
    module: 4,
    fig: 'Fig. 8.1 & 8.2',
    title: 'Input–Output Testing Model & Inspections vs Testing',
    questions: ['Software Testing Fundamentals & V&V (M4)'],
    drawSteps: [
      'Left (Fig 8.1): Oval "Input Test Data" containing shaded circle Ie (Inputs Causing Anomalous Behavior) → [System] → Oval "Output Test Results" containing shaded circle Oe (Outputs Revealing Defects).',
      'Right (Fig 8.2): Top "Inspections" points down to all 5 artifacts (Requirements Spec, Software Architecture, UML Design Models, Database Schemas, Program). Bottom "Testing" points only to Program and System Prototype.'
    ],
    svg: wrap(760, 290, `
      <text x="16" y="20" class="d-bold">A. Input–Output Testing Model (Fig. 8.1)</text>
      <ellipse cx="145" cy="74" rx="108" ry="34" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="115" y="79" text-anchor="middle" class="lbl d-sm">Input Test Data</text>
      <circle cx="206" cy="74" r="18" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="206" y="79" text-anchor="middle" class="lbl d-bold">Iₑ</text>
      <text x="262" y="64" class="lbl d-xs">Anomalous</text>
      <text x="262" y="78" class="lbl d-xs">Inputs</text>

      <rect x="95" y="138" width="100" height="36" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="145" y="161" text-anchor="middle" class="lbl d-bold">System</text>

      <ellipse cx="145" cy="236" rx="108" ry="34" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="112" y="241" text-anchor="middle" class="lbl d-sm">Output Results</text>
      <circle cx="206" cy="236" r="18" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="206" y="241" text-anchor="middle" class="lbl d-bold">Oₑ</text>
      <text x="262" y="228" class="lbl d-xs">Defect-Revealing</text>
      <text x="262" y="242" class="lbl d-xs">Outputs</text>

      <line x1="120" y1="108" x2="120" y2="136" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="196" y1="90" x2="175" y2="136" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="120" y1="174" x2="120" y2="200" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="175" y1="174" x2="196" y2="218" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <line x1="358" y1="14" x2="358" y2="278" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>

      <!-- Right: Fig 8.2 Inspections vs Testing -->
      <text x="376" y="20" class="d-bold">B. Inspections &amp; Testing (Fig. 8.2)</text>
      <rect x="512" y="34" width="110" height="36" rx="18" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="567" y="57" text-anchor="middle" class="lbl d-bold">Inspections</text>

      ${['Req. Spec', 'Software Arch.', 'UML Models', 'DB Schemas', 'Program'].map((a, i) => `
        <rect x="${374 + i * 76}" y="122" width="68" height="44" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="${408 + i * 76}" y="148" text-anchor="middle" class="lbl d-xs">${a}</text>
        <line x1="${408 + i * 76}" y1="92" x2="${408 + i * 76}" y2="120" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      `).join('')}
      <line x1="567" y1="70" x2="567" y2="92" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <line x1="408" y1="92" x2="712" y2="92" stroke="var(--diag-stroke)" stroke-width="1.5"/>

      <rect x="374" y="220" width="90" height="40" rx="3" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="419" y="238" text-anchor="middle" class="lbl d-xs">System</text>
      <text x="419" y="252" text-anchor="middle" class="lbl d-xs">Prototype</text>
      <line x1="408" y1="166" x2="408" y2="218" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="656" y="220" width="94" height="40" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="703" y="245" text-anchor="middle" class="lbl d-bold">Testing</text>
      <line x1="712" y1="220" x2="712" y2="168" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="656" y1="240" x2="466" y2="240" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
    `)
  };

  D['m4-test-process'] = {
    module: 4,
    fig: 'Fig. 8.3',
    title: 'Traditional Software Testing Process',
    questions: ['Software Testing Process Model (M4)'],
    drawSteps: [
      'Bottom row (4 rounded activities): Design Test Cases → Prepare Test Data → Run Program with Test Data → Compare Results to Test Cases.',
      'Top row (4 rectangular artifacts): Test Cases, Test Data, Test Results, Test Reports, wired from each stage into the next.'
    ],
    svg: wrap(740, 210, `
      ${[
        ['Design Test', 'Cases', 'Test Cases'],
        ['Prepare Test', 'Data', 'Test Data'],
        ['Run Program', 'with Test Data', 'Test Results'],
        ['Compare Results', 'to Test Cases', 'Test Reports']
      ].map((s, i) => `
        <rect x="${20 + i*175}" y="130" width="142" height="54" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        <text x="${91 + i*175}" y="154" text-anchor="middle" class="lbl d-bold">${s[0]}</text>
        <text x="${91 + i*175}" y="170" text-anchor="middle" class="lbl d-bold">${s[1]}</text>
        ${i < 3 ? `<line x1="${162 + i*175}" y1="157" x2="${193 + i*175}" y2="157" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>` : ''}

        <rect x="${126 + i*162}" y="42" width="106" height="42" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${179 + i*162}" y="68" text-anchor="middle" class="lbl d-sm">${s[2]}</text>
      `).join('')}

      <polyline points="91,130 91,63 124,63" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="232,63 265,63 265,128" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="278,130 278,63 286,63" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="394,63 438,63 438,128" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="452,130 452,63 450,63" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="440" y1="63" x2="448" y2="63" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="556,63 590,63 590,128" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <polyline points="622,130 622,63 614,63" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <polyline points="179,42 179,18 606,18 606,128" fill="none" stroke="var(--diag-muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr)"/>
    `)
  };

  D['m4-tdd'] = {
    module: 4,
    fig: 'Fig. 8.9',
    title: 'Test-Driven Development (TDD) Process',
    questions: ['SEE Feb 2025 Q8a (10M)', 'IA-II Jan 2025 Q4a (5M)', 'IA-II Q3b: Plan-Driven vs TDD (5M)'],
    drawSteps: [
      'Top-left box: Identify New Functionality → down to Write Test → right to Run Test → Decision Diamond.',
      'If Fail → right to "Implement Functionality and Refactor" → bottom loop arrow back to Run Test.',
      'If Pass → top loop arrow back to "Identify New Functionality" to start the next increment.'
    ],
    svg: wrap(680, 235, `
      <rect x="75" y="22" width="166" height="54" rx="18" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="158" y="45" text-anchor="middle" class="lbl d-bold">Identify New</text>
      <text x="158" y="62" text-anchor="middle" class="lbl d-bold">Functionality</text>

      <rect x="75" y="122" width="166" height="52" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="158" y="153" text-anchor="middle" class="lbl d-bold">Write Test</text>

      <rect x="282" y="122" width="124" height="52" rx="18" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="344" y="153" text-anchor="middle" class="lbl d-bold">Run Test</text>

      <!-- Decision diamond -->
      <polygon points="452,126 476,148 452,170 428,148" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.7"/>

      <rect x="518" y="114" width="144" height="68" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="590" y="138" text-anchor="middle" class="lbl d-bold">Implement</text>
      <text x="590" y="154" text-anchor="middle" class="lbl d-bold">Functionality</text>
      <text x="590" y="170" text-anchor="middle" class="lbl d-bold">and Refactor</text>

      <!-- Arrows -->
      <line x1="158" y1="76" x2="158" y2="120" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="241" y1="148" x2="280" y2="148" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="406" y1="148" x2="426" y2="148" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>

      <line x1="476" y1="148" x2="516" y2="148" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="495" y="138" text-anchor="middle" class="lbl d-bold">Fail</text>

      <polyline points="590,182 590,214 344,214 344,176" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>

      <polyline points="452,126 452,49 243,49" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="352" y="38" text-anchor="middle" class="lbl d-bold">Pass</text>
    `)
  };

  D['m4-acceptance'] = {
    module: 4,
    fig: 'Fig. 8.11',
    title: 'Six Stages of the Acceptance Testing Process',
    questions: ['SEE Feb 2025 Q7a (10M)', 'IA-II Jan 2025 Q3a (5M)', 'User Testing: Acceptance Testing (M4)'],
    drawSteps: [
      'Bottom row (6 rounded stage boxes left to right): (1) Define Acceptance Criteria → (2) Plan Acceptance Testing → (3) Derive Acceptance Tests → (4) Run Acceptance Tests → (5) Negotiate Test Results → (6) Accept or Reject System.',
      'Top row (5 rectangular document artifacts between consecutive stages): Test Criteria, Test Plan, Tests, Test Results, Testing Report.'
    ],
    svg: wrap(780, 225, `
      ${[
        ['Define', 'Acceptance', 'Criteria'],
        ['Plan', 'Acceptance', 'Testing'],
        ['Derive', 'Acceptance', 'Tests'],
        ['Run', 'Acceptance', 'Tests'],
        ['Negotiate', 'Test', 'Results'],
        ['Accept or', 'Reject', 'System']
      ].map((s, i) => `
        <rect x="${14 + i*128}" y="132" width="110" height="68" rx="18" fill="${i===5?'var(--diag-accent-soft)':'var(--diag-highlight)'}" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        <text x="${69 + i*128}" y="155" text-anchor="middle" class="lbl d-xs">${s[0]}</text>
        <text x="${69 + i*128}" y="170" text-anchor="middle" class="lbl d-xs">${s[1]}</text>
        <text x="${69 + i*128}" y="185" text-anchor="middle" class="lbl d-xs">${s[2]}</text>
        ${i < 5 ? `<line x1="${124 + i*128}" y1="166" x2="${140 + i*128}" y2="166" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>` : ''}
      `).join('')}

      ${['Test Criteria', 'Test Plan', 'Tests', 'Test Results', 'Testing Report'].map((doc, i) => `
        <rect x="${86 + i*128}" y="24" width="94" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${133 + i*128}" y="51" text-anchor="middle" class="lbl d-xs">${doc}</text>
        <polyline points="${69 + i*128},132 ${69 + i*128},46 ${84 + i*128},46" fill="none" stroke="var(--diag-arrow)" stroke-width="1.3" marker-end="url(#arr)"/>
        <polyline points="${180 + i*128},46 ${197 + i*128},46 ${197 + i*128},130" fill="none" stroke="var(--diag-arrow)" stroke-width="1.3" marker-end="url(#arr)"/>
      `).join('')}
    `)
  };

  D['m4-component-interfaces'] = {
    module: 4,
    fig: 'Dev Testing',
    title: 'Component Testing, Interfaces & System Testing',
    questions: ['Development Testing: Unit, Component & System Testing (M4)', 'SEE Feb 2025 Q7b (5M)'],
    drawSteps: [
      'Top-left: Attendance Component accessed through Component Interface (Mark Attendance → Calculate Percentage → Display Attendance).',
      'Top-right: Shared Memory Interface (Sensor → Shared Memory → Processing) & Message Passing Interface (Client ↔ Server).',
      'Bottom: System Testing integrating Login, Attendance, Examination, and Report Generation components.'
    ],
    svg: wrap(740, 260, `
      <!-- Component Testing -->
      <text x="16" y="20" class="d-bold">A. Component Testing (Attendance Component)</text>
      <rect x="92" y="30" width="180" height="26" rx="6" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="182" y="48" text-anchor="middle" class="lbl d-xs">Component Interface</text>
      <line x1="182" y1="56" x2="182" y2="74" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <rect x="16" y="76" width="332" height="62" rx="6" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="26" y="92" width="90" height="34" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="71" y="113" text-anchor="middle" class="lbl d-xs">Mark Attend.</text>
      <line x1="116" y1="109" x2="134" y2="109" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <rect x="136" y="92" width="92" height="34" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="182" y="113" text-anchor="middle" class="lbl d-xs">Calc. Percent</text>
      <line x1="228" y1="109" x2="246" y2="109" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <rect x="248" y="92" width="90" height="34" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="293" y="113" text-anchor="middle" class="lbl d-xs">Display Att.</text>

      <!-- Interfaces -->
      <line x1="370" y1="12" x2="370" y2="148" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="386" y="20" class="d-bold">B. Shared Memory &amp; Message Passing</text>
      <rect x="386" y="34" width="92" height="34" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="432" y="55" text-anchor="middle" class="lbl d-xs">Temp Sensor</text>
      <line x1="478" y1="51" x2="506" y2="51" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <rect x="508" y="34" width="102" height="34" rx="4" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="559" y="55" text-anchor="middle" class="lbl d-xs">Shared Mem</text>
      <line x1="610" y1="51" x2="636" y2="51" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <rect x="638" y="34" width="88" height="34" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="682" y="55" text-anchor="middle" class="lbl d-xs">Processor</text>

      <rect x="404" y="96" width="90" height="34" rx="4" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="449" y="117" text-anchor="middle" class="lbl d-bold">Client</text>
      <line x1="494" y1="106" x2="616" y2="106" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="555" y="100" text-anchor="middle" class="d-xs">Request</text>
      <line x1="618" y1="122" x2="496" y2="122" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="555" y="136" text-anchor="middle" class="d-xs">Response</text>
      <rect x="618" y="96" width="90" height="34" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
      <text x="663" y="117" text-anchor="middle" class="lbl d-bold">Server</text>

      <!-- System Testing -->
      <line x1="16" y1="158" x2="724" y2="158" stroke="var(--diag-muted)" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="16" y="178" class="d-bold">C. System Testing (Integrated Student Management System)</text>
      <rect x="30" y="190" width="680" height="58" rx="6" fill="none" stroke="var(--diag-stroke)" stroke-width="1.4" stroke-dasharray="5 3"/>
      ${['Login Module', 'Attendance Module', 'Examination Module', 'Report Generation'].map((m, i) => `
        <rect x="${46 + i*168}" y="202" width="136" height="34" rx="4" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${114 + i*168}" y="224" text-anchor="middle" class="lbl d-xs">${m}</text>
        ${i < 3 ? `<line x1="${182 + i*168}" y1="219" x2="${212 + i*168}" y2="219" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>` : ''}
      `).join('')}
    `)
  };

  /* ===================== MODULE 5 DIAGRAMS ===================== */

  D['m5-risk-process'] = {
    module: 5,
    fig: 'Fig. 22.2',
    title: 'The Risk Management Process',
    questions: ['IA-II Jan 2025 Q5b (5M)', 'SEE Feb 2025 Q10a (10M)', 'Risk Management Process (M5)'],
    drawSteps: [
      'Top row (4 rounded stage ovals): Risk Identification → Risk Analysis → Risk Planning → Risk Monitoring.',
      'Add a top feedback arrow from Risk Monitoring looping back to Risk Analysis.',
      'Bottom row (4 output documents): List of Potential Risks, Prioritized Risk List, Risk Avoidance and Contingency Plans, Risk Assessment.'
    ],
    svg: wrap(720, 225, `
      ${[
        ['Risk', 'Identification', 'List of Potential', 'Risks'],
        ['Risk', 'Analysis', 'Prioritized Risk', 'List'],
        ['Risk', 'Planning', 'Risk Avoidance &', 'Contingency Plans'],
        ['Risk', 'Monitoring', 'Risk', 'Assessment']
      ].map((s, i) => `
        <rect x="${24 + i*175}" y="46" width="144" height="54" rx="22" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
        <text x="${96 + i*175}" y="69" text-anchor="middle" class="lbl d-bold">${s[0]}</text>
        <text x="${96 + i*175}" y="86" text-anchor="middle" class="lbl d-bold">${s[1]}</text>
        ${i < 3 ? `<line x1="${168 + i*175}" y1="73" x2="${197 + i*175}" y2="73" stroke="var(--diag-arrow)" stroke-width="1.7" marker-end="url(#arr)"/>` : ''}

        <line x1="${96 + i*175}" y1="100" x2="${96 + i*175}" y2="146" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
        <rect x="${24 + i*175}" y="148" width="144" height="54" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
        <text x="${96 + i*175}" y="172" text-anchor="middle" class="lbl d-sm">${s[2]}</text>
        <text x="${96 + i*175}" y="189" text-anchor="middle" class="lbl d-sm">${s[3]}</text>
      `).join('')}

      <!-- Feedback loop -->
      <polyline points="693,73 708,73 708,16 271,16 271,44" fill="none" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="490" y="34" text-anchor="middle" class="d-xs" fill="var(--diag-muted)">Continuous re-assessment during project</text>
    `)
  };

  D['m5-maslow'] = {
    module: 5,
    fig: 'Fig. 22.7',
    title: "Maslow's Hierarchy of Human Needs",
    questions: ['IA-II Jan 2025 Q6b: Motivating People (5M)', 'Managing People (M5)'],
    drawSteps: [
      'Draw a 5-tier pyramid from bottom to top: (1) Physiological Needs, (2) Safety Needs, (3) Social Needs, (4) Esteem Needs, (5) Self-Realization Needs.',
      'Bracket the top 3 levels (Social, Esteem, Self-Realization) — these are the primary levels project managers focus on in software organizations.'
    ],
    svg: wrap(620, 265, `
      <!-- Pyramid levels bottom to top -->
      <polygon points="100,242 420,242 390,198 130,198" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="260" y="226" text-anchor="middle" class="lbl d-bold">1. Physiological Needs</text>

      <polygon points="130,198 390,198 360,154 160,154" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="260" y="182" text-anchor="middle" class="lbl d-bold">2. Safety Needs</text>

      <polygon points="160,154 360,154 330,110 190,110" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="260" y="138" text-anchor="middle" class="lbl d-bold">3. Social Needs</text>

      <polygon points="190,110 330,110 300,66 220,66" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
      <text x="260" y="94" text-anchor="middle" class="lbl d-bold">4. Esteem Needs</text>

      <polygon points="220,66 300,66 260,16" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="260" y="56" text-anchor="middle" class="lbl d-xs">5. Self-Real.</text>

      <!-- Bracket for Software Org Focus -->
      <path d="M 380 22 L 402 22 L 402 150 L 380 150" fill="none" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <text x="414" y="68" class="lbl d-bold">Primary Focus in</text>
      <text x="414" y="86" class="lbl d-bold">Software Orgs</text>
      <text x="414" y="106" class="d-xs">• Team interaction (Social)</text>
      <text x="414" y="122" class="d-xs">• Recognition &amp; fair pay (Esteem)</text>
      <text x="414" y="138" class="d-xs">• Training &amp; ownership (Self-Real.)</text>
    `)
  };

  D['m5-planning-process'] = {
    module: 5,
    fig: 'Fig. 23.3',
    title: 'The Iterative Project Planning Process',
    questions: ['IA-II Jan 2025 Q7a: Project Planning Process (4M)', 'Plan-Driven Development (M5)'],
    drawSteps: [
      'Start dot → Vertical Fork splitting into 3 parallel inputs: Identify Constraints, Identify Risks, Define Milestones & Deliverables → Join bar → Define Project Schedule (assisted by «system» Project Planner).',
      'Fork bar → parallel Do the Work AND Monitor Progress Against Plan → Decision Diamond.',
      '3 Outcomes from Monitor: [no problems] → Check [unfinished] (loop to Do the Work) or [project finished] (End dot); [minor problems & slippages] → loop back to Define Project Schedule; [serious problems] → Fork to Initiate Risk Mitigation Actions & Replan Project.'
    ],
    svg: wrap(750, 325, `
      <!-- Start -->
      <circle cx="28" cy="148" r="9" fill="var(--diag-stroke)"/>
      <line x1="37" y1="148" x2="62" y2="148" stroke="var(--diag-arrow)" stroke-width="1.5"/>
      <line x1="64" y1="74" x2="64" y2="224" stroke="var(--diag-stroke)" stroke-width="4"/>

      <!-- 3 parallel inputs -->
      <line x1="64" y1="88" x2="86" y2="88" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="64" y1="148" x2="86" y2="148" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="64" y1="208" x2="86" y2="208" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="88" y="66" width="114" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="145" y="85" text-anchor="middle" class="lbl d-xs">Identify</text>
      <text x="145" y="100" text-anchor="middle" class="lbl d-xs">Constraints</text>

      <rect x="88" y="126" width="114" height="44" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="145" y="145" text-anchor="middle" class="lbl d-xs">Identify</text>
      <text x="145" y="160" text-anchor="middle" class="lbl d-xs">Risks</text>

      <rect x="88" y="186" width="114" height="48" rx="14" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="145" y="204" text-anchor="middle" class="lbl d-xs">Define Milestones</text>
      <text x="145" y="218" text-anchor="middle" class="lbl d-xs">&amp; Deliverables</text>

      <!-- Join -->
      <line x1="202" y1="88" x2="224" y2="88" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="202" y1="148" x2="224" y2="148" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="202" y1="208" x2="224" y2="208" stroke="var(--diag-arrow)" stroke-width="1.4"/>
      <line x1="226" y1="74" x2="226" y2="224" stroke="var(--diag-stroke)" stroke-width="4"/>

      <!-- Project Planner system -->
      <rect x="258" y="18" width="130" height="44" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="323" y="36" text-anchor="middle" class="d-mono">«system»</text>
      <text x="323" y="52" text-anchor="middle" class="lbl d-xs">Project Planner</text>
      <line x1="323" y1="62" x2="323" y2="122" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>

      <!-- Define Project Schedule -->
      <line x1="226" y1="148" x2="256" y2="148" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <rect x="258" y="124" width="130" height="48" rx="16" fill="var(--diag-accent-soft)" stroke="var(--diag-stroke)" stroke-width="1.7"/>
      <text x="323" y="145" text-anchor="middle" class="lbl d-bold">Define Project</text>
      <text x="323" y="161" text-anchor="middle" class="lbl d-bold">Schedule</text>

      <!-- Fork 2 -->
      <line x1="388" y1="148" x2="412" y2="148" stroke="var(--diag-arrow)" stroke-width="1.5"/>
      <line x1="414" y1="98" x2="414" y2="196" stroke="var(--diag-stroke)" stroke-width="4"/>

      <line x1="414" y1="118" x2="438" y2="118" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="414" y1="180" x2="438" y2="180" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="440" y="96" width="118" height="42" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="499" y="122" text-anchor="middle" class="lbl d-bold">Do the Work</text>

      <rect x="440" y="158" width="118" height="44" rx="16" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="499" y="177" text-anchor="middle" class="lbl d-xs">Monitor Progress</text>
      <text x="499" y="192" text-anchor="middle" class="lbl d-xs">Against Plan</text>

      <!-- Decision 1 (Monitor) -->
      <line x1="558" y1="180" x2="584" y2="180" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <polygon points="602,164 620,180 602,196 584,180" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>

      <!-- No problems -> Decision 2 -->
      <line x1="602" y1="164" x2="602" y2="70" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="610" y="126" class="lbl d-xs">[no problems]</text>

      <polygon points="602,34 620,50 602,66 584,50" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>

      <!-- Unfinished loop -->
      <polyline points="584,50 499,50 499,94" fill="none" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="542" y="42" text-anchor="middle" class="lbl d-xs">[unfinished]</text>

      <!-- Finished -> End -->
      <line x1="620" y1="50" x2="702" y2="50" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="662" y="40" text-anchor="middle" class="lbl d-xs">[project finished]</text>
      <circle cx="718" cy="50" r="12" fill="none" stroke="var(--diag-stroke)" stroke-width="1.8"/>
      <circle cx="718" cy="50" r="7" fill="var(--diag-stroke)"/>

      <!-- Minor problems -> loop back to Schedule -->
      <polyline points="602,196 602,222 323,222 323,174" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="464" y="237" text-anchor="middle" class="lbl d-xs">[minor problems and slippages]</text>

      <!-- Serious problems -->
      <polyline points="620,180 650,180 650,248" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5"/>
      <text x="656" y="218" class="lbl d-xs">[serious problems]</text>
      <line x1="560" y1="248" x2="725" y2="248" stroke="var(--diag-stroke)" stroke-width="4"/>
      <line x1="588" y1="248" x2="588" y2="266" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="696" y1="248" x2="696" y2="266" stroke="var(--diag-arrow)" stroke-width="1.4" marker-end="url(#arr)"/>

      <rect x="520" y="268" width="136" height="44" rx="14" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="588" y="287" text-anchor="middle" class="lbl d-xs">Initiate Risk</text>
      <text x="588" y="302" text-anchor="middle" class="lbl d-xs">Mitigation Actions</text>

      <rect x="664" y="268" width="76" height="44" rx="14" fill="var(--diag-box)" stroke="var(--diag-stroke)" stroke-width="1.5"/>
      <text x="702" y="287" text-anchor="middle" class="lbl d-xs">Replan</text>
      <text x="702" y="302" text-anchor="middle" class="lbl d-xs">Project</text>
    `)
  };

  D['m5-scheduling-process'] = {
    module: 5,
    fig: 'Fig. 23.4',
    title: 'The Project Scheduling Process',
    questions: ['Project Scheduling Process (M5)'],
    drawSteps: [
      'Draw 5 rounded activity ovals in a horizontal row: Identify Activities → Identify Activity Dependencies → Estimate Resources for Activities → Allocate People to Activities → Create Project Charts.',
      'Add input arrow from bottom-left "Software requirements and design information" into Identify Activities, output arrow from Create Project Charts down to "Bar charts describing the project schedule", and top feedback arrow from Create Project Charts back to Estimate Resources.'
    ],
    svg: wrap(750, 195, `
      ${[
        ['Identify', 'Activities'],
        ['Identify Activity', 'Dependencies'],
        ['Estimate Resources', 'for Activities'],
        ['Allocate People', 'to Activities'],
        ['Create Project', 'Charts']
      ].map((s, i) => `
        <rect x="${16 + i*146}" y="52" width="128" height="58" rx="20" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        <text x="${80 + i*146}" y="77" text-anchor="middle" class="lbl d-xs">${s[0]}</text>
        <text x="${80 + i*146}" y="93" text-anchor="middle" class="lbl d-xs">${s[1]}</text>
        ${i < 4 ? `<line x1="${144 + i*146}" y1="81" x2="${160 + i*146}" y2="81" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>` : ''}
      `).join('')}

      <!-- Feedback -->
      <polyline points="664,52 664,18 372,18 372,50" fill="none" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="518" y="34" text-anchor="middle" class="d-xs" fill="var(--diag-muted)">Revise if resources / time insufficient</text>

      <!-- Input / Output -->
      <line x1="80" y1="146" x2="80" y2="112" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="80" y="164" text-anchor="middle" class="lbl d-xs">Software requirements</text>
      <text x="80" y="178" text-anchor="middle" class="lbl d-xs">&amp; design information</text>

      <line x1="664" y1="110" x2="664" y2="146" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="664" y="164" text-anchor="middle" class="lbl d-xs">Bar charts describing</text>
      <text x="664" y="178" text-anchor="middle" class="lbl d-xs">the project schedule</text>
    `)
  };

  D['m5-gantt-12task'] = {
    module: 5,
    fig: 'Fig. 23.6',
    title: 'Activity Bar Chart (Gantt Chart) — 12-Task Project (SEE Q10b & IA-II Q8b)',
    questions: ['SEE Feb 2025 Q10b (10M)', 'IA-II Jan 2025 Q8b (6M)', 'Project Scheduling Numerical (M5)'],
    drawSteps: [
      'Convert all durations from working days to weeks (5 working days = 1 week): T1=2w, T2=3w, T3=3w, T4=2w, T5=2w, T6=1w, T7=4w, T8=5w, T9=3w, T10=3w, T11=2w, T12=2w.',
      'Draw vertical gridlines for Weeks 0 to 12. Place independent tasks T1(0–2), T2(0–3), T4(0–2) starting at Week 0.',
      'Plot each dependent task right after its latest prerequisite finishes, marking black milestone diamonds (◆): M1@W2 (T1), M2@W2 (T4), M3@W3 (T2&T4), M4@W3 (T1&T2), M5@W5 (T3&T6), M6@W7 (T7&T8), M7@W8 (T9), M8@W10 (T10&T11), Finish@W12.'
    ],
    svg: (() => {
      const left = 64, top = 36, cw = 54, rh = 24;
      const tasks = [
        { id: 'T1', s: 0, e: 2, ms: { w: 0, txt: 'Start' } },
        { id: 'T2', s: 0, e: 3 },
        { id: 'T3', s: 2, e: 5, ms: { w: 2, txt: 'M1 (T1)' } },
        { id: 'T4', s: 0, e: 2 },
        { id: 'T5', s: 3, e: 5, ms: { w: 3, txt: 'M3 (T2,T4)' } },
        { id: 'T6', s: 3, e: 4, ms: { w: 3, txt: 'M4 (T1,T2)' } },
        { id: 'T7', s: 2, e: 6 },
        { id: 'T8', s: 2, e: 7, ms: { w: 2, txt: 'M2 (T4)' } },
        { id: 'T9', s: 5, e: 8, ms: { w: 5, txt: 'M5 (T3,T6)' } },
        { id: 'T10', s: 7, e: 10, ms: { w: 7, txt: 'M6 (T7,T8)' } },
        { id: 'T11', s: 8, e: 10, ms: { w: 8, txt: 'M7 (T9)' } },
        { id: 'T12', s: 10, e: 12, ms: { w: 10, txt: 'M8 (T10,T11)' } }
      ];
      let grid = '';
      for (let w = 0; w <= 12; w++) {
        const x = left + w * cw;
        grid += `<line x1="${x}" y1="${top}" x2="${x}" y2="${top + 12*rh + 24}" stroke="var(--diag-grid)" stroke-width="1"/>`;
        if (w < 12) grid += `<text x="${x + 4}" y="${top - 10}" class="d-mono">W${w}</text>`;
        else grid += `<text x="${x - 6}" y="${top - 10}" class="d-mono">12</text>`;
      }
      let rows = '';
      tasks.forEach((t, i) => {
        const y = top + 12 + i * rh;
        const bx = left + t.s * cw;
        const bw = (t.e - t.s) * cw;
        rows += `<text x="${left - 10}" y="${y + 13}" text-anchor="end" class="d-bold">${t.id}</text>`;
        rows += `<rect x="${bx}" y="${y + 2}" width="${bw}" height="14" rx="2" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.5"/>`;
        rows += `<text x="${bx + bw/2}" y="${y + 12}" text-anchor="middle" class="lbl d-xs">${(t.e - t.s)*5}d</text>`;
        if (t.ms) {
          const mx = left + t.ms.w * cw;
          const my = y - 1;
          rows += `<polygon points="${mx},${my-5} ${mx+5},${my} ${mx},${my+5} ${mx-5},${my}" fill="var(--diag-stroke)"/>`;
          rows += `<text x="${mx + 7}" y="${my + 3}" class="lbl d-xs" fill="var(--diag-muted)">${t.ms.txt}</text>`;
        }
      });
      // Finish diamond
      const fx = left + 12 * cw, fy = top + 12 * rh + 14;
      rows += `<polygon points="${fx},${fy-6} ${fx+6},${fy} ${fx},${fy+6} ${fx-6},${fy}" fill="var(--diag-stroke)"/>`;
      rows += `<text x="${fx - 10}" y="${fy + 4}" text-anchor="end" class="lbl d-bold">Finish (Week 12 / 60 days)</text>`;

      return wrap(750, 360, `
        <rect x="${left}" y="${top}" width="${12*cw}" height="${12*rh + 24}" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        ${grid}${rows}
      `);
    })()
  };

  D['m5-staff-12task'] = {
    module: 5,
    fig: 'Fig. 23.7',
    title: 'Staff Allocation Chart — 7 Developers (IA-II Q8b & Sommerville Fig. 23.7)',
    questions: ['IA-II Jan 2025 Q8b: Staff Allocation vs Time Chart for 7 Developers (6M)', 'Project Scheduling (M5)'],
    drawSteps: [
      'List the 7 developers on the vertical axis: Jane, Ali, Geetha, Maya, Fred, Mary, Hong; and Weeks 0–12 on the horizontal axis.',
      'Draw full-time task bars as plain rectangles and part-time assignments with a diagonal slash (/) across the rectangle (e.g., Geetha on T2, Fred on T4, Mary on T5, Hong on T7, Jane on T9).',
      'Verify effort match: e.g. T8 (75 person-days / 25 days = 3 full-time staff) is assigned to Ali, Maya, and Fred simultaneously from Week 2 to Week 7.'
    ],
    svg: (() => {
      const left = 72, top = 34, cw = 54;
      const devs = [
        { name: 'Jane', h: 32, bars: [
          { id: 'T1', s: 0, e: 2, pt: false, row: 0 },
          { id: 'T3', s: 2, e: 5, pt: false, row: 0 },
          { id: 'T9', s: 5, e: 8, pt: true, row: 0 },
          { id: 'T10', s: 8, e: 9, pt: false, row: 0 },
          { id: 'T12', s: 10, e: 12, pt: false, row: 0 }
        ]},
        { name: 'Ali', h: 32, bars: [
          { id: 'T1', s: 0, e: 1, pt: false, row: 0 },
          { id: 'T8', s: 2, e: 7, pt: false, row: 0 }
        ]},
        { name: 'Geetha', h: 52, bars: [
          { id: 'T2', s: 0, e: 3, pt: true, row: 0 },
          { id: 'T3', s: 2, e: 3, pt: false, row: 1 },
          { id: 'T6', s: 3, e: 4, pt: false, row: 0 },
          { id: 'T7', s: 4, e: 6, pt: false, row: 0 },
          { id: 'T10', s: 7, e: 10, pt: false, row: 0 }
        ]},
        { name: 'Maya', h: 32, bars: [
          { id: 'T8', s: 2, e: 7, pt: false, row: 0 }
        ]},
        { name: 'Fred', h: 32, bars: [
          { id: 'T4', s: 0, e: 2, pt: true, row: 0 },
          { id: 'T8', s: 2, e: 7, pt: false, row: 0 },
          { id: 'T11', s: 8, e: 10, pt: false, row: 0 },
          { id: 'T12', s: 10, e: 12, pt: false, row: 0 }
        ]},
        { name: 'Mary', h: 32, bars: [
          { id: 'T5', s: 3, e: 5, pt: true, row: 0 }
        ]},
        { name: 'Hong', h: 52, bars: [
          { id: 'T7', s: 2, e: 6, pt: true, row: 0 },
          { id: 'T6', s: 3, e: 4, pt: false, row: 1 }
        ]}
      ];
      const totalH = devs.reduce((a, d) => a + d.h, 0) + 12;
      let grid = '';
      for (let w = 0; w <= 12; w++) {
        const x = left + w * cw;
        grid += `<line x1="${x}" y1="${top}" x2="${x}" y2="${top + totalH}" stroke="var(--diag-grid)" stroke-width="1"/>`;
        if (w < 12) grid += `<text x="${x + 4}" y="${top - 10}" class="d-mono">W${w}</text>`;
      }
      let body = '';
      let curY = top + 6;
      devs.forEach(d => {
        body += `<text x="${left - 10}" y="${curY + 18}" text-anchor="end" class="d-bold">${d.name}</text>`;
        d.bars.forEach(b => {
          const bx = left + b.s * cw;
          const bw = (b.e - b.s) * cw;
          const by = curY + b.row * 22 + 3;
          body += `<rect x="${bx}" y="${by}" width="${bw}" height="19" fill="${b.pt ? 'var(--diag-box)' : 'var(--diag-highlight)'}" stroke="var(--diag-stroke)" stroke-width="1.4"/>`;
          if (b.pt) body += `<line x1="${bx}" y1="${by}" x2="${bx+bw}" y2="${by+19}" stroke="var(--diag-stroke)" stroke-width="1.1"/>`;
          body += `<text x="${bx + 6}" y="${by + 13}" class="lbl d-xs">${b.id}</text>`;
        });
        curY += d.h;
        body += `<line x1="${left}" y1="${curY}" x2="${left + 12*cw}" y2="${curY}" stroke="var(--diag-grid)" stroke-width="0.8"/>`;
      });
      return wrap(750, top + totalH + 30, `
        <rect x="${left}" y="${top}" width="${12*cw}" height="${totalH}" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.6"/>
        ${grid}${body}
        <text x="${left}" y="${top + totalH + 20}" class="d-xs" fill="var(--diag-muted)">Legend: Plain box = Full-time assignment | Diagonal line (＼) across box = Part-time assignment</text>
      `);
    })()
  };

  D['m5-gantt-10task'] = {
    module: 5,
    fig: 'IA-II Q7b Solution',
    title: 'Worked PYQ: Activity Bar Chart & Staff Allocation — 10-Task Project (IA-II Q7b)',
    questions: ['IA-II Jan 2025 Q7b: 10-Task Activity Bar Chart & Staff Allocation (6M)'],
    drawSteps: [
      'Compute start & finish days from dependencies: T1(0–10), T2(10–25), T3(10–25), T5(10–30), T4(25–32), T6(32–37), T7(37–41), T8(41–49), T9(49–59), T10(59–71). Total = 71 days.',
      'Draw the Activity Bar Chart (top) over Days 0–75 with milestones M1–M8.',
      'Draw the Staff Allocation Chart (bottom) for 3 developers (Dev 1 handles critical path T1→T2→T4→T6→T7→T8→T9→T10; Dev 2 handles parallel T3; Dev 3 handles parallel T5).'
    ],
    svg: (() => {
      const left = 56, cw = 8.6; // 75 days * 8.6 = 645px
      const tasks = [
        { id: 'T1', s: 0, e: 10, m: '' },
        { id: 'T2', s: 10, e: 25, m: 'M1' },
        { id: 'T3', s: 10, e: 25, m: 'M2' },
        { id: 'T4', s: 25, e: 32, m: 'M3' },
        { id: 'T5', s: 10, e: 30, m: 'M1' },
        { id: 'T6', s: 32, e: 37, m: 'M4' },
        { id: 'T7', s: 37, e: 41, m: 'M6' },
        { id: 'T8', s: 41, e: 49, m: 'M5' },
        { id: 'T9', s: 49, e: 59, m: 'M7' },
        { id: 'T10', s: 59, e: 71, m: 'M8' }
      ];
      let out = `<text x="16" y="18" class="d-bold">(i) Activity Bar Chart (Days 0 to 71 — Critical Path = 71 days)</text>`;
      const top1 = 36, rh = 20;
      out += `<rect x="${left}" y="${top1}" width="${75*cw}" height="${10*rh + 8}" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>`;
      for (let d = 0; d <= 75; d += 5) {
        const x = left + d * cw;
        out += `<line x1="${x}" y1="${top1}" x2="${x}" y2="${top1 + 10*rh + 8}" stroke="var(--diag-grid)" stroke-width="1"/>`;
        out += `<text x="${x}" y="${top1 - 5}" text-anchor="middle" class="d-xs">${d}</text>`;
      }
      tasks.forEach((t, i) => {
        const y = top1 + 5 + i * rh;
        const bx = left + t.s * cw, bw = (t.e - t.s) * cw;
        out += `<text x="${left - 8}" y="${y + 12}" text-anchor="end" class="d-xs">${t.id}</text>`;
        out += `<rect x="${bx}" y="${y + 1}" width="${bw}" height="14" rx="2" fill="var(--diag-highlight)" stroke="var(--diag-stroke)" stroke-width="1.3"/>`;
        out += `<text x="${bx + bw + 4}" y="${y + 12}" class="lbl d-xs">${t.s}–${t.e}d${t.m ? ' ('+t.m+')' : ''}</text>`;
      });

      // Staff chart
      const top2 = 278;
      out += `<text x="16" y="${top2 - 14}" class="d-bold">(ii) Staff Allocation Chart (3 Developers — Zero Overlap)</text>`;
      out += `<rect x="${left}" y="${top2}" width="${75*cw}" height="82" fill="var(--diag-bg)" stroke="var(--diag-stroke)" stroke-width="1.5"/>`;
      for (let d = 0; d <= 75; d += 10) {
        const x = left + d * cw;
        out += `<line x1="${x}" y1="${top2}" x2="${x}" y2="${top2 + 82}" stroke="var(--diag-grid)" stroke-width="1"/>`;
      }
      const staff = [
        { name: 'Dev 1', bars: [['T1',0,10],['T2',10,25],['T4',25,32],['T6',32,37],['T7',37,41],['T8',41,49],['T9',49,59],['T10',59,71]] },
        { name: 'Dev 2', bars: [['T3',10,25]] },
        { name: 'Dev 3', bars: [['T5',10,30]] }
      ];
      staff.forEach((st, i) => {
        const y = top2 + 8 + i * 25;
        out += `<text x="${left - 8}" y="${y + 14}" text-anchor="end" class="d-bold">${st.name}</text>`;
        st.bars.forEach(b => {
          const bx = left + b[1] * cw, bw = (b[2] - b[1]) * cw;
          out += `<rect x="${bx}" y="${y}" width="${bw}" height="18" fill="${i===0 ? 'var(--diag-accent-soft)' : 'var(--diag-highlight)'}" stroke="var(--diag-stroke)" stroke-width="1.3"/>`;
          out += `<text x="${bx + bw/2}" y="${y + 13}" text-anchor="middle" class="lbl d-xs">${b[0]}</text>`;
        });
      });
      return wrap(750, 376, out);
    })()
  };
})(window.SEPM.diagrams);
