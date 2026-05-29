export interface LabTest {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  shortDesc: string;
  price: string;
  turnaround: string;
  preparation: string;
  sampleType: string;
  image: string;
  description: string;
  whyItsDone: string;
  symptoms: string[];
  procedure: string[];
  whatToExpect: string[];
  faq: Array<{ question: string; answer: string }>;
}

export const featuredTests: LabTest[] = [
  {
    slug: "full-blood-count",
    name: "Full Blood Count (FBC)",
    category: "Blood Tests",
    categorySlug: "blood-tests",
    shortDesc: "Complete blood count to assess overall health and detect anaemia or infection.",
    price: "₦5,000",
    turnaround: "Same day",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?w=400&h=300&fit=crop&q=80",
    description:
      "A Full Blood Count (FBC) is one of the most commonly requested tests in medicine. It analyses all the major components of your blood — red cells, white cells, and platelets — providing a comprehensive snapshot of your health. The test measures haemoglobin level, red cell count, white cell count and differential, and platelet count.",
    whyItsDone:
      "Doctors request an FBC to screen for anaemia, infections, inflammatory conditions, and blood disorders. It is often included in routine health checks and pre-employment medicals.",
    symptoms: [
      "Unexplained fatigue or weakness",
      "Recurrent infections or prolonged illness",
      "Unusual bruising or bleeding",
      "Pale skin or pallor",
      "Shortness of breath on mild exertion",
    ],
    procedure: [
      "A phlebotomist cleans the inside of your elbow with an antiseptic wipe",
      "A needle is inserted into a visible vein to draw blood",
      "Approximately 5 ml of blood is collected into a labelled EDTA tube",
      "The sample is processed on our automated haematology analyser",
    ],
    whatToExpect: [
      "The blood draw takes under two minutes",
      "You may feel a brief, mild sting when the needle is inserted",
      "Results are typically available same day or within 24 hours",
      "Our scientists will flag any significantly abnormal values for urgent review",
    ],
    faq: [
      {
        question: "Do I need to fast before an FBC test?",
        answer: "No. An FBC does not require fasting. However, if your doctor has requested additional tests alongside the FBC — such as a lipid profile or glucose — those may require fasting.",
      },
      {
        question: "What conditions can an FBC detect?",
        answer: "An FBC can indicate anaemia, sickle cell disease, leukaemia, infections, autoimmune conditions, and many other disorders. Abnormal results always require interpretation by a doctor.",
      },
      {
        question: "Is the blood draw painful?",
        answer: "Most patients feel only a brief, mild sting. Our trained phlebotomists work quickly and carefully to minimise discomfort.",
      },
    ],
  },
  {
    slug: "malaria-test",
    name: "Malaria Test",
    category: "Infection Screening",
    categorySlug: "infection-screening",
    shortDesc: "Detects malaria parasites in the blood by RDT and microscopy.",
    price: "₦4,000",
    turnaround: "30 minutes (RDT) / 2–4 hours (microscopy)",
    preparation: "No special preparation required",
    sampleType: "Finger-prick or venous blood sample",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop&q=80",
    description:
      "Malaria remains one of the most prevalent and deadly diseases in Nigeria. Our test uses both Rapid Diagnostic Testing (RDT) for a fast result and thick/thin blood film microscopy for species identification and parasite density counting — the gold standard recommended by the WHO.",
    whyItsDone:
      "Early, accurate diagnosis of malaria is essential for effective treatment and for avoiding unnecessary use of antimalarial drugs when fever is caused by something else. Prompt treatment reduces the risk of severe malaria and death.",
    symptoms: [
      "High fever with rigors (shaking chills)",
      "Severe headache",
      "Nausea, vomiting, or diarrhoea",
      "Muscle aches and joint pain",
      "Sweating followed by a period of feeling cold",
    ],
    procedure: [
      "A small blood sample is obtained via a finger-prick or venous draw",
      "The RDT strip is dipped in the blood and read within 15–20 minutes",
      "A thick and thin blood film is prepared and stained with Giemsa stain",
      "A trained microscopist examines the film to identify parasites and species",
    ],
    whatToExpect: [
      "RDT results are available within 30 minutes",
      "Microscopy results follow within 2–4 hours",
      "A positive result specifies the malaria species (e.g., P. falciparum)",
      "Both tests are included in the price; you receive a combined report",
    ],
    faq: [
      {
        question: "What is the difference between RDT and microscopy?",
        answer: "The RDT gives a rapid positive/negative result but cannot always distinguish between malaria species or give a parasite count. Microscopy is more detailed but takes longer. We perform both for the most complete answer.",
      },
      {
        question: "Can I test even if I have no fever right now?",
        answer: "Yes. Malaria parasites can be present in the blood even between fever episodes. If you have had recent fever or have been in a malaria-risk area, testing is still advisable.",
      },
      {
        question: "How quickly do I need treatment after a positive result?",
        answer: "Malaria treatment should begin as soon as possible after a positive diagnosis. Falciparum malaria in particular can deteriorate rapidly. Please see a doctor immediately with your result.",
      },
    ],
  },
  {
    slug: "liver-function-test",
    name: "Liver Function Test (LFT)",
    category: "Liver Function & Hepatitis",
    categorySlug: "liver-hepatitis",
    shortDesc: "Assesses liver health and detects liver disease or damage.",
    price: "₦8,500",
    turnaround: "Same day",
    preparation: "Fast for 8–10 hours before the test (water is allowed)",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop&q=80",
    description:
      "A Liver Function Test (LFT) is a panel of blood tests that evaluates how well your liver is working. It measures liver enzymes (ALT, AST, ALP, GGT), bilirubin (total and direct), and proteins (albumin and total protein) to detect inflammation, damage, or disease.",
    whyItsDone:
      "The LFT is requested to screen for liver disease (hepatitis, cirrhosis, fatty liver), to monitor patients on medications that can affect the liver, and as part of a general health check for anyone with risk factors including alcohol use, obesity, or family history of liver disease.",
    symptoms: [
      "Yellowing of the skin or eyes (jaundice)",
      "Pain or tenderness in the upper right abdomen",
      "Persistent fatigue",
      "Dark, tea-coloured urine",
      "Pale or clay-coloured stools",
    ],
    procedure: [
      "You arrive fasted for 8–10 hours — water, plain tea, or black coffee without sugar is fine",
      "A blood sample is drawn from your arm vein",
      "The sample is run on our biochemistry analyser for all LFT parameters",
      "Results are reviewed by our laboratory scientist and a report is issued",
    ],
    whatToExpect: [
      "The blood draw takes two minutes",
      "Results are available same day for morning samples",
      "Your report includes reference ranges to help interpret each value",
      "Significantly elevated enzymes will be flagged for urgent clinical attention",
    ],
    faq: [
      {
        question: "Why do I need to fast for an LFT?",
        answer: "Fasting stabilises certain enzyme levels (particularly ALP) and ensures consistent results that can be compared against standard reference ranges.",
      },
      {
        question: "What do elevated liver enzymes mean?",
        answer: "Raised ALT and AST usually indicate liver inflammation or damage. GGT elevation is often linked to alcohol or bile duct issues. Elevated ALP can suggest bone or liver disease. Your doctor will advise on next steps.",
      },
      {
        question: "Can I take my medication before the test?",
        answer: "Take your medications as normal with a small sip of water unless your doctor has specifically told you to stop them. Let our staff know what medications you are on.",
      },
    ],
  },
  {
    slug: "typhoid-test",
    name: "Typhoid Test (Widal)",
    category: "Infection Screening",
    categorySlug: "infection-screening",
    shortDesc: "Detects typhoid fever caused by Salmonella typhi bacteria.",
    price: "₦4,500",
    turnaround: "4–6 hours",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=300&fit=crop&q=80",
    description:
      "Typhoid fever is a serious bacterial infection common in Nigeria, spread through contaminated food and water. Our Widal agglutination test detects antibodies to Salmonella typhi and paratyphi. Blood culture remains the gold standard and is available on request.",
    whyItsDone:
      "To confirm typhoid infection in patients presenting with prolonged fever, especially where the history suggests contaminated water or food exposure. Early diagnosis allows prompt antibiotic treatment before complications occur.",
    symptoms: [
      "Sustained high fever (39–40°C) lasting more than 3 days",
      "Generalised abdominal pain",
      "Severe headache",
      "Loss of appetite and weight loss",
      "Constipation or diarrhoea",
    ],
    procedure: [
      "A venous blood sample is collected",
      "The Widal test is performed using tube or slide agglutination",
      "Antibody titres are measured against Salmonella O and H antigens",
      "Results are reported as titres (e.g., H-antigen 1:160 is considered significant)",
    ],
    whatToExpect: [
      "Widal results are available within 4–6 hours",
      "Results are reported as antibody titres with interpretive comments",
      "A titre of 1:160 or above is generally considered significant in our local context",
      "Blood culture can be added for definitive confirmation",
    ],
    faq: [
      {
        question: "Is the Widal test 100% accurate?",
        answer: "No. The Widal test is a screening tool and can give false positives or negatives. Blood culture is the gold standard. We recommend pairing both when typhoid is strongly suspected.",
      },
      {
        question: "Can typhoid recur after treatment?",
        answer: "Yes, relapse occurs in approximately 5–10% of cases, usually 2–3 weeks after completing antibiotics. Completing the full antibiotic course is essential.",
      },
      {
        question: "Can I have typhoid without a high fever?",
        answer: "In early or mild cases, fever may be low-grade. Some people, known as carriers, have no symptoms at all but can still spread the bacteria.",
      },
    ],
  },
  {
    slug: "pregnancy-test",
    name: "Pregnancy Test (Beta-HCG)",
    category: "Fertility Tests",
    categorySlug: "fertility-tests",
    shortDesc: "Quantitative HCG blood test for early and accurate pregnancy detection.",
    price: "₦3,500",
    turnaround: "2–4 hours",
    preparation: "No special preparation required",
    sampleType: "Venous blood or urine sample",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=300&fit=crop&q=80",
    description:
      "Our quantitative beta-HCG blood test measures the exact level of human chorionic gonadotrophin (HCG) in your blood. This is more sensitive than home urine tests and can detect pregnancy as early as 6–8 days after conception. Serial HCG measurements also help monitor early pregnancy health.",
    whyItsDone:
      "To confirm pregnancy, estimate gestational age, monitor early pregnancy progression, and detect potential complications such as ectopic pregnancy or threatened miscarriage.",
    symptoms: [
      "Missed or late menstrual period",
      "Nausea or morning sickness",
      "Breast tenderness or enlargement",
      "Increased frequency of urination",
      "Fatigue and mild abdominal bloating",
    ],
    procedure: [
      "A venous blood sample is drawn from your arm",
      "The sample is tested for beta-HCG using immunoassay",
      "Quantitative results show the exact HCG concentration in mIU/mL",
      "A urine qualitative test can also be performed as a quick confirmation",
    ],
    whatToExpect: [
      "Quick and painless blood draw taking under two minutes",
      "Results available within 2–4 hours",
      "Quantitative results include the exact HCG level and reference range",
      "Serial tests 48 hours apart may be recommended to monitor early pregnancy",
    ],
    faq: [
      {
        question: "How early can a blood HCG test detect pregnancy?",
        answer: "A quantitative blood beta-HCG test can detect pregnancy as early as 6–8 days after conception, which is approximately 4–5 days before a missed period.",
      },
      {
        question: "What is the difference between quantitative and qualitative HCG?",
        answer: "Qualitative just confirms presence of HCG (positive or negative). Quantitative measures the exact level, which is useful for monitoring early pregnancy health and detecting ectopic pregnancy.",
      },
      {
        question: "What if my HCG level is not doubling?",
        answer: "In a healthy early pregnancy, HCG typically doubles every 48–72 hours. Slow-rising levels may indicate a threatened miscarriage or ectopic pregnancy. Your doctor will advise on further evaluation.",
      },
    ],
  },
  {
    slug: "hiv-test",
    name: "HIV Test",
    category: "HIV & STI Screening",
    categorySlug: "hiv-sti-screening",
    shortDesc: "Confidential HIV 1 & 2 antibody/antigen testing.",
    price: "₦3,500",
    turnaround: "30 minutes (rapid) / same day (ELISA)",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample or finger-prick",
    image: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&h=300&fit=crop&q=80",
    description:
      "Our HIV testing service is completely confidential and conducted in a private, non-judgmental environment. We offer the 4th generation HIV combo test which detects both HIV antigen (p24) and antibodies, allowing earlier detection than older antibody-only tests. Pre- and post-test counselling is available.",
    whyItsDone:
      "Knowing your HIV status is critical for your health and that of your partners. Early diagnosis means earlier access to antiretroviral therapy, which keeps viral load undetectable and prevents transmission. Testing is recommended at least annually for sexually active adults.",
    symptoms: [
      "Persistent fever and night sweats",
      "Unexplained weight loss",
      "Swollen lymph nodes",
      "Recurrent oral thrush or skin rashes",
      "No symptoms (many people have no symptoms for years — testing is the only way to know)",
    ],
    procedure: [
      "A brief, confidential pre-test discussion with our counsellor",
      "A finger-prick or venous blood sample is collected",
      "The rapid HIV 1 & 2 combo test is performed",
      "A confirmatory ELISA test is run in parallel for all reactive rapid results",
    ],
    whatToExpect: [
      "Results are kept strictly confidential",
      "Rapid test results in 30 minutes",
      "Reactive results are confirmed by ELISA before reporting",
      "Post-test counselling is provided regardless of the result",
    ],
    faq: [
      {
        question: "Is my HIV result kept private?",
        answer: "Yes. HIV results are among the most strictly confidential tests we perform. Results are only discussed with you and are never shared without your explicit consent.",
      },
      {
        question: "What is the window period?",
        answer: "The 4th generation combo test can detect HIV as early as 18 days after exposure. However, to be certain, we recommend testing at 6 weeks and repeating at 3 months if the initial test is negative after a recent high-risk exposure.",
      },
      {
        question: "What happens if my test is positive?",
        answer: "A reactive rapid result is always confirmed by ELISA before a positive result is issued. If confirmed positive, we will link you to an ART clinic where you can begin treatment immediately.",
      },
    ],
  },
  {
    slug: "hepatitis-b",
    name: "Hepatitis B Surface Antigen (HBsAg)",
    category: "Liver Function & Hepatitis",
    categorySlug: "liver-hepatitis",
    shortDesc: "Screens for active hepatitis B virus infection.",
    price: "₦4,500",
    turnaround: "Same day",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop&q=80",
    description:
      "Nigeria has one of the highest hepatitis B prevalence rates in the world — estimated at 8–11% of the adult population. Most people are unaware they are infected. The Hepatitis B Surface Antigen (HBsAg) test is the primary screening test for active hepatitis B infection.",
    whyItsDone:
      "Hepatitis B is transmitted through blood and sexual contact and can lead to chronic liver disease, cirrhosis, and liver cancer. Testing is recommended for everyone, particularly before vaccination, during pregnancy, and for anyone with a partner who has hepatitis B.",
    symptoms: [
      "Most people with chronic hepatitis B have no symptoms",
      "Acute infection: jaundice, dark urine, fatigue, nausea",
      "Right upper abdominal discomfort",
      "Loss of appetite",
      "Joint pain (in acute infection)",
    ],
    procedure: [
      "A venous blood sample is collected",
      "The sample is tested for hepatitis B surface antigen using immunoassay",
      "Reactive samples are confirmed using a second method",
      "Additional markers (HBeAg, HBV DNA) can be added on positive results",
    ],
    whatToExpect: [
      "Simple blood draw with same-day results",
      "A positive (reactive) result means active hepatitis B infection or carrier status",
      "A negative result may be followed by vaccination if not previously immune",
      "Reactive results prompt referral and additional testing",
    ],
    faq: [
      {
        question: "What is the difference between hepatitis B carrier and active infection?",
        answer: "An HBsAg-positive result indicates either active infection or chronic carrier status. Additional tests (HBeAg, liver enzymes, HBV DNA viral load) are needed to distinguish between the two and guide treatment.",
      },
      {
        question: "Should I be vaccinated if I test negative?",
        answer: "Yes. If you are HBsAg-negative and have no evidence of past immunity (anti-HBs), vaccination is strongly recommended. The hepatitis B vaccine is safe and highly effective.",
      },
      {
        question: "Can hepatitis B be cured?",
        answer: "Acute hepatitis B clears on its own in most adults. Chronic hepatitis B cannot be fully cured yet, but modern antiviral treatments suppress the virus effectively and prevent liver damage.",
      },
    ],
  },
  {
    slug: "hepatitis-c",
    name: "Hepatitis C Antibody (Anti-HCV)",
    category: "Liver Function & Hepatitis",
    categorySlug: "liver-hepatitis",
    shortDesc: "Screens for hepatitis C virus infection.",
    price: "₦4,500",
    turnaround: "Same day",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=400&h=300&fit=crop&q=80",
    description:
      "Hepatitis C is a viral infection that attacks the liver and can lead to serious liver disease if left untreated. Unlike hepatitis B, it can now be cured with a short course of direct-acting antiviral drugs. The Anti-HCV antibody test is the standard first-line screening test.",
    whyItsDone:
      "Many people with hepatitis C have no symptoms for years while the virus silently damages the liver. Testing is recommended for anyone who has received a blood transfusion before 1992, shared needles, or has unexplained liver disease.",
    symptoms: [
      "Most people have no symptoms until liver disease is advanced",
      "Fatigue that does not improve with rest",
      "Jaundice (yellowing of skin or eyes)",
      "Loss of appetite",
      "Abdominal discomfort or bloating",
    ],
    procedure: [
      "A venous blood sample is collected",
      "The sample is tested for HCV antibodies using ELISA",
      "Reactive results are confirmed using a supplemental test",
      "HCV viral load (PCR) can be added to confirm active infection",
    ],
    whatToExpect: [
      "Same-day results for morning samples",
      "A positive antibody result indicates exposure to HCV",
      "Confirmatory PCR distinguishes past resolved infection from active infection",
      "A positive active infection result is referred for treatment — which is now curative",
    ],
    faq: [
      {
        question: "Does a positive anti-HCV test mean I currently have hepatitis C?",
        answer: "Not necessarily. It means you have been exposed to the virus at some point. About 25% of people clear the infection naturally. An HCV PCR (viral load) test is needed to confirm active infection.",
      },
      {
        question: "Can hepatitis C be cured?",
        answer: "Yes. Hepatitis C is now curable in over 95% of cases with a 8–12 week course of direct-acting antiviral (DAA) tablets, with minimal side effects.",
      },
    ],
  },
  {
    slug: "kidney-function-test",
    name: "Kidney Function Test (E/U/Cr)",
    category: "Kidney Function Tests",
    categorySlug: "kidney-function",
    shortDesc: "Evaluates kidney health through electrolytes, urea, and creatinine.",
    price: "₦8,000",
    turnaround: "Same day",
    preparation: "No special preparation required (stay well-hydrated)",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=300&fit=crop&q=80",
    description:
      "The Kidney Function Test — also called Electrolytes, Urea, and Creatinine (E/U/Cr) or Urea & Electrolytes (U&E) — measures how well your kidneys are filtering waste from your blood. The panel includes sodium, potassium, chloride, bicarbonate, urea, and creatinine, and we calculate your estimated GFR (eGFR).",
    whyItsDone:
      "Kidney disease affects an estimated 25 million Nigerians and is often undetected until severe. This test is essential for people with hypertension, diabetes, or a family history of kidney disease — the three leading risk factors in Nigeria.",
    symptoms: [
      "Swelling in the legs, ankles, or face",
      "Reduced urine output or foamy urine",
      "Fatigue and difficulty concentrating",
      "Persistent back pain below the ribs",
      "Hypertension that is difficult to control",
    ],
    procedure: [
      "Stay well-hydrated on the day of the test",
      "A venous blood sample is drawn from your arm",
      "The sample is analysed for electrolytes, urea, and creatinine",
      "eGFR is calculated from the creatinine result using the CKD-EPI formula",
    ],
    whatToExpect: [
      "Simple blood draw with same-day results",
      "Your report includes all electrolyte values plus eGFR",
      "An eGFR below 60 mL/min/1.73m² for more than 3 months indicates chronic kidney disease",
      "Results outside normal ranges are flagged for urgent clinical review",
    ],
    faq: [
      {
        question: "Do I need to fast before a kidney function test?",
        answer: "Fasting is not required, but you should be well-hydrated. Avoid heavy protein meals the day before as they can temporarily raise urea levels.",
      },
      {
        question: "What does eGFR tell me?",
        answer: "eGFR (estimated Glomerular Filtration Rate) gives a percentage of your normal kidney function. A value above 90 is normal; below 15 indicates kidney failure. Values between 15 and 60 indicate varying degrees of kidney disease.",
      },
      {
        question: "What if my creatinine is high?",
        answer: "Elevated creatinine suggests reduced kidney filtration. However, muscular individuals may have naturally higher creatinine. Your doctor will interpret this in the context of your eGFR, symptoms, and medical history.",
      },
    ],
  },
  {
    slug: "blood-glucose",
    name: "Fasting Blood Glucose",
    category: "Diabetes & Metabolism",
    categorySlug: "diabetes-metabolism",
    shortDesc: "Measures blood sugar level after an overnight fast to screen for diabetes.",
    price: "₦3,000",
    turnaround: "Same day",
    preparation: "Fast for at least 8 hours (water only)",
    sampleType: "Venous blood or finger-prick sample",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop&q=80",
    description:
      "The Fasting Blood Glucose (FBG) test measures the level of glucose in your blood after you have not eaten for at least 8 hours. It is the standard test for diagnosing diabetes and pre-diabetes, and is commonly included in routine health checks.",
    whyItsDone:
      "An estimated 4–5 million Nigerians have diabetes, with many more undiagnosed. Diabetes screening is recommended for all adults over 35, and earlier for those who are overweight or have a family history of diabetes.",
    symptoms: [
      "Increased thirst and frequent urination",
      "Unexplained weight loss",
      "Blurred vision",
      "Slow-healing wounds or frequent infections",
      "No symptoms (many people with diabetes are asymptomatic early on)",
    ],
    procedure: [
      "Fast for at least 8 hours — no food, juice, or milk; water is allowed",
      "A venous blood sample or finger-prick is taken in the morning",
      "Glucose is measured using an enzymatic method on our analyser",
      "Results are compared against WHO diagnostic criteria",
    ],
    whatToExpect: [
      "Results available same day",
      "Normal fasting glucose: below 6.1 mmol/L (110 mg/dL)",
      "Pre-diabetes: 6.1–6.9 mmol/L",
      "Diabetes diagnosis requires a fasting glucose ≥7.0 mmol/L on two separate occasions",
    ],
    faq: [
      {
        question: "Can I drink water before a fasting blood glucose test?",
        answer: "Yes. Plain water is allowed and will not affect the result. However, avoid all food, juice, tea, coffee, and milk for at least 8 hours before the test.",
      },
      {
        question: "What if my result is in the pre-diabetes range?",
        answer: "Pre-diabetes (6.1–6.9 mmol/L) is reversible with lifestyle changes — diet, exercise, and weight loss. We recommend an HbA1c test and a consultation with a doctor.",
      },
      {
        question: "Is one high fasting glucose result enough to diagnose diabetes?",
        answer: "In the absence of obvious symptoms, diabetes requires confirmation with a second test on a different day. Your doctor will advise on next steps.",
      },
    ],
  },
  {
    slug: "hba1c",
    name: "HbA1c (Glycated Haemoglobin)",
    category: "Diabetes & Metabolism",
    categorySlug: "diabetes-metabolism",
    shortDesc: "Measures average blood sugar over 3 months for diabetes diagnosis and monitoring.",
    price: "₦6,500",
    turnaround: "Same day",
    preparation: "No fasting required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop&q=80",
    description:
      "The HbA1c test measures the percentage of haemoglobin in your red blood cells that is coated with sugar (glycated). Because red blood cells live for about 3 months, the HbA1c reflects your average blood glucose over the past 2–3 months — giving a much more reliable picture of long-term glucose control than a single fasting test.",
    whyItsDone:
      "HbA1c is used both to diagnose diabetes and pre-diabetes, and to monitor long-term blood sugar control in people already diagnosed with diabetes. It does not require fasting, making it a convenient monitoring tool.",
    symptoms: [
      "Used for routine diabetes screening and monitoring",
      "Persistent thirst and urination",
      "Unexplained fatigue",
      "Tingling in the hands or feet (a sign of nerve damage from poorly controlled diabetes)",
      "Anyone with a family history of diabetes or who is overweight",
    ],
    procedure: [
      "No fasting is required",
      "A venous blood sample is drawn at any time of day",
      "HbA1c is measured on our HPLC or immunoassay analyser",
      "Results are reported as a percentage and as mmol/mol (IFCC)",
    ],
    whatToExpect: [
      "Same-day results for morning samples",
      "Normal: below 42 mmol/mol (below 6.0%)",
      "Pre-diabetes: 42–47 mmol/mol (6.0–6.4%)",
      "Diabetes: 48 mmol/mol (6.5%) or above",
    ],
    faq: [
      {
        question: "Why is HbA1c better than a single fasting glucose for monitoring?",
        answer: "A single glucose reading can be affected by recent meals, stress, or illness. HbA1c reflects your average blood sugar over 2–3 months, giving a more accurate picture of overall control.",
      },
      {
        question: "Can HbA1c be falsely low or high?",
        answer: "Yes. Conditions that affect red blood cell lifespan — such as sickle cell disease, recent blood transfusion, or haemolytic anaemia — can give falsely low or high HbA1c. Your doctor will interpret the result in context.",
      },
      {
        question: "How often should I test my HbA1c if I have diabetes?",
        answer: "Most guidelines recommend testing every 3–6 months for people with diabetes. If your blood sugar is well-controlled and stable, every 6 months may be sufficient.",
      },
    ],
  },
  {
    slug: "lipid-profile",
    name: "Lipid Profile",
    category: "Lipid Profile & Heart Health",
    categorySlug: "lipid-profile",
    shortDesc: "Measures cholesterol and triglycerides to assess cardiovascular risk.",
    price: "₦7,500",
    turnaround: "Same day",
    preparation: "Fast for 9–12 hours (water allowed)",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=400&h=300&fit=crop&q=80",
    description:
      "A lipid profile measures your total cholesterol, LDL ('bad') cholesterol, HDL ('good') cholesterol, triglycerides, and VLDL. Together, these values allow your doctor to calculate your cardiovascular risk and guide decisions about diet, exercise, or medication.",
    whyItsDone:
      "Cardiovascular disease is the leading cause of death globally. In Nigeria, hypertension and high cholesterol are increasingly common, particularly in urban populations. Regular lipid profiling — especially for those over 40 or with risk factors — can identify problems before a heart attack or stroke occurs.",
    symptoms: [
      "No symptoms (high cholesterol is largely silent)",
      "Family history of early heart attacks or strokes",
      "Known hypertension or diabetes",
      "Overweight or sedentary lifestyle",
      "Yellowish fatty deposits under the skin (xanthomas) — a sign of severely elevated cholesterol",
    ],
    procedure: [
      "Fast for 9–12 hours before the test — no food, juice, or milk; water is allowed",
      "A venous blood sample is drawn",
      "All lipid fractions are measured on our biochemistry analyser",
      "The Total Cholesterol:HDL ratio is calculated and included in the report",
    ],
    whatToExpect: [
      "Same-day results for morning samples",
      "Your report includes all four lipid values plus the TC:HDL risk ratio",
      "Reference ranges and risk interpretation are printed on the report",
      "Significantly elevated values will be flagged for urgent attention",
    ],
    faq: [
      {
        question: "Is it really necessary to fast before a lipid profile?",
        answer: "For a full lipid profile including triglycerides and calculated LDL, fasting for 9–12 hours is necessary for accurate results. A non-fasting test can be done but only measures total cholesterol and HDL.",
      },
      {
        question: "What LDL level is too high?",
        answer: "In general, an LDL above 3.0 mmol/L requires lifestyle modification. Above 4.0 mmol/L usually warrants medical treatment. For people with diabetes or heart disease, targets are lower. Your doctor will interpret in context.",
      },
      {
        question: "Can I lower my cholesterol through diet alone?",
        answer: "Yes, for mildly elevated cholesterol. Reducing saturated fats, increasing fibre, and exercising regularly can lower LDL by 10–20%. More significant elevations often require medication alongside lifestyle changes.",
      },
    ],
  },
  {
    slug: "thyroid-function",
    name: "Thyroid Function Test (TSH, T3, T4)",
    category: "Thyroid Function Tests",
    categorySlug: "thyroid-tests",
    shortDesc: "Diagnoses and monitors overactive or underactive thyroid conditions.",
    price: "₦9,500",
    turnaround: "Same day",
    preparation: "No fasting required. Inform us of any thyroid medications.",
    sampleType: "Venous blood sample",
    image: "/test-thyroid.png",
    description:
      "The thyroid function test measures Thyroid Stimulating Hormone (TSH), Free T3 (triiodothyronine), and Free T4 (thyroxine) — the three key markers for assessing thyroid gland activity. TSH is the most sensitive marker; Free T3 and T4 confirm the diagnosis and help guide treatment.",
    whyItsDone:
      "Thyroid disorders are among the most common endocrine conditions worldwide and are particularly under-diagnosed in Nigerian women. Hypothyroidism can cause weight gain, fatigue, and depression; hyperthyroidism causes weight loss, palpitations, and anxiety — both are treatable once diagnosed.",
    symptoms: [
      "Unexplained weight gain or weight loss",
      "Persistent fatigue or feeling unusually cold",
      "Heart palpitations or rapid heartbeat",
      "Hair thinning or hair loss",
      "Mood changes, depression, or anxiety",
    ],
    procedure: [
      "No fasting is required",
      "Inform our staff if you are taking any thyroid medications (e.g., levothyroxine)",
      "A venous blood sample is drawn at any time of day",
      "TSH, Free T3, and Free T4 are measured using immunoassay",
    ],
    whatToExpect: [
      "Results available same day",
      "The report includes reference ranges for easy interpretation",
      "A low TSH with high T3/T4 indicates hyperthyroidism",
      "A high TSH with low T3/T4 indicates hypothyroidism",
    ],
    faq: [
      {
        question: "Do I need to take my thyroid medication before the test?",
        answer: "If you are on levothyroxine (e.g., Euthyrox), it is best to take the blood test before your morning dose if possible. However, taking it after will not invalidate the test. Inform our staff of all medications.",
      },
      {
        question: "Which is the most important thyroid test?",
        answer: "TSH is the most sensitive marker for thyroid function and is usually the first test done. If TSH is abnormal, Free T3 and T4 help determine whether the problem is mild or severe.",
      },
      {
        question: "How common are thyroid problems in Nigeria?",
        answer: "Thyroid disorders — particularly hypothyroidism — are thought to affect a significant proportion of Nigerian women. Iodine deficiency was historically common in some regions and contributes to goitre and thyroid disease.",
      },
    ],
  },
  {
    slug: "hormonal-panel",
    name: "Hormonal Panel (FSH, LH, Oestradiol, Progesterone)",
    category: "Hormonal Tests",
    categorySlug: "hormonal-tests",
    shortDesc: "Comprehensive female sex hormone panel for PCOS, menopause, and fertility assessment.",
    price: "₦15,000",
    turnaround: "24 hours",
    preparation: "Day 2–4 of the menstrual cycle for FSH/LH/E2. Day 21 for progesterone.",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop&q=80",
    description:
      "The female hormonal panel measures the four key reproductive hormones: Follicle Stimulating Hormone (FSH), Luteinising Hormone (LH), Oestradiol (E2), and Progesterone. Together, they provide critical insight into ovarian function, menstrual cycle regularity, and reproductive potential.",
    whyItsDone:
      "This panel is requested for women with irregular periods, difficulty conceiving, signs of PCOS, symptoms of early menopause, or to monitor fertility treatment cycles.",
    symptoms: [
      "Irregular or absent menstrual periods",
      "Difficulty conceiving after 12 months of trying",
      "Severe PMS or premenstrual mood changes",
      "Hot flushes, night sweats, or vaginal dryness",
      "Acne, excess facial hair, or unexplained weight gain (signs of PCOS)",
    ],
    procedure: [
      "FSH, LH, and Oestradiol are best measured on Days 2–4 of your cycle (Day 1 = first day of period)",
      "Progesterone is measured on Day 21 of a 28-day cycle to confirm ovulation",
      "A venous blood sample is drawn on the appropriate day",
      "Hormones are measured using validated immunoassay methods",
    ],
    whatToExpect: [
      "Results available within 24 hours",
      "Your report includes reference ranges for each phase of the menstrual cycle",
      "Elevated FSH and LH with low oestradiol may indicate reduced ovarian reserve",
      "Elevated LH:FSH ratio is a hallmark of PCOS",
    ],
    faq: [
      {
        question: "Why does cycle timing matter for the hormonal panel?",
        answer: "Hormone levels change significantly throughout the menstrual cycle. Testing on the wrong day gives misleading results. FSH and LH are measured at baseline (Day 2–4) and progesterone confirms ovulation at the mid-luteal phase (Day 21).",
      },
      {
        question: "What does a high LH:FSH ratio suggest?",
        answer: "An LH:FSH ratio above 2:1 is associated with PCOS (Polycystic Ovary Syndrome). Other findings in PCOS include elevated testosterone, insulin resistance, and multiple small cysts on ultrasound.",
      },
      {
        question: "Can I test if I have irregular periods?",
        answer: "Yes. For irregular cycles, testing is typically done on Day 2–4 from the first day of any bleed. If you have very infrequent periods, your gynaecologist may advise testing at a random day with a note about cycle timing.",
      },
    ],
  },
  {
    slug: "semen-analysis",
    name: "Semen Analysis",
    category: "Fertility Tests",
    categorySlug: "fertility-tests",
    shortDesc: "Evaluates male fertility through sperm count, motility, and morphology.",
    price: "₦8,000",
    turnaround: "2–4 hours",
    preparation: "2–5 days of sexual abstinence before the test",
    sampleType: "Semen sample",
    image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&h=300&fit=crop&q=80",
    description:
      "Semen analysis is the cornerstone of male fertility assessment. It evaluates sperm concentration, total motility, progressive motility, morphology (shape), volume, and pH — all assessed against the WHO 2021 reference values. Male factor accounts for approximately 40–50% of infertility cases in couples.",
    whyItsDone:
      "Any couple investigating infertility should include semen analysis early, as it is non-invasive, affordable, and provides immediately actionable information about male fertility.",
    symptoms: [
      "A couple unable to conceive after 12 months of regular, unprotected intercourse",
      "History of varicocele, undescended testis, or testicular injury",
      "History of mumps after puberty",
      "Prior sexually transmitted infections",
      "Exposure to heat (welding, laptops, tight clothing) or chemicals",
    ],
    procedure: [
      "Abstain from ejaculation for 2–5 days before the test (no more, no less)",
      "Provide the sample in a clean, sterile container supplied by the lab",
      "Sample collection can be done in our private collection room",
      "The sample is analysed within 30 minutes of collection for accurate motility assessment",
    ],
    whatToExpect: [
      "Full semen analysis report in 2–4 hours",
      "Report includes: volume, concentration, motility (total and progressive), morphology, and pH",
      "Results are compared against WHO 2021 reference values",
      "Abnormal results may prompt repeat testing and specialist referral",
    ],
    faq: [
      {
        question: "What does a normal semen analysis look like?",
        answer: "WHO 2021 lower reference limits: Volume ≥1.4 mL, Concentration ≥16 million/mL, Total motility ≥42%, Progressive motility ≥30%, Normal morphology ≥4%.",
      },
      {
        question: "Can a poor semen result mean I cannot have children?",
        answer: "Not necessarily. Many men with below-normal parameters have fathered children. However, abnormal results warrant specialist review and may indicate treatable causes or the need for assisted reproduction.",
      },
      {
        question: "Does abstinence period really matter?",
        answer: "Yes. Too little abstinence reduces sperm count; too much reduces motility. The sweet spot is 2–5 days. Strictly following this guidance ensures the most reliable result.",
      },
    ],
  },
  {
    slug: "psa",
    name: "PSA (Prostate Specific Antigen)",
    category: "Tumour Markers & Cancer Screening",
    categorySlug: "cancer-markers",
    shortDesc: "Screens for prostate cancer and monitors prostate health in men.",
    price: "₦8,500",
    turnaround: "Same day",
    preparation: "Avoid ejaculation, vigorous exercise, and rectal examination for 48 hours before the test",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop&q=80",
    description:
      "PSA (Prostate Specific Antigen) is a protein produced by the prostate gland. A raised PSA can indicate prostate cancer, but also benign prostate enlargement (BPH) or prostatitis. It is one of the most important screening tests for men over 40 in Nigeria, where prostate cancer is the leading male cancer.",
    whyItsDone:
      "Prostate cancer is the most common cancer in Nigerian men and is often detected late. Annual PSA screening from age 40–45 (earlier if there is a family history) enables early detection when the cancer is most treatable.",
    symptoms: [
      "Difficulty starting or stopping urination",
      "Weak or interrupted urine stream",
      "Frequent urination, especially at night",
      "Blood in urine or semen",
      "Pain in the lower back, hips, or pelvis (may indicate advanced disease)",
    ],
    procedure: [
      "Avoid ejaculation, vigorous cycling, or rectal examination for 48 hours before the test",
      "A venous blood sample is drawn",
      "Total PSA is measured; Free PSA can be added for improved specificity",
      "Results are interpreted using age-adjusted reference ranges",
    ],
    whatToExpect: [
      "Same-day results",
      "Normal PSA varies by age: generally below 2.5 ng/mL for men under 50, below 4.0 ng/mL overall",
      "A PSA between 4–10 ng/mL is the 'grey zone' — further investigation needed",
      "PSA above 10 ng/mL warrants urgent urology referral",
    ],
    faq: [
      {
        question: "Does a raised PSA always mean cancer?",
        answer: "No. Elevated PSA can be caused by benign prostate enlargement (BPH), prostatitis, or recent ejaculation, cycling, or rectal examination. Your doctor will decide if a biopsy is needed based on the level, trend, and Free:Total PSA ratio.",
      },
      {
        question: "At what age should Nigerian men start PSA testing?",
        answer: "Many Nigerian urologists recommend annual PSA screening from age 40 for men with a family history of prostate cancer, and from age 45–50 for others. Earlier testing enables earlier detection.",
      },
      {
        question: "What is Free PSA and when is it useful?",
        answer: "Free PSA measures the unbound fraction of PSA. A low Free:Total PSA ratio (below 15–25%) increases the likelihood that an elevated PSA is due to cancer rather than BPH. We can add this to your test on request.",
      },
    ],
  },
  {
    slug: "afp",
    name: "AFP (Alpha-Fetoprotein)",
    category: "Tumour Markers & Cancer Screening",
    categorySlug: "cancer-markers",
    shortDesc: "Tumour marker for liver cancer and germ cell tumours.",
    price: "₦8,500",
    turnaround: "Same day",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop&q=80",
    description:
      "AFP (Alpha-Fetoprotein) is a protein primarily produced by the foetal liver. Elevated AFP in non-pregnant adults is associated with hepatocellular carcinoma (liver cancer), liver cirrhosis, and germ cell tumours of the testes and ovaries.",
    whyItsDone:
      "Nigeria has one of the highest rates of liver cancer in the world, largely driven by chronic hepatitis B infection. AFP is used for screening high-risk individuals (those with cirrhosis or chronic hepatitis B) and for monitoring treatment response.",
    symptoms: [
      "Known chronic hepatitis B or C with cirrhosis",
      "Unexplained abdominal pain or weight loss",
      "Abdominal mass",
      "Jaundice with known liver disease",
      "Testicular swelling or mass in young men",
    ],
    procedure: [
      "No preparation required",
      "A venous blood sample is drawn",
      "AFP is measured using electrochemiluminescence immunoassay (ECLIA)",
      "Results above normal are flagged and require urgent clinical review",
    ],
    whatToExpect: [
      "Same-day results",
      "Normal AFP: below 8.1 ng/mL in adults",
      "Values above 400 ng/mL in a known hepatitis B carrier strongly suggest hepatocellular carcinoma",
      "Mildly elevated values require further imaging (ultrasound or CT scan)",
    ],
    faq: [
      {
        question: "Can a raised AFP always diagnose liver cancer?",
        answer: "No. AFP can also be elevated in liver cirrhosis, hepatitis flares, and other conditions. Imaging is essential to confirm a diagnosis of liver cancer. However, very high levels (>400 ng/mL) in high-risk patients are strongly suggestive.",
      },
      {
        question: "Should everyone with hepatitis B test AFP regularly?",
        answer: "Patients with chronic hepatitis B and cirrhosis are at high risk for liver cancer. AFP testing every 6 months alongside liver ultrasound is recommended for surveillance in this group.",
      },
    ],
  },
  {
    slug: "blood-group-genotype",
    name: "Blood Group & Genotype",
    category: "Blood Tests",
    categorySlug: "blood-tests",
    shortDesc: "Determines ABO blood group, Rhesus factor, and haemoglobin genotype.",
    price: "₦3,500",
    turnaround: "Same day",
    preparation: "No special preparation required",
    sampleType: "Venous blood or finger-prick sample",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop&q=80",
    description:
      "This combined test determines your ABO blood group (A, B, AB, or O), Rhesus factor (positive or negative), and haemoglobin genotype (AA, AS, AC, SS, or SC). It is one of the most important tests for couples planning marriage or pregnancy in Nigeria, where sickle cell disease affects 1–3% of the population.",
    whyItsDone:
      "Knowing your genotype before marriage is essential in Nigeria. If both partners carry the sickle cell trait (AS), there is a 25% chance with each pregnancy that the child will have sickle cell disease (SS). Blood group and Rhesus factor are critical for blood transfusions and for pregnant women (Rhesus incompatibility).",
    symptoms: [
      "Recommended before marriage for all couples in Nigeria",
      "Required before blood transfusion or surgery",
      "Mandatory part of the antenatal panel for pregnant women",
      "Recommended for children with family history of sickle cell disease",
      "Required for travel to certain countries and employment",
    ],
    procedure: [
      "A venous blood sample or finger-prick is collected",
      "Blood group is determined by ABO forward and reverse grouping",
      "Rhesus typing is performed",
      "Haemoglobin genotype is determined by HPLC or electrophoresis",
    ],
    whatToExpect: [
      "Same-day results for most samples",
      "A written report stating blood group (e.g., O+) and genotype (e.g., AS)",
      "A result of AS combined with a partner who is also AS or SS warrants genetic counselling",
      "Results are permanent — your blood group and genotype do not change",
    ],
    faq: [
      {
        question: "What genotype combination is safe for marriage?",
        answer: "AA + AA, AA + AS, AA + SS, AA + AC — these all carry a low or zero risk of having a child with sickle cell disease. AS + AS, AS + SS, and SS + SS combinations carry significant risk and require counselling before proceeding.",
      },
      {
        question: "Can my genotype change?",
        answer: "No. Your haemoglobin genotype is determined at conception and does not change throughout your life.",
      },
      {
        question: "What is the difference between genotype and blood group?",
        answer: "Blood group (ABO + Rhesus) is relevant for transfusions and pregnancy compatibility. Genotype refers to your haemoglobin gene type (AA, AS, SS etc.) and is relevant for sickle cell disease risk in children.",
      },
    ],
  },
  {
    slug: "urinalysis",
    name: "Urinalysis (Full)",
    category: "General Health Checkups",
    categorySlug: "general-checkups",
    shortDesc: "Comprehensive urine examination to screen for kidney disease, UTI, and diabetes.",
    price: "₦2,500",
    turnaround: "Same day",
    preparation: "Provide a midstream clean-catch urine sample in the morning",
    sampleType: "Fresh urine sample (midstream)",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop&q=80",
    description:
      "A full urinalysis examines the physical, chemical, and microscopic properties of urine. It can detect urinary tract infections, kidney disease, diabetes, proteinuria, blood in the urine (haematuria), and many other conditions — all from a simple urine sample.",
    whyItsDone:
      "Urinalysis is part of routine health screening and is included in all our checkup packages. It is also requested when symptoms such as painful urination, frequent urination, or cloudy/blood-tinged urine are present.",
    symptoms: [
      "Burning or pain during urination",
      "Cloudy, dark, or foul-smelling urine",
      "Blood visible in urine",
      "Frequent urge to urinate with little output",
      "Lower abdominal or back pain",
    ],
    procedure: [
      "Clean the genital area with a wipe provided",
      "Begin urinating and collect urine from the midstream (not the beginning or end of the flow) in the sterile container provided",
      "Bring the sealed container to the lab within 1 hour of collection",
      "The sample undergoes dipstick, macroscopic, and microscopic analysis",
    ],
    whatToExpect: [
      "Results available same day",
      "Report includes physical appearance, dipstick chemistry (protein, glucose, nitrites, leucocytes, blood, pH, specific gravity), and microscopy (cells, casts, crystals)",
      "Significant findings such as protein or nitrites are highlighted",
      "Urine MCS is recommended if infection is suspected (sensitivity and culture added)",
    ],
    faq: [
      {
        question: "What time of day should I provide the urine sample?",
        answer: "An early morning sample (first void of the day) is ideal as it is most concentrated. However, a sample at any time of day is acceptable for most purposes.",
      },
      {
        question: "What does protein in urine mean?",
        answer: "Proteinuria (protein in urine) can indicate kidney disease, diabetes, or high blood pressure. Mild transient proteinuria can occur after vigorous exercise. Persistent proteinuria requires further investigation.",
      },
    ],
  },
  {
    slug: "stool-mcs",
    name: "Stool Microscopy, Culture & Sensitivity",
    category: "Infection Screening",
    categorySlug: "infection-screening",
    shortDesc: "Identifies gut parasites, bacteria, and appropriate antibiotics for treatment.",
    price: "₦4,000",
    turnaround: "2–5 days",
    preparation: "Collect a fresh stool sample in the sterile container provided. Avoid antibiotics for 48 hours before collection if possible.",
    sampleType: "Fresh stool sample",
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=300&fit=crop&q=80",
    description:
      "Stool MCS (Microscopy, Culture & Sensitivity) is the definitive test for intestinal infections. Microscopy identifies parasites, ova, cysts, and blood cells. Culture grows any bacteria present, and sensitivity testing identifies which antibiotics will work — preventing unnecessary or ineffective treatment.",
    whyItsDone:
      "Nigeria has a high burden of gut parasites (Entamoeba histolytica, Giardia, hookworm) and bacterial gastroenteritis. Stool MCS is essential for recurrent diarrhoea, suspected parasitic infection, or food poisoning.",
    symptoms: [
      "Persistent or recurrent diarrhoea lasting more than 3 days",
      "Blood or mucus in stool",
      "Abdominal cramps and bloating",
      "Unexplained weight loss with GI symptoms",
      "Suspected food poisoning or waterborne illness",
    ],
    procedure: [
      "Collect a fresh stool sample in the wide-mouth sterile container provided by the lab",
      "Do not mix urine with the stool sample",
      "Bring to the lab within 2 hours for best results",
      "Microscopy is performed immediately; culture is incubated for 24–48 hours",
    ],
    whatToExpect: [
      "Microscopy results available same day",
      "Culture and sensitivity results in 2–5 days depending on growth",
      "The report will identify any organisms found and the antibiotics they are sensitive or resistant to",
      "A negative culture does not rule out viral gastroenteritis",
    ],
    faq: [
      {
        question: "Why does the stool culture take several days?",
        answer: "Bacteria need time to grow on culture plates before they can be identified and tested against antibiotics. This typically takes 24–72 hours after initial plating, plus processing time.",
      },
      {
        question: "Should I stop antibiotics before testing?",
        answer: "Ideally yes — antibiotics taken within 48 hours of stool collection can suppress bacterial growth and give a false-negative culture. If you are very unwell, your doctor may proceed with treatment before the culture result.",
      },
    ],
  },
  {
    slug: "vdrl",
    name: "VDRL (Syphilis Screening)",
    category: "HIV & STI Screening",
    categorySlug: "hiv-sti-screening",
    shortDesc: "Screens for syphilis infection, an important STI and antenatal test.",
    price: "₦3,500",
    turnaround: "Same day",
    preparation: "No special preparation required",
    sampleType: "Venous blood sample",
    image: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&h=300&fit=crop&q=80",
    description:
      "The VDRL (Venereal Disease Research Laboratory) test screens for syphilis by detecting antibodies to Treponema pallidum. It is a standard part of the antenatal panel in Nigeria, as untreated syphilis in pregnancy can cause miscarriage, stillbirth, and congenital syphilis in the newborn.",
    whyItsDone:
      "Syphilis is resurgent globally and in Nigeria. It is easily treated with penicillin but can cause serious complications if missed — including neurological damage and HIV co-infection risk. Testing is recommended for sexually active adults, pregnant women, and anyone with symptoms.",
    symptoms: [
      "Painless genital sore or ulcer (chancre) — primary syphilis",
      "Non-itchy widespread rash including palms and soles — secondary syphilis",
      "Swollen lymph nodes",
      "Many people have no symptoms for years — testing is the only way to know",
      "All pregnant women (mandatory antenatal screening)",
    ],
    procedure: [
      "A venous blood sample is collected",
      "The VDRL flocculation test is performed",
      "Reactive VDRL results are confirmed with TPHA (Treponema Pallidum Haemagglutination Assay)",
      "Both tests are included in the price to ensure accuracy",
    ],
    whatToExpect: [
      "Same-day results",
      "A reactive VDRL confirmed by TPHA indicates syphilis infection",
      "Syphilis is treatable with a single dose of intramuscular penicillin G (or alternatives for those allergic to penicillin)",
      "Partners should also be tested and treated",
    ],
    faq: [
      {
        question: "Can VDRL give a false positive result?",
        answer: "Yes. The VDRL can be falsely reactive in pregnancy, autoimmune conditions, and some viral infections. This is why a positive VDRL is always confirmed with TPHA before a diagnosis is made.",
      },
      {
        question: "Can syphilis be cured?",
        answer: "Yes. Early-stage syphilis is cured with a single injection of benzathine penicillin G. Later stages require longer treatment. Treatment eliminates the bacteria but does not reverse any damage already caused.",
      },
    ],
  },
];

export function getTestBySlug(slug: string): LabTest | undefined {
  return featuredTests.find((t) => t.slug === slug);
}
