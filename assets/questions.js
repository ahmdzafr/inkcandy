/* Sample question set. Same shape as site/content/questions.json, plus the six explanation parts. */
window.MCX_QUESTIONS = [
  {
    id:'dka-first-step', topic:'Diabetic ketoacidosis', subject:'Endocrinology',
    stem:'A 19-year-old with type 1 diabetes has vomiting and abdominal pain. Glucose 28 mmol/L, pH 7.08, bicarbonate 9 mmol/L, blood ketones 5.2 mmol/L. Blood pressure is 96/60 mmHg. What is the first step in management?',
    options:['IV 0.9% sodium chloride','IV insulin bolus of 10 units','IV sodium bicarbonate','Subcutaneous long-acting insulin alone','IV potassium chloride before anything else'],
    answer:0,
    detail:'Low blood pressure with severe acidosis: the circulating volume is the first problem.',
    trap:'Reaching for insulin first. Insulin before fluids can deepen hypotension and drop potassium fast.',
    rule:'Fluids first, then a fixed-rate IV insulin infusion at 0.1 units/kg/hour. No bolus.',
    why:['','A bolus is not recommended; a fixed-rate infusion is.','Bicarbonate is not routine; the acidosis corrects with fluids and insulin.','Long-acting insulin is continued alongside treatment, but cannot treat DKA on its own.','Potassium goes into the fluids according to the measured level, not as a first step.'],
    aid:'F, I, K: fluids, insulin, then potassium into the bags.'
  },
  {
    id:'dissection-ix', topic:'Aortic dissection', subject:'Cardiology',
    stem:'A 62-year-old with long-standing hypertension has sudden tearing chest pain radiating to the back. Blood pressure is 168/94 mmHg in the right arm and 132/80 mmHg in the left. The ECG shows no ST change. What is the most appropriate next investigation?',
    options:['CT aortic angiography','Troponin, then repeat ECG in 3 hours','Chest X-ray alone','Exercise tolerance test','D-dimer'],
    answer:0,
    detail:'Tearing pain to the back plus a blood pressure difference between the arms.',
    trap:'Treating it as a heart attack and giving antiplatelets or thrombolysis.',
    rule:'Suspected dissection in a stable patient: CT angiography. If unstable: transoesophageal echo.',
    why:['','Waiting hours delays a diagnosis that is time-critical.','It may show a widened mediastinum but cannot rule dissection out.','Stressing the heart is dangerous here and answers the wrong question.','Non-specific; it cannot confirm the diagnosis.'],
    aid:'Tear to the back, arms that don’t match: scan the aorta.'
  },
  {
    id:'inferior-stemi', topic:'Acute coronary syndrome', subject:'Cardiology',
    stem:'A 58-year-old has central chest pain. The ECG shows ST elevation in II, III and aVF with ST depression in aVL. Which artery is most likely occluded?',
    options:['Left anterior descending','Left circumflex','Right coronary artery','Left main stem','First diagonal branch'],
    answer:2,
    detail:'Elevation in the inferior leads with reciprocal depression in aVL.',
    trap:'Picking the circumflex. It supplies the inferior wall in a minority of people; the right coronary artery is the usual culprit.',
    rule:'II, III, aVF: inferior, usually RCA. V1 to V4: anterior, LAD. I, aVL, V5 to V6: lateral, circumflex.',
    why:['The LAD gives anterior changes in V1 to V4.','Possible, but less common than the RCA for an inferior infarct.','','Left main occlusion gives widespread changes, often with aVR elevation.','A diagonal branch gives high lateral changes in I and aVL.'],
    aid:'The inferior leads look up from the feet; the right coronary runs along the bottom.'
  },
  {
    id:'hyperkalaemia-first', topic:'Acute kidney injury', subject:'Nephrology',
    stem:'A 71-year-old with acute kidney injury has potassium 7.1 mmol/L. The ECG shows tall tented T waves and broad QRS complexes. What should be given first?',
    options:['IV insulin with glucose','Nebulised salbutamol','Oral calcium resonium','IV calcium gluconate','IV furosemide'],
    answer:3,
    detail:'ECG changes are present: the heart needs protecting before the potassium is lowered.',
    trap:'Insulin with glucose lowers potassium, but it does not stabilise the heart muscle.',
    rule:'Hyperkalaemia with ECG changes: IV calcium first, then insulin with glucose to shift potassium into cells.',
    why:['Correct second step, but it does not protect the myocardium.','An add-on to shift potassium, not the first drug.','Works over hours and does nothing for the heart now.','','Unreliable in AKI and not a first-line emergency treatment.'],
    aid:'Calcium covers the heart; insulin moves the potassium.'
  },
  {
    id:'cushing-cause', topic:'Cushing syndrome', subject:'Endocrinology',
    stem:'A 45-year-old on long-term treatment for severe asthma has central weight gain, thin skin, purple striae and new hypertension. What is the most likely cause?',
    options:['Pituitary adenoma','Exogenous glucocorticoids','Adrenal adenoma','Ectopic ACTH from small cell lung cancer','Primary hyperaldosteronism'],
    answer:1,
    detail:'Long-term treatment for severe asthma means steroid exposure.',
    trap:'Jumping to a pituitary adenoma. It is the commonest cause made by the body, not the commonest cause overall.',
    rule:'The commonest cause of Cushing syndrome is glucocorticoid treatment. Check the drug history first.',
    why:['The commonest endogenous cause, but the history points to steroids.','','An endogenous cause, much rarer than steroid use.','Usually rapid onset with weight loss, pigmentation and low potassium.','Causes hypertension and low potassium, not Cushingoid features.'],
    aid:'Ask about the inhaler and the tablets before you scan the pituitary.'
  },
  {
    id:'parkinson-first', topic:'Parkinson disease', subject:'Neurology',
    stem:'A 68-year-old has a resting tremor, slowness of movement and rigidity. The motor symptoms now affect daily life. What is the first-line treatment?',
    options:['Amantadine','Propranolol','Haloperidol','Donepezil','Levodopa with a dopa decarboxylase inhibitor'],
    answer:4,
    detail:'Motor symptoms that affect quality of life.',
    trap:'Propranolol treats essential tremor, not Parkinson disease.',
    rule:'Offer levodopa first line when motor symptoms affect quality of life.',
    why:['Used later, mainly for dyskinesia.','Treats essential tremor, which is worse on movement.','Blocks dopamine and worsens parkinsonism.','For dementia, not motor symptoms.',''],
    aid:'Tremor at rest that settles on movement: think dopamine, start levodopa.'
  }
];
