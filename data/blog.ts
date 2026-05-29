export interface BlogAuthor {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: BlogAuthor;
  date: string;
  readTime: string;
  views: string;
  image: string;
  content: string;
  tags: string[];
}

const drAmara: BlogAuthor = {
  name: "Dr. Amara Okafor",
  role: "Medical Laboratory Scientist (MLSCN)",
  bio: "With over 8 years of experience in clinical diagnostics, Dr. Amara is passionate about preventive health and accurate testing for Nigerians.",
  image: "/blog-author-amara.png",
};

const drChukwu: BlogAuthor = {
  name: "Dr. Chukwu Emeka",
  role: "Clinical Pathologist",
  bio: "Dr. Chukwu specialises in haematology and infectious diseases with over 10 years of laboratory experience across Lagos teaching hospitals.",
  image: "/blog-author-chukwu.png",
};

const nurseAdaeze: BlogAuthor = {
  name: "Adaeze Nwachukwu",
  role: "Health & Wellness Writer",
  bio: "Adaeze translates complex medical information into clear, actionable health advice for everyday Nigerians.",
  image: "/blog-author-adaeze.png",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "when-should-you-do-a-blood-test",
    title: "When Should You Do a Blood Test? Signs, Types & Benefits",
    excerpt:
      "Blood tests are one of the most common diagnostic tools used to check your overall health. Know the right time to get tested.",
    category: "Health Tips",
    categorySlug: "health-tips",
    author: drAmara,
    date: "May 12, 2024",
    readTime: "6 min read",
    views: "1.2k",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&h=450&fit=crop&q=80",
    tags: ["Blood Tests", "Preventive Health", "Diagnostics"],
    content: `
<h2>What Is a Blood Test?</h2>
<p>A blood test is a medical test performed on a sample of your blood to check for various conditions such as infections, anaemia, diabetes, liver or kidney problems, hormonal imbalances, and more.</p>
<p>Blood tests are one of the most common diagnostic tools used to check your overall health. They help detect underlying conditions early — even before symptoms appear. But how do you know when to get a blood test?</p>

<h2>Common Signs You May Need a Blood Test</h2>
<p>If you experience any of the following, it may be time to get your blood tested:</p>
<ul>
<li>Constant fatigue or weakness</li>
<li>Unexplained weight loss or gain</li>
<li>Frequent infections</li>
<li>Dizziness or shortness of breath</li>
<li>Pale skin or easy bruising</li>
<li>Persistent headaches</li>
</ul>

<h2>Types of Blood Tests</h2>
<p>At Caris Medical Lab, we offer a wide range of blood tests:</p>
<h3>Full Blood Count (FBC)</h3>
<p>Measures red blood cells, white blood cells, haemoglobin, platelets, and more. It helps detect anaemia, infections, and blood disorders.</p>
<h3>Blood Glucose Tests</h3>
<p>Used to diagnose and monitor diabetes. Includes fasting glucose, random glucose, and HbA1c tests.</p>
<h3>Lipid Profile</h3>
<p>Measures cholesterol and triglyceride levels, helping assess cardiovascular disease risk.</p>
<h3>Kidney Function Tests</h3>
<p>Checks creatinine, urea, and electrolyte levels to assess how well your kidneys are working.</p>

<h2>Benefits of Regular Blood Testing</h2>
<p>Regular blood testing offers numerous benefits for your health and wellbeing:</p>
<ul>
<li>Early disease detection before symptoms develop</li>
<li>Monitor existing health conditions effectively</li>
<li>Track the effectiveness of treatments</li>
<li>Establish baseline health values for future comparison</li>
<li>Peace of mind and confidence in your health status</li>
</ul>

<h2>How Often Should You Get a Blood Test?</h2>
<p>The frequency depends on your age, health status, and risk factors. As a general guide:</p>
<ul>
<li>Healthy adults: At least once a year as part of an annual checkup</li>
<li>People with chronic conditions: Every 3–6 months as recommended by your doctor</li>
<li>Those with family history of disease: More frequent screening is advisable</li>
</ul>

<h2>Conclusion</h2>
<p>Don't wait for symptoms to get serious before seeking medical advice. A simple blood test can reveal critical information about your health and help you take proactive steps.</p>
<p>At Caris Medical Lab, we make testing easy, affordable, and convenient. Book your test today via WhatsApp and receive accurate results you can trust.</p>
    `,
  },
  {
    slug: "signs-you-may-need-infection-screening",
    title: "Signs You May Need Infection Screening",
    excerpt:
      "Early symptoms you should never ignore. Know when to get screened for infections and why early detection saves lives.",
    category: "Health Tips",
    categorySlug: "health-tips",
    author: drChukwu,
    date: "April 28, 2024",
    readTime: "5 min read",
    views: "980",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=450&fit=crop&q=80",
    tags: ["Infection", "Screening", "Prevention"],
    content: `
<h2>Why Infection Screening Matters</h2>
<p>Many infections — including HIV, hepatitis, and malaria — can remain silent for weeks or months before causing noticeable symptoms. By the time symptoms appear, the infection may have already caused significant damage or been spread to others.</p>
<p>Infection screening allows for early detection, timely treatment, and prevention of complications.</p>

<h2>Common Warning Signs</h2>
<p>Seek infection screening if you notice:</p>
<ul>
<li>Unexplained fever lasting more than 3 days</li>
<li>Persistent fatigue or weakness</li>
<li>Night sweats without clear cause</li>
<li>Sudden weight loss</li>
<li>Swollen lymph nodes in the neck, armpits, or groin</li>
<li>Unusual skin rashes or sores</li>
</ul>

<h2>Who Should Get Screened?</h2>
<h3>People in High-Risk Areas</h3>
<p>If you live in or have travelled to malaria-endemic zones, regular malaria tests are essential, especially during rainy season.</p>
<h3>Sexually Active Adults</h3>
<p>Regular screening for HIV, hepatitis B and C, gonorrhoea, and chlamydia is recommended, especially when changing partners.</p>
<h3>Pregnant Women</h3>
<p>Routine infection screening is part of antenatal care to protect both mother and baby.</p>
<h3>Healthcare Workers</h3>
<p>Due to regular exposure to patients and bodily fluids, healthcare workers should undergo routine infection screening at least annually.</p>

<h2>Common Infections We Screen For</h2>
<ul>
<li>Malaria (RDT and microscopy)</li>
<li>Typhoid fever (Widal test)</li>
<li>Hepatitis B and C</li>
<li>HIV (with pre- and post-test counselling)</li>
<li>Gonorrhoea and chlamydia</li>
<li>Urinary tract infections (UTI)</li>
</ul>

<h2>Take Action Today</h2>
<p>Don't ignore the warning signs. Early detection of infections dramatically improves treatment outcomes and quality of life. At Caris Medical Lab, our infection screening packages are affordable, confidential, and results are delivered promptly.</p>
    `,
  },
  {
    slug: "fasting-before-blood-test",
    title: "Fasting Before a Blood Test — What You Should Know",
    excerpt:
      "A complete guide to fasting requirements for different types of blood tests, including what you can and cannot eat or drink.",
    category: "Lab Tests Explained",
    categorySlug: "lab-tests-explained",
    author: drAmara,
    date: "April 20, 2024",
    readTime: "4 min read",
    views: "756",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=450&fit=crop&q=80",
    tags: ["Fasting", "Blood Test Preparation", "Lab Guide"],
    content: `
<h2>Why Fasting Is Required for Some Tests</h2>
<p>Certain blood tests require you to fast beforehand because food and beverages can temporarily alter the levels of substances in your blood, leading to inaccurate results. When you eat, your body digests food and absorbs nutrients — which affects blood sugar, lipid levels, and other markers.</p>

<h2>Tests That Require Fasting</h2>
<ul>
<li>Fasting Blood Glucose (FBG) — fast for 8 hours</li>
<li>Oral Glucose Tolerance Test (OGTT) — fast overnight (10–12 hours)</li>
<li>Lipid Profile (cholesterol and triglycerides) — fast for 9–12 hours</li>
<li>Liver Function Test (LFT) — light fast of 8 hours</li>
<li>Kidney Function Test (KFT) — no strict fast but avoid heavy protein meals</li>
</ul>

<h2>Tests That Do Not Require Fasting</h2>
<p>Not all blood tests require fasting. These are usually fine at any time:</p>
<ul>
<li>Full Blood Count (FBC)</li>
<li>Thyroid function tests (TSH, T3, T4)</li>
<li>HbA1c (glycated haemoglobin)</li>
<li>Pregnancy test (HCG)</li>
<li>HIV and hepatitis tests</li>
<li>Most hormonal tests</li>
</ul>

<h2>How Long Should You Fast?</h2>
<p>The typical fasting duration is <strong>8–12 hours</strong> before the test. The easiest approach:</p>
<ul>
<li>Eat your last meal the night before by 9 pm</li>
<li>Drink only plain water after that</li>
<li>Come in for your test early in the morning</li>
</ul>

<h2>What You Can Have While Fasting</h2>
<p>During your fasting period you can:</p>
<ul>
<li>Drink plain water — this is encouraged as it keeps veins prominent for easier blood collection</li>
<li>Take prescribed medications with a small sip of water (unless told otherwise by your doctor)</li>
</ul>
<p>You should <strong>avoid</strong>:</p>
<ul>
<li>Food of any kind</li>
<li>Coffee or tea (even without sugar)</li>
<li>Juice or soft drinks</li>
<li>Alcohol (ideally 24 hours before)</li>
<li>Chewing gum or mints</li>
</ul>

<h2>Tips for Comfortable Fasting</h2>
<ul>
<li>Schedule early morning appointments to minimise fasting time</li>
<li>Drink plenty of water — it helps veins stay prominent for an easier blood draw</li>
<li>Bring a snack to eat immediately after your test</li>
<li>If you feel faint, inform our staff immediately — we will attend to you</li>
</ul>

<h2>Ready to Book?</h2>
<p>If you are unsure whether your specific test requires fasting, message us on WhatsApp before your appointment. Our team will guide you on the exact preparation required.</p>
    `,
  },
  {
    slug: "how-often-should-you-do-a-full-body-checkup",
    title: "How Often Should You Do a Full Body Checkup?",
    excerpt:
      "Preventive health screening is one of the most powerful tools for long-term wellness. Find out how often you should be tested based on your age.",
    category: "Health Tips",
    categorySlug: "health-tips",
    author: nurseAdaeze,
    date: "April 15, 2024",
    readTime: "5 min read",
    views: "1.1k",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=450&fit=crop&q=80",
    tags: ["Checkup", "Preventive Health", "Wellness"],
    content: `
<h2>The Case for Regular Checkups</h2>
<p>Many serious conditions — including hypertension, diabetes, and certain cancers — develop silently for years without obvious symptoms. Regular checkups catch these early, when they are most treatable.</p>
<p>Think of a full body checkup as maintenance for your health, just as you service your car to prevent breakdowns.</p>

<h2>Recommended Frequency by Age Group</h2>
<h3>Young Adults (18–35)</h3>
<p>If you are generally healthy with no chronic conditions or strong family history of disease, a comprehensive checkup every 1–2 years is usually sufficient.</p>
<h3>Middle-Aged Adults (35–50)</h3>
<p>Metabolism slows and the risk of chronic diseases increases. Annual checkups are strongly recommended, including blood pressure, glucose, and cholesterol screening.</p>
<h3>Adults 50 and Above</h3>
<p>Annual or twice-yearly comprehensive checkups are advisable. This age group benefits from more extensive panels including cancer markers and kidney and liver function.</p>

<h2>What Is Included in a Full Body Checkup?</h2>
<p>Our comprehensive checkup packages at Caris Medical Lab include:</p>
<ul>
<li>Full Blood Count (FBC)</li>
<li>Fasting Blood Glucose</li>
<li>Lipid Profile (cholesterol panel)</li>
<li>Kidney Function Test</li>
<li>Liver Function Test</li>
<li>Thyroid Function (TSH) — in Standard and Premium packages</li>
<li>Urinalysis</li>
<li>Blood Group and Genotype</li>
</ul>

<h2>Conclusion</h2>
<p>Prevention is always better than cure. Investing in regular health checkups is one of the smartest decisions you can make for your long-term wellbeing.</p>
<p>Book your comprehensive health checkup at Caris Medical Lab today — message us on WhatsApp and we will have your results ready within 24 hours.</p>
    `,
  },
  {
    slug: "understanding-hormonal-imbalance",
    title: "Understanding Hormonal Imbalance: Causes and When to Test",
    excerpt:
      "Hormonal imbalances affect millions of Nigerians silently. Learn the signs and when to seek hormonal testing.",
    category: "Women's Health",
    categorySlug: "womens-health",
    author: drAmara,
    date: "March 30, 2024",
    readTime: "6 min read",
    views: "890",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=450&fit=crop&q=80",
    tags: ["Hormones", "Women's Health", "PCOS"],
    content: `
<h2>What Are Hormones?</h2>
<p>Hormones are chemical messengers produced by glands in your endocrine system. They travel through the bloodstream to organs and tissues, regulating everything from metabolism and mood to reproduction and sleep.</p>
<p>When hormones are out of balance — too high or too low — the effects can ripple throughout your entire body.</p>

<h2>Common Causes of Hormonal Imbalance</h2>
<ul>
<li>Chronic stress (elevates cortisol)</li>
<li>Poor diet and nutritional deficiencies</li>
<li>Thyroid disorders (hypothyroidism or hyperthyroidism)</li>
<li>Polycystic Ovary Syndrome (PCOS)</li>
<li>Diabetes or insulin resistance</li>
<li>Significant weight changes</li>
<li>Certain medications</li>
</ul>

<h2>Signs You May Have a Hormonal Imbalance</h2>
<ul>
<li>Irregular or painful periods</li>
<li>Unexplained weight gain especially around the abdomen</li>
<li>Persistent fatigue not relieved by sleep</li>
<li>Hair loss or thinning</li>
<li>Mood swings, anxiety, or depression</li>
<li>Low libido</li>
<li>Adult acne</li>
<li>Difficulty getting pregnant</li>
</ul>

<h2>Key Hormonal Tests at Caris Medical Lab</h2>
<ul>
<li><strong>TSH, Free T3 and T4</strong> — thyroid function</li>
<li><strong>FSH and LH</strong> — reproductive hormones</li>
<li><strong>Prolactin</strong> — often elevated in fertility issues</li>
<li><strong>Testosterone</strong> — for men with low libido or energy</li>
<li><strong>Progesterone and Oestradiol</strong> — for menstrual and fertility issues</li>
<li><strong>Cortisol</strong> — stress and adrenal function</li>
<li><strong>Insulin and HbA1c</strong> — blood sugar and insulin resistance</li>
</ul>

<h2>Get Tested Today</h2>
<p>If you recognise any of these symptoms, don't guess — get tested. Hormonal panels at Caris Medical Lab are affordable and results are available within 24 hours. Book via WhatsApp for a smooth, convenient experience.</p>
    `,
  },
  {
    slug: "corporate-health-screening-benefits",
    title: "Why Your Company Should Invest in Employee Health Screening",
    excerpt:
      "Healthy employees are productive employees. Here is why corporate health screening is a smart investment for Nigerian businesses.",
    category: "Health Tips",
    categorySlug: "health-tips",
    author: nurseAdaeze,
    date: "March 15, 2024",
    readTime: "4 min read",
    views: "632",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=450&fit=crop&q=80",
    tags: ["Corporate Health", "Employee Wellness", "Screening"],
    content: `
<h2>The Link Between Employee Health and Productivity</h2>
<p>Research consistently shows that healthy employees are more productive, take fewer sick days, and have higher morale. For businesses in Lagos and across Nigeria, investing in employee health screening is not just a benefit — it is a business strategy.</p>

<h2>What Corporate Health Screening Covers</h2>
<p>At Caris Medical Lab, our corporate packages include:</p>
<ul>
<li>Pre-employment medical examination</li>
<li>Routine annual health audits</li>
<li>Food handler certification tests</li>
<li>Drug and substance screening</li>
<li>Blood pressure, glucose, and cholesterol checks</li>
<li>HIV and hepatitis B screening</li>
</ul>

<h2>Business Benefits</h2>
<ul>
<li>Reduced employee absenteeism due to preventable illness</li>
<li>Early detection reduces long-term healthcare costs</li>
<li>Demonstrates duty of care to employees</li>
<li>Meets regulatory requirements for certain industries</li>
<li>Improves team morale and retention</li>
</ul>

<h2>Our Corporate Process</h2>
<ul>
<li>On-site sample collection at your premises (available for 10 or more employees)</li>
<li>Group bookings with preferential pricing</li>
<li>Confidential individual reports delivered electronically</li>
<li>Summary health trend reports for HR teams</li>
<li>Quick turnaround — typically within 24–48 hours</li>
</ul>

<h2>Partner With Us</h2>
<p>Caris Medical Lab is Lagos's trusted partner for corporate health screening. Contact us today to discuss a customised package for your organisation.</p>
    `,
  },
  {
    slug: "malaria-testing-in-nigeria",
    title: "Malaria in Nigeria: RDT vs Microscopy — Which Test Do You Need?",
    excerpt:
      "Not all malaria tests are equal. Learn the difference between rapid tests and microscopy, and why both matter for accurate diagnosis in Nigeria.",
    category: "Diseases & Prevention",
    categorySlug: "diseases-prevention",
    author: drChukwu,
    date: "February 28, 2024",
    readTime: "5 min read",
    views: "1.4k",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop&q=80",
    tags: ["Malaria", "Nigeria", "Infection Screening"],
    content: `
<h2>Malaria in Nigeria: The Numbers</h2>
<p>Nigeria accounts for approximately 27% of all malaria cases globally — more than any other country in the world. The disease kills an estimated 300,000 Nigerians every year, with children under five and pregnant women most at risk. Early and accurate diagnosis is the single most important step in reducing this burden.</p>

<h2>Why Accurate Testing Matters</h2>
<p>In many Nigerian communities, fever is automatically treated as malaria without any testing. This is dangerous for two reasons:</p>
<ul>
<li>Untreated malaria (when someone has it but hasn't tested) can become severe and fatal within 24–48 hours of symptom onset</li>
<li>Unnecessary antimalarial treatment when the fever is actually typhoid, a UTI, or another infection delays the correct treatment and contributes to drug resistance</li>
</ul>

<h2>Rapid Diagnostic Test (RDT)</h2>
<p>The malaria RDT is a lateral flow immunochromatographic test that detects specific malaria antigens in the blood. It takes 15–20 minutes and requires no equipment beyond the test kit.</p>
<p><strong>Advantages:</strong> Fast, easy, can be done at point of care</p>
<p><strong>Limitations:</strong> Cannot identify species in all cases; may not detect very low parasite densities; some variants of P. falciparum have deletions that cause false negatives</p>

<h2>Malaria Microscopy (Blood Film)</h2>
<p>A thick and thin blood film is prepared, stained with Giemsa, and examined under the microscope by a trained scientist. This is the WHO gold standard for malaria diagnosis.</p>
<p><strong>Advantages:</strong> Identifies the exact species (P. falciparum, P. vivax, P. malariae, P. ovale); quantifies parasite density (important for monitoring treatment response); detects low-level infections</p>
<p><strong>Limitations:</strong> Takes 2–4 hours; requires skilled microscopists and proper staining</p>

<h2>What We Offer at Caris Medical Lab</h2>
<p>We perform both RDT and microscopy on every malaria test request. You receive a combined report that gives you the speed of the RDT with the accuracy and detail of microscopy. This is the standard we believe every patient deserves.</p>

<h2>When to Test</h2>
<ul>
<li>Any fever lasting more than 12 hours, especially with rigors (shaking chills)</li>
<li>Headache, body aches, and feeling very cold followed by sweating</li>
<li>Fever in a child under 5 — test immediately, do not wait</li>
<li>Any fever in a pregnant woman — malaria in pregnancy carries serious risks</li>
<li>Fever returning after previous malaria treatment</li>
</ul>

<h2>Conclusion</h2>
<p>Treat your fever with knowledge, not guesswork. Walk into Caris Medical Lab or message us on WhatsApp — malaria results are ready within 30 minutes for RDT and 2–4 hours for full microscopy.</p>
    `,
  },
  {
    slug: "genotype-and-marriage-in-nigeria",
    title: "Genotype and Marriage in Nigeria: What Every Couple Must Know",
    excerpt:
      "Sickle cell disease affects over 150,000 Nigerian children born every year. Knowing your genotype before marriage is not just important — it is essential.",
    category: "Diseases & Prevention",
    categorySlug: "diseases-prevention",
    author: drAmara,
    date: "February 14, 2024",
    readTime: "6 min read",
    views: "2.1k",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=450&fit=crop&q=80",
    tags: ["Genotype", "Sickle Cell", "Marriage", "Nigeria"],
    content: `
<h2>What Is Genotype?</h2>
<p>Your haemoglobin genotype refers to the type of haemoglobin genes you carry. In Nigeria, the most common genotypes are:</p>
<ul>
<li><strong>AA</strong> — normal haemoglobin, no sickle cell gene</li>
<li><strong>AS</strong> — sickle cell trait (one normal gene, one sickle cell gene); person is generally healthy</li>
<li><strong>SS</strong> — sickle cell disease (both genes are the sickle cell type); person has sickle cell anaemia</li>
<li><strong>AC</strong> — haemoglobin C trait; generally mild</li>
<li><strong>SC</strong> — haemoglobin SC disease; a form of sickle cell disease</li>
</ul>

<h2>Nigeria's Sickle Cell Crisis</h2>
<p>Nigeria has the highest number of sickle cell disease births in the world — approximately 150,000 children born with SS genotype every year. Many do not survive to age five. Those who do face a lifetime of pain crises, hospitalisations, organ damage, and shortened life expectancy.</p>
<p>Up to 30% of Nigerians carry the AS trait, meaning they are carriers who can pass the gene to their children without knowing it.</p>

<h2>The Inheritance Risk Table</h2>
<p>The risk of having a child with sickle cell disease depends entirely on the genotypes of both parents:</p>
<ul>
<li><strong>AA + AA:</strong> All children will be AA. Zero risk.</li>
<li><strong>AA + AS:</strong> 50% AA, 50% AS. No risk of SS children.</li>
<li><strong>AA + SS:</strong> All children will be AS (carriers). No risk of SS children.</li>
<li><strong>AS + AS:</strong> 25% AA, 50% AS, 25% SS. <strong>1 in 4 chance of SS with every pregnancy.</strong></li>
<li><strong>AS + SS:</strong> 50% AS, 50% SS. <strong>1 in 2 chance of SS with every pregnancy.</strong></li>
<li><strong>SS + SS:</strong> All children will be SS. <strong>100% chance of SS.</strong></li>
</ul>

<h2>What Should AS Couples Do?</h2>
<p>If both partners are AS, each pregnancy carries a 25% chance of the child having SS sickle cell disease. This is a personal and deeply important decision, and it deserves careful consideration. Options include:</p>
<ul>
<li>Genetic counselling before marriage or conception</li>
<li>Pre-implantation genetic diagnosis (PGD) with IVF — allows selection of unaffected embryos</li>
<li>Prenatal diagnosis to determine the genotype of a pregnancy already conceived</li>
</ul>

<h2>Get Tested Before You Commit</h2>
<p>Genotype testing at Caris Medical Lab takes 30 minutes and costs ₦3,500. It is one of the most important tests you will ever take. Do not leave it until after the wedding invitations are printed.</p>
    `,
  },
  {
    slug: "hepatitis-b-in-nigeria",
    title: "Hepatitis B in Nigeria: The Silent Epidemic You Need to Know About",
    excerpt:
      "Nigeria has one of the highest hepatitis B rates in the world — yet most people living with the virus don't know it. Here is everything you need to understand.",
    category: "Diseases & Prevention",
    categorySlug: "diseases-prevention",
    author: drChukwu,
    date: "January 30, 2024",
    readTime: "7 min read",
    views: "1.8k",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=450&fit=crop&q=80",
    tags: ["Hepatitis B", "Liver Health", "Nigeria", "Prevention"],
    content: `
<h2>How Common Is Hepatitis B in Nigeria?</h2>
<p>Hepatitis B is a viral infection that attacks the liver. In Nigeria, an estimated 8–11% of the adult population — approximately 20 million people — are living with chronic hepatitis B infection. Most of them have no idea.</p>
<p>Nigeria has one of the highest hepatitis B prevalence rates in the world, largely because transmission often occurs at birth or in early childhood, before the immune system can clear the virus effectively.</p>

<h2>How Is It Transmitted?</h2>
<p>Hepatitis B is transmitted through:</p>
<ul>
<li>Mother to child during childbirth (the most common route in Nigeria)</li>
<li>Unprotected sexual contact with an infected person</li>
<li>Sharing needles, syringes, or other drug injection equipment</li>
<li>Contact with infected blood — including from unsterilised tattoo or piercing equipment and barbers' razors</li>
<li>Blood transfusion (though screened blood is now standard in registered facilities)</li>
</ul>
<p>Unlike HIV, hepatitis B is NOT transmitted through casual contact — hugging, sharing utensils, or breathing the same air.</p>

<h2>Why Most People Don't Know They Have It</h2>
<p>Chronic hepatitis B infection often causes no symptoms for decades. The virus silently damages the liver, leading to cirrhosis (scarring) and potentially liver cancer — the most common cause of cancer death in sub-Saharan Africa — without any warning signs until the damage is severe.</p>

<h2>Why Testing Is Life-Saving</h2>
<p>A positive HBsAg test — which is affordable and available at Caris Medical Lab — identifies people who need monitoring or treatment. People with chronic hepatitis B who receive antiviral treatment can suppress the virus to undetectable levels, preventing liver damage, cirrhosis, and cancer.</p>

<h2>What Happens After a Positive Test?</h2>
<ul>
<li>Additional tests are done to assess liver health and viral activity (HBeAg, ALT, HBV DNA viral load)</li>
<li>If you need treatment, antiviral tablets (tenofovir) are taken once daily and are now available for free through Nigeria's HIV/viral hepatitis programme</li>
<li>Even if treatment is not yet needed, regular monitoring every 6 months is essential</li>
<li>All household contacts and sexual partners should be tested — and vaccinated if negative</li>
</ul>

<h2>What If I Test Negative?</h2>
<p>A negative HBsAg test is excellent news — but only if you know you are immune. If you have never been vaccinated, a negative test means you are susceptible. Get vaccinated immediately. The hepatitis B vaccine is safe, highly effective, and available at Caris Medical Lab.</p>

<h2>Get Tested Today</h2>
<p>Hepatitis B testing at Caris Medical Lab is ₦4,500. Know your status. If you are positive, treatment is available and life-changing. If you are negative, vaccination will protect you for life.</p>
    `,
  },
  {
    slug: "hba1c-diabetes-monitoring-nigeria",
    title: "Managing Diabetes in Nigeria: Why HbA1c Is the Test You Should Be Getting",
    excerpt:
      "Millions of Nigerians with diabetes are monitoring with the wrong test. Here is why HbA1c gives you the complete picture that a single fasting glucose cannot.",
    category: "Diseases & Prevention",
    categorySlug: "diseases-prevention",
    author: drAmara,
    date: "January 15, 2024",
    readTime: "5 min read",
    views: "1.3k",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=450&fit=crop&q=80",
    tags: ["Diabetes", "HbA1c", "Blood Sugar", "Nigeria"],
    content: `
<h2>The Diabetes Epidemic in Nigeria</h2>
<p>Diabetes affects an estimated 5–8% of Nigerian adults — about 10–12 million people — and the prevalence is rising rapidly with urbanisation and changing diets. Alarmingly, many are undiagnosed, and many of those who are diagnosed are poorly controlled.</p>
<p>Poorly controlled diabetes causes kidney failure, blindness, nerve damage, foot amputations, heart attacks, and strokes. Most of these complications are preventable with good glucose control.</p>

<h2>The Problem with Relying on Fasting Glucose Alone</h2>
<p>The fasting blood glucose test gives you a single snapshot of your blood sugar at one point in time. It can be misleading:</p>
<ul>
<li>Stress, illness, or a bad night's sleep can raise your glucose on the day of the test</li>
<li>A glucose level that looks "normal" in the morning can be dangerously high after meals</li>
<li>One good result can give false reassurance about overall control</li>
</ul>

<h2>What HbA1c Measures — and Why It Is Better</h2>
<p>HbA1c (glycated haemoglobin) measures the percentage of your red blood cells that are coated with sugar. Because red blood cells live for about 90 days, HbA1c reflects your average blood sugar over the past 2–3 months.</p>
<p>This gives a much more reliable picture of overall glucose control than any single reading. It cannot be "gamed" by eating well the night before — it reflects your true average.</p>

<h2>Understanding Your HbA1c Number</h2>
<ul>
<li><strong>Below 42 mmol/mol (6.0%):</strong> Normal — no diabetes</li>
<li><strong>42–47 mmol/mol (6.0–6.4%):</strong> Pre-diabetes — lifestyle intervention needed now</li>
<li><strong>48 mmol/mol (6.5%) and above:</strong> Diabetes</li>
<li><strong>For people with existing diabetes, the target is typically below 53 mmol/mol (7.0%)</strong></li>
</ul>

<h2>How Often Should You Test?</h2>
<ul>
<li>If you have diabetes: every 3 months until controlled, then every 6 months</li>
<li>If you have pre-diabetes: every 6–12 months</li>
<li>If you have risk factors (overweight, family history, hypertension): annually from age 35</li>
</ul>

<h2>Get Your HbA1c at Caris Medical Lab</h2>
<p>HbA1c does not require fasting — you can come in at any time of day. Results are available same day. At ₦6,500, it is one of the most valuable tests you can invest in for your long-term health.</p>
    `,
  },
  {
    slug: "blood-pressure-kidney-health",
    title: "High Blood Pressure and Your Kidneys: The Silent Connection",
    excerpt:
      "Hypertension is the second leading cause of kidney failure in Nigeria. Here is how your blood pressure is destroying your kidneys without you knowing.",
    category: "Diseases & Prevention",
    categorySlug: "diseases-prevention",
    author: drChukwu,
    date: "December 20, 2023",
    readTime: "6 min read",
    views: "1.1k",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&h=450&fit=crop&q=80",
    tags: ["Hypertension", "Kidney Health", "Nigeria", "Chronic Disease"],
    content: `
<h2>Hypertension in Nigeria: A National Emergency</h2>
<p>Hypertension (high blood pressure) affects approximately 38% of Nigerian adults — about 40 million people. It is the most common chronic disease in the country and one of the leading causes of death, yet it is vastly under-diagnosed and under-treated.</p>
<p>Hypertension is often called the "silent killer" because it causes no symptoms while quietly damaging organs — including your kidneys.</p>

<h2>How High Blood Pressure Damages the Kidneys</h2>
<p>Your kidneys are packed with tiny blood vessels (glomeruli) that filter waste from your blood. When blood pressure is consistently high, it damages these vessels in two ways:</p>
<ul>
<li>The high force of blood physically thickens and scars the vessel walls, reducing blood flow to the kidneys</li>
<li>Reduced blood flow triggers the kidneys to release hormones that raise blood pressure further — creating a dangerous cycle</li>
</ul>
<p>Over time, this leads to chronic kidney disease (CKD) — and eventually kidney failure requiring dialysis or transplant.</p>

<h2>The Statistics Are Stark</h2>
<p>Hypertension is the cause of approximately 30% of all kidney failure cases in Nigeria. Diabetes accounts for another 25%. Together, they cause over half of all chronic kidney disease in the country — and both are preventable and treatable if caught early.</p>

<h2>Who Should Test Their Kidney Function?</h2>
<ul>
<li>Anyone with a known diagnosis of hypertension — at least annually</li>
<li>Anyone with diabetes — at least annually</li>
<li>Anyone over 40 with untested blood pressure</li>
<li>Anyone with a family history of kidney disease</li>
<li>Anyone with swelling of the ankles, legs, or face</li>
<li>Anyone with foamy urine — a sign of protein leaking into the urine</li>
</ul>

<h2>The Kidney Function Test — What We Check</h2>
<p>Our kidney function panel measures:</p>
<ul>
<li><strong>Creatinine</strong> — a waste product filtered by healthy kidneys</li>
<li><strong>Urea</strong> — another waste product elevated in kidney disease</li>
<li><strong>Electrolytes</strong> — sodium, potassium, chloride, and bicarbonate</li>
<li><strong>eGFR</strong> — calculated estimate of the percentage of kidney function remaining</li>
</ul>

<h2>Good News: Prevention Works</h2>
<p>If you have hypertension, controlling your blood pressure with medication and lifestyle changes dramatically slows kidney damage — and may stop it entirely if started early enough. The key is testing and acting early.</p>
<p>Book a kidney function test at Caris Medical Lab today. Results are available same day at ₦8,000. If you also want to check your blood pressure, walk in — no appointment needed.</p>
    `,
  },
  {
    slug: "thyroid-disorders-nigerian-women",
    title: "Thyroid Disorders: The Hidden Cause of Weight Problems in Nigerian Women",
    excerpt:
      "Thyroid disease affects 1 in 8 women during their lifetime and is vastly under-diagnosed in Nigeria. If you cannot explain your weight, fatigue, or mood — read this.",
    category: "Women's Health",
    categorySlug: "womens-health",
    author: drAmara,
    date: "December 5, 2023",
    readTime: "6 min read",
    views: "1.7k",
    image: "https://images.unsplash.com/photo-1631217872822-8bab5c48f7f0?w=800&h=450&fit=crop&q=80",
    tags: ["Thyroid", "Women's Health", "Hypothyroidism", "Nigeria"],
    content: `
<h2>The Thyroid: Your Body's Control Knob</h2>
<p>The thyroid is a small butterfly-shaped gland in your neck that produces hormones (T3 and T4) controlling your metabolism — how fast your body uses energy, how warm you feel, how quickly your heart beats, and even your mood and thinking speed.</p>
<p>When the thyroid produces too little hormone (hypothyroidism), everything slows down. When it produces too much (hyperthyroidism), everything speeds up.</p>

<h2>Why Nigerian Women Are Especially at Risk</h2>
<p>Globally, thyroid disease affects women 5–8 times more often than men. It commonly develops during or after pregnancy, at perimenopause, or due to autoimmune disease. In Nigeria, iodine deficiency has historically been common in certain regions (particularly far from the sea), and this contributes to goitre and thyroid dysfunction.</p>

<h2>Signs of an Underactive Thyroid (Hypothyroidism)</h2>
<ul>
<li>Unexplained weight gain despite no change in diet or exercise</li>
<li>Persistent fatigue even after adequate sleep</li>
<li>Feeling cold when others around you are comfortable</li>
<li>Hair thinning or hair loss</li>
<li>Dry skin and brittle nails</li>
<li>Low mood, depression, or slowed thinking</li>
<li>Constipation</li>
<li>Irregular or heavier periods</li>
</ul>

<h2>Signs of an Overactive Thyroid (Hyperthyroidism)</h2>
<ul>
<li>Unexplained weight loss despite eating normally or more</li>
<li>Rapid or irregular heartbeat (palpitations)</li>
<li>Anxiety, nervousness, or irritability</li>
<li>Difficulty sleeping</li>
<li>Fine tremor of the hands</li>
<li>Increased sweating and feeling too warm</li>
<li>Protruding eyes (in Graves' disease)</li>
</ul>

<h2>The Tests You Need</h2>
<p>The thyroid function panel measures:</p>
<ul>
<li><strong>TSH (Thyroid Stimulating Hormone)</strong> — the most sensitive first-line test. High TSH suggests hypothyroidism; low TSH suggests hyperthyroidism.</li>
<li><strong>Free T3 and Free T4</strong> — confirm the severity and guide treatment</li>
<li><strong>Anti-TPO antibody</strong> — detects autoimmune thyroid disease (Hashimoto's or Graves')</li>
</ul>

<h2>The Good News</h2>
<p>Thyroid disorders are among the most treatable conditions in medicine. Hypothyroidism is managed with a once-daily tablet (levothyroxine); hyperthyroidism has several effective treatment options. Once treated, most people feel dramatically better.</p>

<h2>Book Your Thyroid Test at Caris Medical Lab</h2>
<p>The thyroid function panel (TSH, Free T3, Free T4) costs ₦9,500 at Caris Medical Lab, no fasting required, with same-day results. If you have been struggling with unexplained weight, fatigue, or mood changes — this simple test could change your life.</p>
    `,
  },
  {
    slug: "prostate-health-psa-testing-nigerian-men",
    title: "A Man's Guide to Prostate Health: When to Start PSA Testing in Nigeria",
    excerpt:
      "Prostate cancer is the most common cancer in Nigerian men, yet most cases are still diagnosed at an advanced stage. PSA screening from age 40 can change that.",
    category: "Men's Health",
    categorySlug: "mens-health",
    author: drChukwu,
    date: "November 20, 2023",
    readTime: "5 min read",
    views: "1.5k",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop&q=80",
    tags: ["Prostate Cancer", "PSA", "Men's Health", "Nigeria"],
    content: `
<h2>Prostate Cancer in Nigeria: The Hard Truth</h2>
<p>Prostate cancer is the most commonly diagnosed cancer and the leading cause of cancer death in Nigerian men. It accounts for approximately 11% of all male cancer cases. Men of African descent — including Nigerians — have a significantly higher lifetime risk of prostate cancer compared to European or Asian men.</p>
<p>Despite this, the majority of Nigerian men with prostate cancer are diagnosed at stage III or IV, when treatment options are limited and cure is less likely. This does not have to be the case.</p>

<h2>What Is the Prostate?</h2>
<p>The prostate is a walnut-sized gland that sits below the bladder in men. It produces fluid that nourishes and protects sperm. From the age of 40, most men's prostates begin to enlarge — this is called benign prostatic hyperplasia (BPH) and is not cancer. However, cancer can develop in the prostate, and early detection makes it highly curable.</p>

<h2>What Is PSA?</h2>
<p>PSA (Prostate Specific Antigen) is a protein produced by both normal and cancerous prostate cells. A blood test measures the level of PSA in your blood. A raised PSA can be caused by:</p>
<ul>
<li>Prostate cancer (the most serious cause)</li>
<li>Benign prostatic hyperplasia (BPH) — enlarged but not cancerous</li>
<li>Prostatitis (prostate inflammation or infection)</li>
<li>Recent ejaculation, vigorous cycling, or digital rectal examination</li>
</ul>

<h2>At What Age Should Nigerian Men Start Testing?</h2>
<p>Nigerian urologists generally recommend:</p>
<ul>
<li><strong>Age 40:</strong> Men with a first-degree relative (father, brother) who had prostate cancer</li>
<li><strong>Age 45:</strong> All other Nigerian men, as part of annual health screening</li>
<li><strong>Annually thereafter</strong> until age 70, or as directed by a doctor</li>
</ul>
<p>The reason to start earlier than in Europe or America is that Nigerian men develop prostate cancer earlier and with a more aggressive form of the disease.</p>

<h2>Understanding Your PSA Result</h2>
<ul>
<li><strong>Below 2.5 ng/mL:</strong> Normal for men under 50</li>
<li><strong>Below 4.0 ng/mL:</strong> Generally normal for most men</li>
<li><strong>4.0–10.0 ng/mL:</strong> The "grey zone" — further investigation needed</li>
<li><strong>Above 10.0 ng/mL:</strong> High — strong likelihood of prostate cancer; urgent urology referral</li>
</ul>

<h2>Book Your PSA Test Today</h2>
<p>PSA testing at Caris Medical Lab costs ₦8,500 and results are available same day. It requires a simple blood draw and takes under five minutes. If you are 40 or above and have not been tested, today is the day to change that.</p>
    `,
  },
  {
    slug: "fertility-testing-for-nigerian-couples",
    title: "What to Expect from Fertility Testing as a Nigerian Couple",
    excerpt:
      "Infertility affects 1 in 4 Nigerian couples. If you have been trying for over a year, here is a practical guide to what fertility testing involves and what to expect.",
    category: "Women's Health",
    categorySlug: "womens-health",
    author: nurseAdaeze,
    date: "November 5, 2023",
    readTime: "7 min read",
    views: "2.3k",
    image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=800&h=450&fit=crop&q=80",
    tags: ["Fertility", "Infertility", "Nigeria", "Women's Health", "Men's Health"],
    content: `
<h2>Infertility in Nigeria: Breaking the Silence</h2>
<p>Infertility — defined as failure to conceive after 12 months of regular, unprotected intercourse — affects approximately 25–30% of Nigerian couples. Despite its prevalence, it remains heavily stigmatised, with immense pressure placed on women even when the issue lies with the man.</p>
<p>The truth is that in approximately 40–50% of infertile couples, a male factor is involved. Fertility testing should therefore always involve both partners from the beginning.</p>

<h2>When Should You Start Testing?</h2>
<ul>
<li>After 12 months of trying if you are under 35</li>
<li>After 6 months if you are 35 or older</li>
<li>Immediately if you have a known risk factor: irregular periods, previous STIs, history of PID, varicocele, undescended testis, or endometriosis</li>
</ul>

<h2>Testing for Women</h2>
<h3>Hormonal Panel (Day 2–4 of cycle)</h3>
<p>FSH and LH assess pituitary function and ovarian stimulation. Oestradiol (E2) confirms the hormones are working together correctly. An elevated FSH on Day 3 suggests reduced ovarian reserve.</p>
<h3>Progesterone (Day 21)</h3>
<p>Measured on Day 21 of a 28-day cycle, a level above 30 nmol/L confirms ovulation occurred that cycle. A low progesterone level suggests anovulation — not ovulating.</p>
<h3>AMH (Anti-Müllerian Hormone)</h3>
<p>AMH reflects the remaining egg supply (ovarian reserve). It can be measured at any point in the cycle. Low AMH suggests fewer eggs remaining; very high AMH is associated with PCOS. This test is now available at Caris Medical Lab.</p>
<h3>Prolactin</h3>
<p>Elevated prolactin prevents ovulation and is a common, treatable cause of infertility.</p>

<h2>Testing for Men</h2>
<h3>Semen Analysis</h3>
<p>This is the cornerstone of male fertility assessment and should always be the first test performed. It evaluates:</p>
<ul>
<li>Sperm concentration (count per mL)</li>
<li>Total motility (percentage of sperm moving)</li>
<li>Progressive motility (sperm swimming in a straight line)</li>
<li>Morphology (percentage of normal-shaped sperm)</li>
<li>Volume and pH of the ejaculate</li>
</ul>
<p>At Caris Medical Lab, semen analysis follows WHO 2021 reference criteria. Results are available in 2–4 hours.</p>

<h2>What Abnormal Results Mean</h2>
<p>Abnormal fertility test results do not mean you cannot have children — they mean there is something to investigate further. Many causes of abnormal results are treatable:</p>
<ul>
<li>PCOS causing irregular cycles — managed with lifestyle changes and medication</li>
<li>Elevated prolactin — treated with medication (cabergoline)</li>
<li>Low sperm motility — may improve with lifestyle, supplements, or treatment of infections</li>
<li>Reduced ovarian reserve — can sometimes be addressed with fertility medications or IVF</li>
</ul>

<h2>A Note on Emotional Support</h2>
<p>Fertility testing can be emotionally challenging. At Caris Medical Lab, we treat every couple with sensitivity and complete confidentiality. Our staff are trained to discuss results in a compassionate, non-judgmental manner.</p>

<h2>Book Your Fertility Panel</h2>
<p>Both the female hormonal panel and male semen analysis are available at Caris Medical Lab. Message us on WhatsApp to book — we will advise you on cycle timing and preparation for the most accurate results.</p>
    `,
  },
  {
    slug: "antenatal-blood-tests-pregnancy-nigeria",
    title: "Antenatal Blood Tests: What Every Pregnant Nigerian Woman Should Know",
    excerpt:
      "A healthy pregnancy starts with the right tests. Here are all the blood tests recommended for pregnant women in Nigeria — and why each one matters.",
    category: "Women's Health",
    categorySlug: "womens-health",
    author: drAmara,
    date: "October 20, 2023",
    readTime: "6 min read",
    views: "1.9k",
    image: "https://images.unsplash.com/photo-1590377797344-0de82cdff08e?w=800&h=450&fit=crop&q=80",
    tags: ["Antenatal", "Pregnancy", "Women's Health", "Nigeria"],
    content: `
<h2>Why Antenatal Testing Matters</h2>
<p>Nigeria has one of the highest maternal mortality rates in the world. Many of these deaths are preventable with proper antenatal care, which begins with comprehensive blood testing at the first booking appointment.</p>
<p>These tests protect both mother and baby — detecting conditions that can be treated during pregnancy to prevent harm to either.</p>

<h2>The Booking Antenatal Panel</h2>
<p>These tests are recommended at your first antenatal visit, ideally in the first trimester (before 12 weeks):</p>

<h3>1. Blood Group and Rhesus Factor</h3>
<p>Your blood group (A, B, AB, or O) and Rhesus factor (positive or negative) are essential to know in case you need a blood transfusion. Critically, if you are Rhesus-negative and your baby is Rhesus-positive, a condition called Rhesus incompatibility can develop in subsequent pregnancies, causing the mother's immune system to attack the baby's blood cells. This is prevented by an injection of anti-D immunoglobulin — but only if you know your Rhesus status.</p>

<h3>2. Full Blood Count (FBC)</h3>
<p>Anaemia (low haemoglobin) is extremely common in pregnant Nigerian women — studies suggest over 60% of pregnant women in Nigeria have some degree of anaemia. Untreated anaemia increases the risk of preterm birth, low birth weight, and maternal complications. Iron and folic acid supplementation can correct anaemia safely during pregnancy.</p>

<h3>3. HIV Test</h3>
<p>All pregnant women should be offered HIV testing at booking. Mother-to-child transmission (MTCT) of HIV is now almost completely preventable with antiretroviral therapy (ART) during pregnancy and breastfeeding. An untested mother cannot access these life-saving interventions.</p>

<h3>4. Hepatitis B Surface Antigen (HBsAg)</h3>
<p>If a mother is hepatitis B positive, her baby can receive hepatitis B immunoglobulin and vaccine at birth — dramatically reducing the risk of the baby becoming chronically infected. This intervention is effective in over 90% of cases but only works if the mother's status is known before delivery.</p>

<h3>5. VDRL (Syphilis Screening)</h3>
<p>Untreated syphilis in pregnancy causes miscarriage, stillbirth, and congenital syphilis — a devastating condition causing blindness, deafness, bone deformities, and death in newborns. Syphilis is easily cured with a single penicillin injection. Testing during pregnancy is one of the most cost-effective interventions in obstetric care.</p>

<h3>6. Urine Microscopy, Culture and Sensitivity (MCS)</h3>
<p>Urinary tract infections are more common in pregnancy and can ascend to cause kidney infections (pyelonephritis) and trigger preterm labour. Many UTIs in pregnancy are "silent" with no symptoms. Urine culture at booking identifies and allows treatment of these hidden infections.</p>

<h3>7. Gestational Diabetes Screening (OGTT)</h3>
<p>The Oral Glucose Tolerance Test (OGTT) is performed between weeks 24–28 of pregnancy in women with risk factors (overweight, family history of diabetes, previous large baby, previous gestational diabetes). Undetected gestational diabetes increases the risk of complications for both mother and baby, including macrosomia (a very large baby) and difficult delivery.</p>

<h2>Complete Your Antenatal Panel at Caris Medical Lab</h2>
<p>We offer the complete booking antenatal panel at a bundled price. Results are available same day. Message us on WhatsApp to book — we will prepare your sample tubes and have you in and out in under 30 minutes.</p>
    `,
  },
];

export const blogCategories = [
  { name: "Health Tips", slug: "health-tips", count: 6 },
  { name: "Lab Tests Explained", slug: "lab-tests-explained", count: 1 },
  { name: "Diseases & Prevention", slug: "diseases-prevention", count: 5 },
  { name: "Women's Health", slug: "womens-health", count: 4 },
  { name: "Men's Health", slug: "mens-health", count: 1 },
  { name: "All Articles", slug: "all", count: 15 },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, category: string): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== slug && p.category === category)
    .slice(0, 3);
}
