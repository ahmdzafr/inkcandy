window.MCX_RESOURCES = {
  'cardiology': {
    title: 'Cardiology',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'coral',
    lede: 'The whole system, in the order the exam tests it: recognise, decide, act.',
    progress: 34,
    drillHref: 'drill.html',
    prev: { id: 'ophthalmology', title: 'Ophthalmology' },
    next: { id: 'neurology', title: 'Neurology' },
    sections: [
      {
        id: 's1',
        title: 'Acute coronary syndrome',
        html: `<p>Chest pain with ST elevation is a STEMI until proven otherwise. The decision that earns the mark is reperfusion, and the timing is what separates the options.</p>
        <ul><li>Primary PCI if it can be delivered within 120 minutes of when fibrinolysis could have been given.</li><li>Fibrinolysis if PCI cannot be delivered in time and symptoms began within 12 hours.</li><li>Do not wait for troponin when the ECG already shows ST elevation.</li></ul>
        <div class="callout trap"><span class="ic" data-icon="trap"></span><h4>The trap</h4><p>Waiting for troponin before reperfusion. The ECG makes the diagnosis; the blood test only confirms it later.</p></div>
        <div class="callout rule"><span class="ic" data-icon="rule"></span><h4>The rule</h4><p>ST elevation plus ischaemic pain: reperfuse now. PCI if it can be done in time, otherwise fibrinolysis.</p></div>`
      },
      {
        id: 's2',
        title: 'Reading the territory',
        html: `<p>Questions often give the ECG leads and ask for the artery. Learn the table once and the questions become one-step.</p>
        <div class="table-wrap"><table><thead><tr><th>Leads</th><th>Territory</th><th>Usual artery</th></tr></thead><tbody>
          <tr><td>II, III, aVF</td><td>Inferior</td><td>Right coronary</td></tr>
          <tr><td>V1 to V4</td><td>Anterior and septal</td><td>Left anterior descending</td></tr>
          <tr><td>I, aVL, V5, V6</td><td>Lateral</td><td>Left circumflex</td></tr>
          <tr><td>V7 to V9</td><td>Posterior</td><td>Circumflex or right coronary</td></tr>
        </tbody></table></div>
        <div class="callout aid"><span class="ic" data-icon="bulb"></span><h4>Memory aid</h4><p>The inferior leads look up from the feet; the right coronary runs along the bottom of the heart.</p></div>`
      },
      {
        id: 's3',
        title: 'Aortic dissection',
        html: `<p>Tearing pain that goes to the back, with a blood pressure difference between the arms, is a dissection until scanned. It also has to be excluded before any thrombolysis.</p>
        <div class="callout pattern"><span class="ic" data-icon="target"></span><h4>How it is asked</h4><p>A hypertensive patient, sudden tearing pain, unequal arm pressures, a normal ECG. The question asks for the next investigation.</p></div>
        <div class="callout note"><span class="ic" data-icon="eye"></span><h4>Deciding detail</h4><p>The pressure difference between the arms. A heart attack does not cause it.</p></div>`
      }
    ],
    check: {
      q: 'ST elevation in II, III and aVF. Which artery is most likely blocked?',
      options: [
        { label: 'Left anterior descending', ok: false },
        { label: 'Right coronary', ok: true },
        { label: 'Left circumflex', ok: false }
      ],
      okMsg: 'Right. Inferior leads, right coronary.',
      noMsg: 'Not this one. Inferior leads point to the right coronary artery.'
    }
  },
  'mcq-architecture': {
    title: 'MCQ Architecture',
    category: 'Core Books',
    categoryHref: 'core-books.html',
    tag: 'Book',
    color: 'violet',
    lede: 'How the exam is built, and how its questions are written.',
    progress: 64,
    prev: null,
    next: { id: 'memory-master', title: 'Memory Master' },
    sections: [
      { id: 's1', title: 'Anatomy of a stem', html: '<p>Every clinical vignette is built around a single deciding detail. Read the last sentence first, then scan the stem for the pivot.</p>' },
      { id: 's2', title: 'Distractor patterns', html: '<p>Wrong options are rarely random—they are usually the right answer to a slightly different patient or one step earlier in the algorithm.</p>' }
    ]
  },
  'memory-master': {
    title: 'Memory Master',
    category: 'Core Books',
    categoryHref: 'core-books.html',
    tag: 'Book',
    color: 'sun',
    lede: 'Core file: learn it by recalling it, not rereading it.',
    progress: 12,
    prev: { id: 'mcq-architecture', title: 'MCQ Architecture' },
    next: null,
    sections: [
      { id: 's1', title: 'Active recall first', html: '<p>Close the page before you think you are ready. Struggle is the signal that builds retrieval strength.</p>' },
      { id: 's2', title: 'Spaced intervals', html: '<p>Revisit missed rules at 1 day, 3 days, and 7 days rather than cramming in a single sitting.</p>' }
    ]
  },
  'pattern-analysis': {
    title: 'Pattern Analysis',
    category: 'Exam Intelligence & Strategy',
    categoryHref: 'exam-intelligence.html',
    tag: 'Analysis',
    color: 'tang',
    lede: 'What repeated across four papers: the topics, the question shapes, and the traps that came back.',
    progress: 0,
    prev: null,
    next: { id: 'high-yield-topic-pool', title: 'High-Yield Topic Pool' },
    sections: [
      { id: 's1', title: 'Recurring stems', html: '<p>Across recent sittings, the same core presentations—acute chest pain, ectopic pregnancy, and electrolyte emergencies—reappear with only the numbers changed.</p>' }
    ]
  },
  'high-yield-topic-pool': {
    title: 'High-Yield Topic Pool',
    category: 'Exam Intelligence & Strategy',
    categoryHref: 'exam-intelligence.html',
    tag: 'Ranking',
    color: 'coral',
    lede: 'Topics ranked by how often they are tested, so your next hour goes where the marks are.',
    progress: 0,
    prev: { id: 'pattern-analysis', title: 'Pattern Analysis' },
    next: null,
    sections: [
      { id: 's1', title: 'Top-weighted domains', html: '<p>Medicine (Cardiology, GI, Renal) and Surgery (GI, Breast, Orthopaedics) account for the largest share of scored items.</p>' }
    ]
  },
  'magic-table': {
    title: 'Magic Table',
    category: 'Quick Reference',
    categoryHref: 'quick-reference.html',
    tag: 'Sheet',
    color: 'sky',
    lede: 'Thresholds and cut-offs in one table.',
    progress: 0,
    prev: null,
    next: { id: 'symptom-clusters', title: 'Symptom Clusters' },
    sections: [
      { id: 's1', title: 'Key thresholds', html: '<p>Critical lab cut-offs, blood pressure targets, and timing windows side by side for rapid revision.</p>' }
    ]
  },
  'symptom-clusters': {
    title: 'Symptom Clusters',
    category: 'Quick Reference',
    categoryHref: 'quick-reference.html',
    tag: 'Sheet',
    color: 'lilac',
    lede: 'Presentations grouped by what they point to.',
    progress: 0,
    prev: { id: 'magic-table', title: 'Magic Table' },
    next: { id: 'repeat-offenders', title: 'Repeat Offenders' },
    sections: [
      { id: 's1', title: 'Classic triads & clusters', html: '<p>Groupings that immediately narrow the differential diagnosis in a timed stem.</p>' }
    ]
  },
  'repeat-offenders': {
    title: 'Repeat Offenders',
    category: 'Quick Reference',
    categoryHref: 'quick-reference.html',
    tag: 'Sheet',
    color: 'coral',
    lede: 'Questions that keep coming back in past papers.',
    progress: 0,
    prev: { id: 'symptom-clusters', title: 'Symptom Clusters' },
    next: null,
    sections: [
      { id: 's1', title: 'High-frequency repeats', html: '<p>Concepts tested across multiple sittings where the wording changes but the underlying rule stays identical.</p>' }
    ]
  },
  'neurology': {
    title: 'Neurology',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'violet',
    lede: 'Localise the lesion first, then pick the investigation and treatment.',
    progress: 18,
    prev: { id: 'cardiology', title: 'Cardiology' },
    next: { id: 'respiratory', title: 'Respiratory' },
    sections: [
      { id: 's1', title: 'Stroke & TIA', html: '<p>Time of onset and CT head to exclude haemorrhage before thrombolysis.</p>' }
    ]
  },
  'respiratory': {
    title: 'Respiratory',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'sky',
    lede: 'Airway, gas exchange, and acute respiratory failure in exam order.',
    progress: 52,
    prev: { id: 'neurology', title: 'Neurology' },
    next: { id: 'dermatology', title: 'Dermatology' },
    sections: [
      { id: 's1', title: 'Acute asthma & COPD', html: '<p>Target saturations, bronchodilators, steroids, and when to escalate to NIV.</p>' }
    ]
  },
  'dermatology': {
    title: 'Dermatology',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'sun',
    lede: 'Morphology, distribution, and the red-flag rashes you cannot miss.',
    progress: 0,
    prev: { id: 'respiratory', title: 'Respiratory' },
    next: { id: 'urology', title: 'Urology' },
    sections: [
      { id: 's1', title: 'Emergency rashes', html: '<p>Stevens-Johnson syndrome, toxic epidermal necrolysis, and necrotising fasciitis.</p>' }
    ]
  },
  'urology': {
    title: 'Urology',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'mint',
    lede: 'Stones, retention, haematuria, and acute scrotal pain.',
    progress: 8,
    prev: { id: 'dermatology', title: 'Dermatology' },
    next: { id: 'gynaecology', title: 'Gynaecology' },
    sections: [
      { id: 's1', title: 'Testicular torsion', html: '<p>Sudden unilateral scrotal pain in a young male is torsion until surgical exploration.</p>' }
    ]
  },
  'gynaecology': {
    title: 'Gynaecology',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'lilac',
    lede: 'Abnormal bleeding, pelvic pain, and early pregnancy emergencies.',
    progress: 0,
    prev: { id: 'urology', title: 'Urology' },
    next: { id: 'obstetrics', title: 'Obstetrics' },
    sections: [
      { id: 's1', title: 'Ectopic pregnancy', html: '<p>Any woman of reproductive age with abdominal pain and bleeding needs a pregnancy test first.</p>' }
    ]
  },
  'obstetrics': {
    title: 'Obstetrics',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'tang',
    lede: 'Antenatal screening, hypertensive disorders, and intrapartum emergencies.',
    progress: 26,
    prev: { id: 'gynaecology', title: 'Gynaecology' },
    next: { id: 'paediatrics', title: 'Paediatrics' },
    sections: [
      { id: 's1', title: 'Pre-eclampsia & eclampsia', html: '<p>Magnesium sulfate for seizure prophylaxis and treatment; delivery is the definitive cure.</p>' }
    ]
  },
  'paediatrics': {
    title: 'Paediatrics',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'sun',
    lede: 'Neonatal resuscitation, developmental milestones, and acute childhood illness.',
    progress: 0,
    prev: { id: 'obstetrics', title: 'Obstetrics' },
    next: { id: 'ent', title: 'ENT' },
    sections: [
      { id: 's1', title: 'The unwell child', html: '<p>Recognising compensated shock early—tachycardia and delayed capillary refill precede hypotension.</p>' }
    ]
  },
  'ent': {
    title: 'ENT',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'mint',
    lede: 'Airway, ear, nose, and throat presentations tested in clinical stems.',
    progress: 71,
    prev: { id: 'paediatrics', title: 'Paediatrics' },
    next: { id: 'ophthalmology', title: 'Ophthalmology' },
    sections: [
      { id: 's1', title: 'Epistaxis & airway', html: '<p>Little’s area, anterior packing, and when to suspect a posterior bleed.</p>' }
    ]
  },
  'ophthalmology': {
    title: 'Ophthalmology',
    category: 'MadMedics Systems',
    categoryHref: 'systems.html',
    tag: 'Systems book',
    color: 'violet',
    lede: 'Acute red eye, sudden visual loss, and optic nerve signs.',
    progress: 0,
    prev: { id: 'ent', title: 'ENT' },
    next: { id: 'cardiology', title: 'Cardiology' },
    sections: [
      { id: 's1', title: 'Sudden visual loss', html: '<p>Central retinal artery occlusion, retinal detachment, and giant cell arteritis.</p>' }
    ]
  }
};
