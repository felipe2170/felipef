import {
  acceptedAbstracts,
  presentations,
  primaryStudies,
  researchOutputs,
  type Presentation,
  type PrimaryStudy,
  type ResearchOutput,
} from "./site";

/**
 * One English page per research question, at /research/<slug>.
 *
 * Rules for this file:
 * - Exact output titles, authors, stages, and venues come from lib/site.ts.
 *   Never retype them here.
 * - A page can show several outputs on the same question. That does not state
 *   that the outputs come from one study.
 * - Do not report results from unpublished work. `evidence` holds published
 *   work by other groups, each with a DOI checked in PubMed (December 2026).
 */
export type Evidence = {
  finding: string;
  citation: string;
  doi?: string;
  /** Only for sources without a DOI, such as a drug label. */
  url?: string;
};

export type StudyPage = {
  slug: string;
  studyIds: string[];
  topic: string;
  title: string;
  seoTitle: string;
  description: string;
  question: string;
  context: string[];
  evidence: Evidence[];
  related: string[];
  post?: string;
  about: string[];
};

const source = {
  sesar: {
    finding:
      "SESAR randomized 687 adults with moderate to severe ARDS in 37 French ICUs to sevoflurane or propofol. Survival at 90 days was 47.1% with sevoflurane and 55.7% with propofol (hazard ratio 1.31; 95% CI, 1.05 to 1.62).",
    citation: "Jabaudon M, et al. JAMA. 2025;333(18):1608-1617",
    doi: "10.1001/jama.2025.3169",
  },
  saveIcu: {
    finding:
      "SAVE-ICU randomized 786 adults with acute hypoxemic respiratory failure in 14 Canadian ICUs. Hospital mortality was 42.5% with an isoflurane-based strategy and 43.8% with intravenous sedation (risk ratio 0.98; 95% CI, 0.84 to 1.14).",
    citation: "Jerath A, et al. JAMA. 2026;336(23):2144-2153",
    doi: "10.1001/jama.2026.18471",
  },
  umbrella: {
    finding:
      "An umbrella review of 16 systematic reviews concluded that the evidence supports neither routine adoption nor avoidance of volatile sedation. One sevoflurane trial in ARDS carried 78.2% of the weight in the randomized mortality estimate.",
    citation: "Obiol Rovira M, et al. J Clin Anesth. 2026;118:112410",
    doi: "10.1016/j.jclinane.2026.112410",
  },
  guan: {
    finding:
      "In a phase 3 trial of 211 mechanically ventilated patients, 99.1% of them postoperative, sedation success was 98.1% with remimazolam tosylate and 96.2% with propofol, which met the noninferiority margin. Mean treatment lasted about 11 hours.",
    citation: "Guan X, et al. Anesthesiology. 2026;145(1):72-83",
    doi: "10.1097/ALN.0000000000006047",
  },
  shosreb: {
    finding:
      "SHOSREB randomized 164 ventilated patients who needed light sedation. Sedation success was 97.5% with remimazolam besylate and 97.5% with propofol, with median infusions of 10.5 and 11.0 hours.",
    citation: "Yang X, et al. Intensive Care Med. 2026;52(5):1001-1011",
    doi: "10.1007/s00134-026-08381-x",
  },
  nakahara: {
    finding:
      "A meta-analysis of six randomized trials (705 patients) found no significant difference between remimazolam and propofol in time at target sedation (mean difference −0.45%; 95% CI, −2.46 to 1.55). Several clinical and safety estimates were imprecise.",
    citation: "Nakahara S, et al. J Crit Care. 2027;97:155798",
    doi: "10.1016/j.jcrc.2026.155798",
  },
  padis: {
    finding:
      "The 2025 focused update of the SCCM guideline conditionally recommends dexmedetomidine over propofol for sedation in adult ICU patients.",
    citation: "Lewis K, et al. Crit Care Med. 2025;53(3):e711-e727",
    doi: "10.1097/CCM.0000000000006574",
  },
  brown: {
    finding:
      "In a randomized trial nested in a larger study, blood pressure during bypass was kept above each patient’s lower limit of autoregulation. Delirium occurred in 38% of the intervention group and 53% of the usual-care group (odds ratio 0.55; 95% CI, 0.31 to 0.97).",
    citation: "Brown CH, et al. JAMA Surg. 2019;154(9):819-826",
    doi: "10.1001/jamasurg.2019.1163",
  },
  hogue: {
    finding:
      "A randomized trial of 460 patients set blood-pressure targets during bypass from each patient’s autoregulation data. The composite of stroke, new ischemic injury on MRI, or cognitive decline did not differ, but clinically detected delirium was less frequent (8.2% vs 14.9%).",
    citation:
      "Hogue CW, et al. Semin Thorac Cardiovasc Surg. 2021;33(2):429-438",
    doi: "10.1053/j.semtcvs.2020.09.032",
  },
  nirs: {
    finding:
      "A 2026 narrative review of near-infrared spectroscopy notes that the monitor estimates regional oxygen saturation, not cerebral blood flow, and that effects on delirium, stroke, and mortality remain uncertain.",
    citation: "Wolf MC, et al. Diagnostics (Basel). 2026;16(23):4140",
    doi: "10.3390/diagnostics16234140",
  },
  vu: {
    finding:
      "A review of autoregulation monitoring reports that the lower limit of autoregulation varies from about 40 to 90 mm Hg between adults, which is the argument against one blood-pressure target for every patient.",
    citation: "Vu EL, et al. Br J Anaesth. 2024;132(6):1260-1273",
    doi: "10.1016/j.bja.2024.01.043",
  },
  mimic: {
    finding:
      "MIMIC-IV is a publicly available, deidentified database from the electronic health record of the Beth Israel Deaconess Medical Center in Boston.",
    citation: "Johnson AEW, et al. Sci Data. 2023;10(1):1",
    doi: "10.1038/s41597-022-01899-x",
  },
} satisfies Record<string, Evidence>;

export const studyPages: StudyPage[] = [
  {
    slug: "inhaled-vs-intravenous-sedation-icu",
    studyIds: ["inhaled-sedation-mortality", "inhaled-sedation-trials"],
    topic: "ICU sedation",
    title: "Inhaled vs intravenous sedation in mechanically ventilated adults",
    seoTitle: "Inhaled vs Intravenous Sedation and ICU Mortality (ATS 2027)",
    description:
      "Meta-analysis with trial sequential analysis of inhaled vs intravenous sedation and mortality in ventilated ICU adults. Accepted for ATS 2027. Figueiredo FC, et al.",
    question:
      "In adults who receive mechanical ventilation in the ICU, does inhaled sedation change mortality compared with intravenous sedation?",
    context: [
      "Isoflurane and sevoflurane are volatile anesthetics. In the ICU, a device in the breathing circuit vaporizes the drug, and the patient eliminates most of it through the lungs. Trials have measured faster wake-up and lower opioid doses with this route. Mortality is a separate question, and the two largest randomized trials did not agree.",
      "Two of my outputs address it. The ATS 2027 poster examines mortality and adds trial sequential analysis, which estimates how much randomized information a meta-analysis needs before its result is stable. The manuscript in preparation reviews the randomized trials and is registered in PROSPERO.",
    ],
    evidence: [source.sesar, source.saveIcu, source.umbrella],
    related: [
      "remimazolam-vs-propofol-icu-sedation",
      "remimazolam-vs-standard-of-care-icu",
      "automated-vs-manual-oxygen-titration",
    ],
    post: "inhaled-vs-iv-sedation-icu",
    about: ["Inhaled sedation", "Isoflurane", "Sevoflurane", "Critical care"],
  },
  {
    slug: "remimazolam-vs-propofol-icu-sedation",
    studyIds: ["remimazolam-propofol"],
    topic: "ICU sedation",
    title: "Remimazolam vs propofol for ICU sedation",
    seoTitle:
      "Remimazolam vs Propofol for ICU Sedation: Meta-Analysis (SCCM 2027)",
    description:
      "A meta-analysis of remimazolam vs propofol for sedation in mechanically ventilated ICU patients, accepted for the SCCM Critical Care Congress 2027.",
    question:
      "In mechanically ventilated ICU patients, how does remimazolam compare with propofol for sedation?",
    context: [
      "Propofol is a standard ICU sedative. Its limits are hypotension, hypertriglyceridemia, and, rarely, propofol infusion syndrome. Remimazolam is a short-acting benzodiazepine that tissue esterases convert to an inactive metabolite, and flumazenil can reverse it.",
      "The two trials below used infusions of about 11 hours. They say little about sedation that lasts several days.",
    ],
    evidence: [
      source.guan,
      source.shosreb,
      source.nakahara,
      {
        finding:
          "The US label for remimazolam (Byfavo) covers procedural sedation in adults for procedures of 30 minutes or less. An ICU infusion is therefore off-label in the United States.",
        citation: "Byfavo prescribing information",
        url: "https://www.drugs.com/pro/byfavo.html",
      },
    ],
    related: [
      "remimazolam-vs-standard-of-care-icu",
      "remimazolam-icu-network-meta-analysis",
      "inhaled-vs-intravenous-sedation-icu",
    ],
    about: ["Remimazolam", "Propofol", "Sedation", "Critical care"],
  },
  {
    slug: "remimazolam-vs-standard-of-care-icu",
    studyIds: ["remimazolam-soc"],
    topic: "ICU sedation",
    title: "Remimazolam vs standard-of-care sedation in the adult ICU",
    seoTitle: "Remimazolam vs Standard of Care in the Adult ICU (SCCM 2027)",
    description:
      "Systematic review and meta-analysis of remimazolam vs standard-of-care sedation in adult ICUs, accepted for SCCM 2027. First author: Felipe C. Figueiredo, MD.",
    question:
      "In adult ICU patients, how does remimazolam compare with the sedatives already in routine use?",
    context: [
      "Standard sedation differs between ICUs. Propofol, dexmedetomidine, and midazolam are all plausible comparators, and each has a different profile for hypotension, bradycardia, accumulation, and delirium. A pooled comparison with “standard of care” answers a pragmatic question, but its meaning depends on which comparators the trials used.",
      "This abstract is separate from the direct comparison with propofol and from the network meta-analysis.",
    ],
    evidence: [source.padis, source.nakahara],
    related: [
      "remimazolam-vs-propofol-icu-sedation",
      "remimazolam-icu-network-meta-analysis",
      "inhaled-vs-intravenous-sedation-icu",
    ],
    about: ["Remimazolam", "Dexmedetomidine", "Midazolam", "Critical care"],
  },
  {
    slug: "remimazolam-icu-network-meta-analysis",
    studyIds: ["remimazolam-network"],
    topic: "ICU sedation",
    title: "Remimazolam in the ICU: a network meta-analysis",
    seoTitle:
      "Remimazolam in the ICU: Systematic Review and Network Meta-Analysis",
    description:
      "PROSPERO-registered systematic review and network meta-analysis of remimazolam as a sedative in adult ICUs. Manuscript in preparation. Figueiredo FC, et al.",
    question:
      "Where does remimazolam stand among the sedatives used in adult ICUs when direct and indirect evidence are combined?",
    context: [
      "Trials compare remimazolam with different drugs, so no single pairwise meta-analysis covers the clinical choice. A network meta-analysis links those comparisons through shared comparators.",
      "That link has a condition: the trials must be similar enough in patients, sedation depth, and duration for the indirect estimates to be credible. Short postoperative sedation and multi-day sedation for respiratory failure are different settings, and that difference is central to any interpretation.",
    ],
    evidence: [source.guan, source.nakahara, source.padis],
    related: [
      "remimazolam-vs-propofol-icu-sedation",
      "remimazolam-vs-standard-of-care-icu",
      "inhaled-vs-intravenous-sedation-icu",
    ],
    about: ["Remimazolam", "Network meta-analysis", "Critical care"],
  },
  {
    slug: "early-vasopressors-fluid-restriction-septic-shock",
    studyIds: ["vasopressor-fluids"],
    topic: "Septic shock",
    title: "Early vasopressors with fluid restriction in septic shock",
    seoTitle:
      "Early Vasopressors vs Standard Fluids in Septic Shock (SCCM 2027)",
    description:
      "Early vasopressors with fluid restriction vs standard fluid resuscitation in septic shock, accepted for SCCM 2027. First author: Felipe C. Figueiredo, MD.",
    question:
      "In septic shock, how does early vasopressor use with restricted fluids compare with standard fluid resuscitation?",
    context: [
      "Early septic shock is treated with intravenous fluids and vasopressors, and the open question is the order and the dose. Fluid can restore preload, but it can also cause overload. An early vasopressor raises arterial pressure and can reduce the fluid volume given.",
      "Two variables change at the same time in this comparison: when the vasopressor starts and how much fluid the patient receives. Trials that restrict fluid and trials that only start norepinephrine early do not test the same strategy.",
    ],
    evidence: [
      {
        finding:
          "CLOVERS randomized 1,563 patients at 60 US centers. Death before discharge home by day 90 occurred in 14.0% with a restrictive fluid strategy and 14.9% with a liberal strategy (difference −0.9 percentage points; 95% CI, −4.4 to 2.6).",
        citation: "NHLBI PETAL Network. N Engl J Med. 2023;388(6):499-510",
        doi: "10.1056/NEJMoa2212663",
      },
      {
        finding:
          "A meta-analysis of 12 studies (7,281 patients) found no significant mortality difference between early and late norepinephrine in randomized trials (odds ratio 0.70; 95% CI, 0.41 to 1.19).",
        citation: "Ahn C, et al. Chest. 2024;166(6):1417-1430",
        doi: "10.1016/j.chest.2024.05.042",
      },
    ],
    related: [
      "transpulmonary-thermodilution-septic-shock-ards",
      "automated-vs-manual-oxygen-titration",
      "inhaled-vs-intravenous-sedation-icu",
    ],
    about: [
      "Septic shock",
      "Vasopressors",
      "Norepinephrine",
      "Fluid resuscitation",
    ],
  },
  {
    slug: "transpulmonary-thermodilution-septic-shock-ards",
    studyIds: ["thermodilution"],
    topic: "Hemodynamic monitoring",
    title: "Transpulmonary thermodilution in septic shock and ARDS",
    seoTitle:
      "Transpulmonary Thermodilution in Septic Shock and ARDS (SCCM 2027)",
    description:
      "A meta-analysis of randomized trials of transpulmonary thermodilution in septic shock and ARDS, accepted for the SCCM Critical Care Congress 2027.",
    question:
      "In septic shock and ARDS, does management guided by transpulmonary thermodilution improve outcomes in randomized trials?",
    context: [
      "Transpulmonary thermodilution measures cardiac output and estimates global end-diastolic volume and extravascular lung water. These values can guide fluids in patients who have shock and injured lungs together.",
      "A monitor changes outcomes only through the decisions that follow from it. Trials of thermodilution therefore test a treatment algorithm as much as a device, and the comparator (central venous pressure, a pulmonary artery catheter, or usual care) matters.",
    ],
    evidence: [
      {
        finding:
          "A randomized trial of PiCCO-guided treatment vs central venous pressure stopped for futility after 350 patients with septic shock, ARDS, or both. The odds ratio for 28-day mortality was 1.00 (95% CI, 0.66 to 1.52).",
        citation: "Zhang Z, et al. Intensive Care Med. 2015;41(3):444-451",
        doi: "10.1007/s00134-014-3638-4",
      },
      {
        finding:
          "In 120 patients with septic or nonseptic shock, thermodilution and pulmonary artery catheter algorithms gave similar ventilator-free days, organ failures, and 28-day mortality.",
        citation: "Trof RJ, et al. Crit Care Med. 2012;40(4):1177-1185",
        doi: "10.1097/CCM.0b013e31823bc5f9",
      },
    ],
    related: [
      "early-vasopressors-fluid-restriction-septic-shock",
      "automated-vs-manual-oxygen-titration",
    ],
    about: [
      "Transpulmonary thermodilution",
      "Septic shock",
      "ARDS",
      "Hemodynamic monitoring",
    ],
  },
  {
    slug: "automated-vs-manual-oxygen-titration",
    studyIds: ["oxygen-titration"],
    topic: "Respiratory support",
    title: "Automated vs manual oxygen titration in critical illness",
    seoTitle:
      "Automated vs Manual Oxygen Titration: Meta-Analysis and TSA (SCCM 2027)",
    description:
      "Meta-analysis of randomized trials, with trial sequential analysis, of automated vs manual oxygen titration in critically ill patients. Accepted for SCCM 2027.",
    question:
      "In critically ill patients, how does automated oxygen titration compare with manual titration in randomized trials?",
    context: [
      "Both hypoxemia and excess oxygen can harm, so clinicians prescribe a target range for oxygen saturation. Manual titration depends on how often staff can adjust the device. A closed-loop system reads the saturation and adjusts oxygen continuously.",
      "Time in the target range is the usual primary outcome of these trials. It shows that the controller works. It does not show that patients recover sooner or survive more often, which needs larger samples.",
    ],
    evidence: [
      {
        finding:
          "In a randomized trial of nasal high flow in an emergency department (49 patients analyzed), median time in the target range was 96.4% with automated and 89.9% with manual titration (difference 8.0%; 95% CI, 1.7% to 16.9%).",
        citation: "Kirton L, et al. Emerg Med J. 2026;43(4):215-222",
        doi: "10.1136/emermed-2024-214023",
      },
      {
        finding:
          "In a randomized crossover trial of 30 ventilated children, median time in the optimal saturation zone was 96.1% with closed-loop control and 78.4% with manual titration.",
        citation: "Soydan E, et al. Front Med (Lausanne). 2022;9:969218",
        doi: "10.3389/fmed.2022.969218",
      },
    ],
    related: [
      "inhaled-vs-intravenous-sedation-icu",
      "transpulmonary-thermodilution-septic-shock-ards",
      "early-vasopressors-fluid-restriction-septic-shock",
    ],
    about: [
      "Oxygen therapy",
      "Closed-loop systems",
      "Trial sequential analysis",
      "Critical care",
    ],
  },
  {
    slug: "functional-flow-monitoring-delirium-cardiac-surgery",
    studyIds: ["functional-flow"],
    topic: "Cardiac anesthesia",
    title:
      "Functional-flow monitoring, delirium, and cognition after cardiac surgery",
    seoTitle:
      "Functional-Flow Monitoring and Delirium After Cardiac Surgery (SCCM 2027)",
    description:
      "Functional-flow monitoring for delirium and cognitive outcomes after adult cardiac surgery, accepted for SCCM 2027. First author: Felipe C. Figueiredo, MD.",
    question:
      "In adults who have cardiac surgery, does functional-flow monitoring change delirium and cognitive outcomes?",
    context: [
      "Delirium is a frequent complication of cardiac surgery, and reduced cerebral perfusion is one proposed cause. Intraoperative monitoring gives the anesthesiologist and the perfusionist a signal they can act on, for example by a change in arterial pressure or pump flow.",
      "The evidence has to be read outcome by outcome. A trial can reduce the time spent below a threshold and still leave stroke, cognition, or delirium unchanged.",
    ],
    evidence: [source.hogue, source.nirs],
    related: [
      "cerebral-autoregulation-monitoring-cardiac-surgery",
      "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
      "septal-myectomy-mitral-repair-vs-replacement",
    ],
    about: [
      "Postoperative delirium",
      "Cardiac surgery",
      "Cerebral perfusion",
      "Cardiac anesthesia",
    ],
  },
  {
    slug: "cerebral-autoregulation-monitoring-cardiac-surgery",
    studyIds: ["autoregulation-cardiac-surgery"],
    topic: "Cardiac anesthesia",
    title: "Cerebral autoregulation and flow monitoring in cardiac surgery",
    seoTitle:
      "Cerebral Autoregulation Monitoring and Cognition After Cardiac Surgery",
    description:
      "PROSPERO-registered review of cerebral autoregulation and flow monitoring for neurocognitive outcomes after cardiac surgery. Under review. Figueiredo FC, et al.",
    question:
      "Does monitoring of cerebral autoregulation and flow improve neurocognitive outcomes after cardiac surgery?",
    context: [
      "Cerebral autoregulation keeps brain blood flow stable across a range of arterial pressures. During cardiopulmonary bypass, a pressure that is adequate for one patient can fall below the lower limit of another. Autoregulation monitoring estimates that limit and turns a fixed pressure target into an individual one.",
      "The clinical question is whether that individual target protects the brain: less delirium, less cognitive decline, fewer strokes.",
    ],
    evidence: [source.brown, source.hogue, source.vu],
    related: [
      "functional-flow-monitoring-delirium-cardiac-surgery",
      "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
      "hypotension-warnings-traumatic-brain-injury",
    ],
    about: [
      "Cerebral autoregulation",
      "Cardiopulmonary bypass",
      "Neurocognitive disorders",
      "Cardiac anesthesia",
    ],
  },
  {
    slug: "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
    studyIds: ["htk-cardioplegia"],
    topic: "Cardiac anesthesia",
    title: "HTK (Custodiol) vs blood cardioplegia in valve surgery",
    seoTitle:
      "HTK (Custodiol) vs Blood Cardioplegia in Valve Surgery: Meta-Analysis",
    description:
      "Systematic review and meta-analysis of HTK (Custodiol) vs blood cardioplegia in adult valve surgery. Abstract in Circulation, poster at AHA 2026. Figueiredo FC, et al.",
    question:
      "In adults who have valve surgery, how does HTK (Custodiol) compare with blood cardioplegia for myocardial protection?",
    context: [
      "Cardioplegia arrests the heart and protects the myocardium while the aorta is clamped. Histidine-tryptophan-ketoglutarate (HTK, sold as Custodiol) is given as a single dose. Blood cardioplegia is repeated at intervals. A single dose avoids interruptions during a long valve procedure, which is why surgeons and anesthesiologists compare the two.",
      "The abstract of this review is published in a supplement of Circulation and was listed as a poster at the American Heart Association Scientific Sessions 2026. The full manuscript is in preparation.",
    ],
    evidence: [
      {
        finding:
          "A randomized noninferiority trial of 110 elective patients in Michigan found similar biomarker release, ventricular function, and ICU stay with single-dose Custodiol and repeated cold blood cardioplegia.",
        citation:
          "Vivacqua A, et al. J Thorac Cardiovasc Surg. 2020;159(5):1857-1863",
        doi: "10.1016/j.jtcvs.2019.03.125",
      },
      {
        finding:
          "In 80 patients who had elective mitral surgery, troponin T and CK-MB did not differ between groups. Spontaneous ventricular fibrillation after clamp release was more frequent with HTK.",
        citation:
          "Braathen B, et al. J Thorac Cardiovasc Surg. 2011;141(4):995-1001",
        doi: "10.1016/j.jtcvs.2010.07.011",
      },
    ],
    related: [
      "septal-myectomy-mitral-repair-vs-replacement",
      "cerebral-autoregulation-monitoring-cardiac-surgery",
      "functional-flow-monitoring-delirium-cardiac-surgery",
    ],
    about: [
      "Cardioplegia",
      "Custodiol",
      "Heart valve surgery",
      "Myocardial protection",
    ],
  },
  {
    slug: "septal-myectomy-mitral-repair-vs-replacement",
    studyIds: ["myectomy-mitral"],
    topic: "Cardiac surgery",
    title: "Septal myectomy with mitral valve repair vs replacement",
    seoTitle:
      "Septal Myectomy With Mitral Repair vs Replacement in HCM: Meta-Analysis",
    description:
      "Systematic review and meta-analysis of septal myectomy with mitral valve repair vs replacement in hypertrophic cardiomyopathy. Manuscript under review.",
    question:
      "In hypertrophic cardiomyopathy treated with septal myectomy, how do mitral repair and mitral replacement compare?",
    context: [
      "In obstructive hypertrophic cardiomyopathy, the mitral valve can move toward the septum in systole, which worsens the obstruction and causes regurgitation. Myectomy alone often corrects this. Some patients also have intrinsic mitral disease, and the surgeon then has to repair or replace the valve.",
      "Most data on this choice are observational. Patients who receive a prosthesis can differ from those who receive a repair before the operation starts, so confounding by indication limits every comparison.",
    ],
    evidence: [
      {
        finding:
          "At Mayo Clinic (2,004 myectomy operations), 10-year survival among 174 patients who also needed mitral surgery was 80.0% with repair and 55.2% with replacement.",
        citation: "Hong JH, et al. J Am Coll Cardiol. 2016;68(14):1497-1504",
        doi: "10.1016/j.jacc.2016.07.735",
      },
      {
        finding:
          "In a US national analysis from 2005 to 2020, procedural mortality in matched cohorts was 8.02% with replacement and 3.18% with repair.",
        citation: "Faisaluddin M, et al. Am J Cardiol. 2023;205:276-282",
        doi: "10.1016/j.amjcard.2023.07.150",
      },
    ],
    related: [
      "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
      "cerebral-autoregulation-monitoring-cardiac-surgery",
      "myocardial-bridge-athletes",
    ],
    about: [
      "Hypertrophic cardiomyopathy",
      "Septal myectomy",
      "Mitral valve surgery",
    ],
  },
  {
    slug: "prophylactic-intubation-upper-gi-bleeding",
    studyIds: ["ugib-intubation"],
    topic: "Airway management",
    title: "Prophylactic intubation before endoscopy in upper GI bleeding",
    seoTitle: "Prophylactic Intubation Before Endoscopy in Upper GI Bleeding",
    description:
      "Systematic review and meta-analysis of prophylactic pre-endoscopic intubation in acute upper GI bleeding. Manuscript under review. Figueiredo FC, et al.",
    question:
      "In acute upper gastrointestinal bleeding, what is the evidence for prophylactic intubation before endoscopy?",
    context: [
      "A patient who vomits blood can aspirate during endoscopy. Intubation before the procedure protects the airway, but it adds the risks of induction, positive-pressure ventilation, and a stay on the ventilator.",
      "The comparison is difficult to interpret because clinicians intubate the patients who worry them most. In observational data, a higher rate of pneumonia after intubation can reflect the procedure, the severity of the bleeding, or both.",
    ],
    evidence: [
      {
        finding:
          "A 2017 meta-analysis found no randomized trials. In 10 observational studies (6,068 patients), prophylactic intubation was associated with more pneumonia (odds ratio 4.17; 95% CI, 1.82 to 9.57), with low-quality evidence.",
        citation: "Alshamsi F, et al. Saudi J Med Med Sci. 2017;5(3):201-209",
        doi: "10.4103/sjmms.sjmms_95_17",
      },
      {
        finding:
          "A 2024 meta-analysis (7,332 patients) again found more pneumonia (odds ratio 5.83; 95% CI, 3.15 to 10.79) and no significant difference in mortality (odds ratio 1.68; 95% CI, 0.78 to 3.64).",
        citation: "Pasha SB, et al. Cureus. 2024;16(7):e64567",
        doi: "10.7759/cureus.64567",
      },
    ],
    related: [
      "early-vasopressors-fluid-restriction-septic-shock",
      "automated-vs-manual-oxygen-titration",
      "inhaled-vs-intravenous-sedation-icu",
    ],
    about: [
      "Tracheal intubation",
      "Upper gastrointestinal bleeding",
      "Airway management",
    ],
  },
  {
    slug: "lmwh-vs-doac-thromboprophylaxis-bariatric-surgery",
    studyIds: ["bariatric-thromboprophylaxis"],
    topic: "Perioperative medicine",
    title: "LMWH vs DOACs for thromboprophylaxis after bariatric surgery",
    seoTitle:
      "LMWH vs DOACs After Bariatric Surgery: Meta-Analysis (SCCM 2027)",
    description:
      "A meta-analysis of LMWH vs direct oral anticoagulants for thromboprophylaxis after bariatric surgery, accepted for the SCCM Critical Care Congress 2027.",
    question:
      "After bariatric surgery, how do direct oral anticoagulants compare with low-molecular-weight heparin for prevention of venous thromboembolism?",
    context: [
      "Many thromboembolic events after bariatric surgery occur after discharge, so prophylaxis often continues at home. Low-molecular-weight heparin needs injections. A direct oral anticoagulant is a tablet, but bypass anatomy can change drug absorption.",
      "Events are rare in current practice. A trial with several hundred patients can therefore record almost none, and a small number of bleeding events can dominate the comparison.",
    ],
    evidence: [
      {
        finding:
          "In a Swiss randomized trial of rivaroxaban 10 mg daily for 7 or 28 days (272 patients), one thromboembolic event occurred, and 1.9% of patients had major or clinically relevant nonmajor bleeding.",
        citation: "Kröll D, et al. JAMA Netw Open. 2023;6(5):e2315241",
        doi: "10.1001/jamanetworkopen.2023.15241",
      },
      {
        finding:
          "A three-arm trial of enoxaparin and rivaroxaban after one-anastomosis gastric bypass (288 patients) also recorded one event, which the authors considered too few to compare efficacy.",
        citation: "Nageeb ME, et al. Obes Surg. 2026;36(9):4853-4861",
        doi: "10.1007/s11695-026-08882-0",
      },
    ],
    related: [
      "opioid-stewardship-orthopedic-surgery",
      "prophylactic-intubation-upper-gi-bleeding",
    ],
    about: [
      "Venous thromboembolism",
      "Bariatric surgery",
      "Direct oral anticoagulants",
      "Perioperative medicine",
    ],
  },
  {
    slug: "opioid-stewardship-orthopedic-surgery",
    studyIds: ["opioid-stewardship"],
    topic: "Pain and clinical data",
    title: "Opioid stewardship after orthopedic surgery with machine learning",
    seoTitle:
      "Machine Learning for Opioid Stewardship After Orthopedic Surgery",
    description:
      "Ongoing MIMIC-IV study: can inpatient analgesia data identify opioid stewardship opportunities at discharge after orthopedic surgery? OSF-registered protocol.",
    question:
      "Can inpatient analgesia data help identify opportunities for opioid stewardship at discharge after orthopedic surgery?",
    context: [
      "A discharge opioid prescription does not always match what the patient used in the last hospital day. Inpatient records hold that information: doses, timing, and pain scores before discharge.",
      "This retrospective study uses MIMIC-IV and MIMIC-IV-Note. Cohort definition and extraction are in progress (status of September 26, 2026). Model validation is planned, and no result or clinical benefit is reported yet.",
    ],
    evidence: [
      {
        finding:
          "In a US claims cohort of 36,177 opioid-naive adults, 5.9% to 6.5% developed new persistent opioid use after surgery, compared with 0.4% of nonoperative controls.",
        citation: "Brummett CM, et al. JAMA Surg. 2017;152(6):e170504",
        doi: "10.1001/jamasurg.2017.0504",
      },
      source.mimic,
    ],
    related: [
      "hypotension-warnings-traumatic-brain-injury",
      "lmwh-vs-doac-thromboprophylaxis-bariatric-surgery",
    ],
    post: "clinical-prediction-begins-with-the-clock",
    about: [
      "Opioid stewardship",
      "Orthopedic surgery",
      "Machine learning",
      "MIMIC-IV",
    ],
  },
  {
    slug: "hypotension-warnings-traumatic-brain-injury",
    studyIds: ["tbi-hypotension"],
    topic: "Neurocritical care and clinical data",
    title: "Hypotension warnings after traumatic brain injury",
    seoTitle:
      "Machine-Learning Hypotension Warnings After Traumatic Brain Injury",
    description:
      "Ongoing MIMIC-IV study of the clinical usefulness and transportability of hypotension warnings from routine data after traumatic brain injury.",
    question:
      "Are hypotension warnings built from routine ICU data useful, and transportable, after traumatic brain injury?",
    context: [
      "Hypotension is a secondary insult that an injured brain tolerates poorly, so an early warning is attractive. Most models are trained on data that look complete in retrospect. At the bedside, a value can reach the record minutes after the nurse measures it.",
      "This MIMIC-IV study examines documentation delay, observation frequency, and transportability. Monte Carlo simulations are in progress (status of September 26, 2026).",
    ],
    evidence: [
      {
        finding:
          "A 2026 review of machine learning on continuous monitoring in traumatic brain injury found that few studies address arterial hypotension, and that most rely on retrospective data and internal validation.",
        citation: "Gustafsson MRV, et al. J Neurotrauma. 2026",
        doi: "10.1177/08977151261486820",
      },
      source.mimic,
    ],
    related: [
      "opioid-stewardship-orthopedic-surgery",
      "cerebral-autoregulation-monitoring-cardiac-surgery",
    ],
    post: "clinical-prediction-begins-with-the-clock",
    about: [
      "Traumatic brain injury",
      "Hypotension",
      "Clinical prediction models",
      "MIMIC-IV",
    ],
  },
  {
    slug: "mapk-inhibitors-braf-v600e-pediatric-glioma",
    studyIds: ["glioma-mapk"],
    topic: "Neurosurgery and neuro-oncology",
    title: "MAPK-pathway inhibitors in pediatric BRAF V600E low-grade glioma",
    seoTitle:
      "MAPK Inhibitor Rebound in Pediatric BRAF V600E Glioma (CNS 2026)",
    description:
      "Systematic review and meta-analysis of durability, discontinuation, rebound, and rechallenge after MAPK inhibition in pediatric BRAF V600E glioma. CNS 2026.",
    question:
      "After MAPK-pathway inhibition in pediatric BRAF V600E-mutant low-grade glioma, how durable is the response, and what happens when treatment stops?",
    context: [
      "BRAF and MEK inhibitors control many of these tumors, but the duration of treatment is unsettled. Some tumors regrow within months of discontinuation, a pattern called rebound, and some respond again when the drug is restarted.",
      "The review separates four questions that are often mixed: durability on treatment, discontinuation, rebound progression, and response to rechallenge.",
    ],
    evidence: [
      {
        finding:
          "In a randomized phase 2 trial of 110 patients, overall response was 47% with dabrafenib plus trametinib and 11% with chemotherapy. Median progression-free survival was 20.1 and 7.4 months.",
        citation: "Bouffet E, et al. N Engl J Med. 2023;389(12):1108-1120",
        doi: "10.1056/NEJMoa2303815",
      },
      {
        finding:
          "An international Delphi group published consensus definitions that separate resistance, rebound, and recurrence after targeted therapy.",
        citation: "O’Hare P, et al. Neuro Oncol. 2024;26(8):1357-1366",
        doi: "10.1093/neuonc/noae074",
      },
    ],
    related: [
      "hypotension-warnings-traumatic-brain-injury",
      "cerebral-autoregulation-monitoring-cardiac-surgery",
    ],
    about: ["Pediatric low-grade glioma", "BRAF V600E", "MAPK inhibitors"],
  },
  {
    slug: "snakebite-emergencies-review",
    studyIds: ["snakebite"],
    topic: "Emergency medicine",
    title: "Snakebite emergencies: a review",
    seoTitle:
      "Snakebite Emergencies: A Review (Trauma and Emergency Congress, 2024)",
    description:
      "Review presentation on snakebite emergencies by Felipe C. Figueiredo and colleagues, III National Congress of Trauma and Emergency Medicine, 2024.",
    question:
      "What does an emergency team need to recognize and treat after a venomous snakebite?",
    context: [
      "Snakebite envenoming can cause local tissue damage, coagulopathy, paralysis, or kidney injury, depending on the species. Antivenom is the only specific treatment. The rest is emergency and critical care: airway, circulation, bleeding, and pain.",
    ],
    evidence: [
      {
        finding:
          "Snakebite envenoming kills more than 100,000 people and maims more than 400,000 every year, mainly in the rural tropics.",
        citation: "Gutiérrez JM, et al. Nat Rev Dis Primers. 2017;3:17063",
        doi: "10.1038/nrdp.2017.63",
      },
    ],
    related: [
      "prophylactic-intubation-upper-gi-bleeding",
      "early-vasopressors-fluid-restriction-septic-shock",
    ],
    about: ["Snakebite envenoming", "Antivenom", "Emergency medicine"],
  },
  {
    slug: "myocardial-bridge-athletes",
    studyIds: ["myocardial-bridge"],
    topic: "Sports cardiology",
    title: "Myocardial bridge in athletes: a case study",
    seoTitle:
      "Myocardial Bridge in Athletes: Case Study (Sports Medicine, 2023)",
    description:
      "Case presentation on myocardial bridge in athletes by Felipe C. Figueiredo and colleagues, 35th Brazilian and 29th Pan-American Congress of Sports Medicine, 2023.",
    question:
      "When does a myocardial bridge matter in an athlete with symptoms on exertion?",
    context: [
      "A myocardial bridge is a segment of a coronary artery, usually the left anterior descending, that runs inside the heart muscle. Most are incidental. During exercise, tachycardia shortens diastole and systolic compression increases, so a bridge that is silent at rest can become relevant.",
    ],
    evidence: [
      {
        finding:
          "A JACC state-of-the-art review describes myocardial bridging as traditionally benign, with growing attention to subsets of patients who have ischemic symptoms.",
        citation:
          "Sternheim D, et al. J Am Coll Cardiol. 2021;78(22):2196-2212",
        doi: "10.1016/j.jacc.2021.09.859",
      },
    ],
    related: [
      "septal-myectomy-mitral-repair-vs-replacement",
      "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
    ],
    about: ["Myocardial bridging", "Sports cardiology", "Coronary anomalies"],
  },
];

export type StudyRecord =
  | ({ type: "manuscript" } & ResearchOutput)
  | ({ type: "conference" } & Presentation)
  | ({ type: "study" } & PrimaryStudy);

const visible = <T extends { status: string }>(item: T) =>
  item.status === "published";

export function studyRecords(page: StudyPage): StudyRecord[] {
  const has = (id: string) => page.studyIds.includes(id);
  return [
    ...[...acceptedAbstracts, ...presentations]
      .filter((o) => visible(o) && has(o.studyId))
      .map((o) => ({ type: "conference" as const, ...o })),
    ...researchOutputs
      .filter((o) => visible(o) && has(o.studyId))
      .map((o) => ({ type: "manuscript" as const, ...o })),
    ...primaryStudies
      .filter((o) => visible(o) && has(o.id))
      .map((o) => ({ type: "study" as const, ...o })),
  ];
}

export const getStudyPage = (slug: string) =>
  studyPages.find((page) => page.slug === slug);

export const studyPath = (studyId: string) => {
  const page = studyPages.find((p) => p.studyIds.includes(studyId));
  return page ? `/research/${page.slug}` : undefined;
};
