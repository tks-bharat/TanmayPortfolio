export const PERSONAL_INFO = {
  name: "Tanmay Kumar Shrivastava",
  shortName: "Tanmay",
  degree: "Bachelor of Technology (B.Tech) in Data Science and Artificial Intelligence",
  institution: "Indian Institute of Technology Bhilai (IIT Bhilai)",
  academicDates: "2022 – May 2026",
  degreeConferred: "October 24, 2026",
  title: "AI Safety, NLP & Quantitative Research · IIT Bhilai",
  location: "Bhilai, Chhattisgarh, India",
  email: "tanmayku@iitbhilai.ac.in",
  phone: "+91-8851008938",
  linkedin: "https://www.linkedin.com/in/tanmay-kumar-shrivastava",
  github: "https://github.com/Tanmay-IITDSAI",
  orcid: "https://orcid.org/0009-0009-2882-0186",
};

export const EDUCATION = [
  {
    program: "Bachelor of Technology (B.Tech) in Data Science and Artificial Intelligence",
    institution: "Indian Institute of Technology Bhilai (IIT Bhilai)",
    location: "Chhattisgarh, India",
    period: "2022 – May 2026",
    note: "Degree Conferred: October 24, 2026 · Sole Annual Recipient, P. K. Jain Memorial Award",
  },
  {
    program: "Senior Secondary School (Class XII)",
    institution: "Delhi Public School Mathura Road",
    location: "New Delhi, India",
    period: "2020 – 2022",
    note: "JEE Advanced 2022 · AIR 4936",
  },
  {
    program: "Secondary School (Class X)",
    institution: "Delhi Public School Indirapuram",
    location: "Uttar Pradesh, India",
    period: "2020",
    note: "Foundation in Mathematics & Sciences",
  },
];

export const RESEARCH_AFFILIATION = {
  lab: "MATRA Lab, IIT Bhilai",
  timeline: "Aug 2025 – Jun 2026: Student Researcher · Jun 2026 – Present: Independent Researcher",
  supervisor: "Dr. Rajesh Kumar Mundotiya",
  courseCuration: {
    title: "Institute Course Curation — ‘AI/ML Safety’",
    detail: "Curated the syllabus for a new institute course titled ‘AI/ML Safety’ at IIT Bhilai.",
  },
};

export interface PublicationItem {
  id: string;
  status: string;
  venue: string;
  date: string;
  title: string;
  authors: string;
  highlight: string;
  abstract: string;
  doiOrId?: string;
  link?: string;
  tags: string[];
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "pakdd-2026",
    status: "Peer-Reviewed · Presented in Hong Kong",
    venue: "PAKDD 2026 · Springer LNCS 16600, pp. 590–602",
    date: "2026",
    title: "Disentangling Style and Semantics for Calendar-Driven Text Generation: A Knowledge Graph-Guided Activation Steering Approach",
    authors: "T. K. Shrivastava & A. Bajpai (equal contribution), R. K. Mundotiya",
    highlight: "0.90 → 0.35 entity hallucination reduction",
    abstract:
      "Presented in person in Hong Kong. Reduced entity hallucination rates from 0.90 to 0.35 in ablations using Knowledge Graph-guided activation steering while rigorously reporting null stylometric-shift results.",
    doiOrId: "DOI: 10.1007/978-981-92-1468-6_42",
    link: "https://link.springer.com/chapter/10.1007/978-981-92-1468-6_42",
    tags: ["LLMs", "Knowledge Graphs", "Activation Steering", "Disentanglement"],
  },
  {
    id: "eacl-2027-demo",
    status: "Sole Author · Accepted",
    venue: "EACL 2027 · System Demonstrations Track",
    date: "2027",
    title: "Persuasion Dynamics Workbench",
    authors: "T. K. Shrivastava",
    highlight: "150 multi-agent debates · 900 turns",
    abstract:
      "Open-source framework modeling stance shifts, concession trajectories, and rhetorical signals across 150 multi-agent LLM debates (900 turns), with turn-level stance probes and reproducible telemetry.",
    link: "https://github.com/Tanmay-IITDSAI/Belief-Debate-Analyzer",
    tags: ["Multi-Agent LLMs", "Persuasion", "NLP Probing", "Open Source"],
  },
  {
    id: "ieee-tkde",
    status: "First Author · Under Review",
    venue: "IEEE Transactions on Knowledge and Data Engineering (TKDE) Preprint",
    date: "2026",
    title: "Knowledge-Graph-Gated Defactualization for Style-Controllable and Fact-Preserving Generation in Agentic Conversational AI",
    authors: "T. K. Shrivastava, D. R. Nandu, R. K. Mundotiya",
    highlight: "6 LLaMA models · 1,200 generations · 0 placeholder leakage",
    abstract:
      "Introduced the Defactualize-Steer-Rehydrate (DSR) framework gating factual entities behind typed placeholders during inference-time activation steering. Evaluated across 6 LLaMA models and 1,200 generations with zero placeholder leakage.",
    doiOrId: "arXiv:2608.20393",
    link: "https://arxiv.org/abs/2608.20393",
    tags: ["Agentic AI", "Knowledge Engineering", "Activation Steering", "Zero Leakage"],
  },
  {
    id: "dc-grpo-tmlr",
    status: "Co-Lead · Under Review",
    venue: "Transactions on Machine Learning Research (TMLR) · Under Review",
    date: "2026",
    title: "The Weight of Consensus: An Empirical Study of Direction-Uncertainty-Conditioned GRPO under Reliable and Unreliable Rewards",
    authors: "Co-led with MATRA Lab, IIT Bhilai · DC-GRPO",
    highlight: "GRPO parity on XSum (+0.0000) · 16/28 runs caught by integrity audit",
    abstract:
      "DC-GRPO scales each GRPO sample's advantage by how much its group agrees with it, using similarity-sensitive entropy (S3E). Tested on English→Tibetan (500 pairs, Qwen2.5-3B) with an XSum control. It matches GRPO on a valid reward, with 2–3% overhead and no measurable alignment tax. We show why: the weights are near-constant, which under Adam acts like a small KL change. We also contribute a reward-validity gate (COMET-22 ranks outputs above wrong text only 0.61 of the time) and a run-integrity audit that found 16 of 28 runs silently reset by a checkpoint-resume defect.",
    doiOrId: "Qwen2.5-3B · LoRA · GRPO · S3E · LaBSE",
    link: "https://tks-bharat.github.io/DC-GRPO/",
    tags: ["DC-GRPO", "Reinforcement Learning", "Low-Resource MT", "Reward Validity", "Run Integrity"],
  },
  {
    id: "iitd-aamas-posters",
    status: "Under Review · AAMAS 2027 Workshops & Amazon Trusted AI Symposium 2027",
    venue: "Workshop Posters · Yardi School of AI, IIT Delhi",
    date: "2026",
    title: "Who Gets a Voice? Contestable Standing in Agent Societies & Causal Liability Maps for Autonomous Agent Collectives",
    authors: "T. K. Shrivastava (with A. Kansal)",
    highlight: "Dual workshop posters · Multi-agent governance",
    abstract:
      "Twin research posters presented at the Yardi School of AI, IIT Delhi (2026). Now under review at AAMAS 2027 Workshops and the non-archival Amazon Trusted AI Symposium 2027. The work formalizes contestable standing and causal accountability graphs across autonomous multi-agent collectives.",
    doiOrId: "Yardi School of AI, IIT Delhi · AAMAS 2027 Workshops & Trusted AI Symposium 2027 Submissions",
    tags: ["Agent Societies", "AI Governance", "Causal Liability", "AAMAS 2027 Workshops", "Trusted AI 2027"],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  category: "quant" | "engineering" | "externship";
  metric?: string;
  description: string;
  highlights: string[];
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Quantitative Research Consultant",
    company: "WorldQuant BRAIN · Remote",
    period: "Jun 2025 – Present",
    category: "quant",
    metric: "Top 20% IQC · #116 Global DCC",
    description:
      "Formulating systematic market-neutral alpha signals and mentoring emerging quantitative researchers across the global BRAIN network.",
    highlights: [
      "Global top 20% in Stage 1 of the International Quant Championship (part of WorldQuant's Guinness World Records™-setting competition of 73,436 participants); invited to the June 2026 Mumbai WQC National Finals.",
      "Ranked #116 globally in WorldQuant's Data Creation Challenge; mentored 10 juniors to consultant qualification (2 in global top 1,500).",
    ],
  },
  {
    role: "Financial Research Associate Intern",
    company: "PredictRAM (Params Data Provider Pvt Ltd)",
    period: "Jan 2026 – May 2026",
    category: "quant",
    metric: "9.25/10 #1 Rank · 2.202 Sharpe",
    description:
      "Authored institutional-grade SEBI-compliant equity and macroeconomic research alongside algorithmic regime-detection modeling.",
    highlights: [
      "Ranked #1 on the combined analyst leaderboard (9.25/10 score) across 20 SEBI-compliant equity/macro research reports.",
      "Placed #12 in the firm's quant challenge by building a real-time market regime detection system across 20 years of OHLCV data (2.202 Sharpe ratio, 56.1% alpha, 124.6% return).",
    ],
  },
  {
    role: "Software & OCR Engineering Intern",
    company: "Mega Forte Pte Ltd (Singapore) · Remote",
    period: "Oct 2025 – Dec 2025",
    category: "engineering",
    metric: "~90% Accuracy vs. ~60% Baseline · A Grade",
    description:
      "Engineered robust OCR and automated exam grading pipelines aligned with national examination standards.",
    highlights: [
      "Built TanmayOCR (~90% accuracy vs. ~60% baseline) around Chandra OCR for the INTEMASS AI exam grading platform, adding automated anomaly checks for sideways and blank pages (earned an A grade).",
      "Developed point-based automated essay scoring workflows with auditable rubric alignment.",
    ],
  },
  {
    role: "STEM Education Mentor",
    company: "SPSTI (Society for Promotion of Science & Technology in India)",
    period: "Jun 2024",
    category: "engineering",
    metric: "Teaching Excellence Memento",
    description:
      "Delivered intensive mathematics and foundational programming instruction to secondary students in Haryana.",
    highlights: [
      "Taught math and introductory Python to Class IX–X students.",
      "Earned a teaching excellence memento and anchored the closing ceremony before the District Magistrate.",
    ],
  },
  {
    role: "India Space Tech Intern",
    company: "India Space Lab (Supported by ISRO, NASA, JAXA, UN-GGIM)",
    period: "Jun 2025 – Jul 2025",
    category: "engineering",
    metric: "ESP32 Edge IoT",
    description:
      "Developed an ESP32 microcontroller IoT device integrating a TFT display, HTTPS RESTful APIs, and Arduino IDE/Wokwi simulation.",
    highlights: [
      "Built resilient JSON parsing and real-time edge rendering on constrained microcontroller hardware.",
    ],
  },
  {
    role: "Business Analyst Trainee",
    company: "Finlatics Enabling Insights (Fincrux Technologies LLP)",
    period: "Oct 2023 – Nov 2023",
    category: "quant",
    metric: "1M+ Data Points Analyzed",
    description:
      "Conducted large-scale exploratory analytics across 1M+ records using Excel and Power BI to guide product positioning.",
    highlights: [
      "Awarded Letter of Recommendation and Certificate of Qualification.",
    ],
  },
];

export const EXTERNSHIPS: ExperienceItem[] = [
  {
    role: "Deal Sourcing & Startup Analysis Extern",
    company: "Mangusta Capital (via Extern)",
    period: "Jan 2026 – Apr 2026",
    category: "externship",
    metric: "Vertical AI Due Diligence",
    description:
      "Conducted deep-dive research on AI startups, analyzing technical moats, market structure, and competitive dynamics for VC investment memos.",
    highlights: [
      "Authored synthesis briefings supporting venture capital deal sourcing.",
    ],
  },
];

export interface ProjectItem {
  id: string;
  track: "research" | "applied";
  title: string;
  category: string;
  period: string;
  metric: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string;
  impact: string;
  link: string;
  isPrivate: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "sacas",
    track: "research",
    title: "SACAS: Semantic Graph-Conditioned Risk-Aware Activation Steering",
    category: "Independent Research · Mechanistic Interpretability",
    period: "2026",
    metric: "1.000 Relational F1 at 41% Coverage",
    description:
      "Sole researcher designing semantic graph-conditioned, risk-aware inference-time steering on Llama-3.1-8B-Instruct—achieving 1.000 relational F1 at 41% coverage vs. 0.411 full-set F1.",
    problem:
      "Unconditional activation steering degrades factual precision on high-risk relational prompts.",
    solution:
      "Conditioned steering interventions on structured semantic risk estimates derived from local knowledge graphs prior to residual-stream perturbation.",
    technologies: "PyTorch, Llama-3.1-8B-Instruct, Activation Steering, Knowledge Graphs, Selective Prediction",
    impact: "1.000 relational F1 at 41% selective coverage vs. 0.411 full-set baseline.",
    link: "https://github.com/Tanmay-IITDSAI",
    isPrivate: false,
  },
  {
    id: "persuasion-dynamics",
    track: "research",
    title: "Persuasion Dynamics Workbench",
    category: "Independent Research · EACL 2027 System Demonstrations (Accepted)",
    period: "2026",
    metric: "150 Multi-Agent Debates · 900 Turns",
    description:
      "Sole-authored open-source framework modeling stance shifts, concession trajectories, and rhetorical signals across 150 multi-agent LLM debates (900 turns); accepted to the EACL 2027 System Demonstrations Track.",
    problem:
      "Lack of reproducible instrumentation to measure persuasion, capitulation, and rhetorical drift across multi-turn LLM debates.",
    solution:
      "Built an extensible debate harness with turn-level stance probes, rhetorical feature extraction, and reproducible multi-agent telemetry.",
    technologies: "Python, Multi-Agent LLMs, NLP Probing, Rhetorical Modeling, Open-Source Workbench",
    impact: "900 structured debate turns across 150 paired runs; accepted to EACL 2027 System Demonstrations.",
    link: "https://github.com/Tanmay-IITDSAI/Belief-Debate-Analyzer",
    isPrivate: false,
  },
  {
    id: "news-visualization",
    track: "research",
    title: "Broadcast News Repetition Analysis",
    category: "Independent Research · DS250 Lead",
    period: "2024",
    metric: "1,536 Transcripts · 512 Days",
    description:
      "Analyzed 1,536 Euronews transcripts across 512 days; diagnosed metric saturation in clips/mfaq (~98.5% similarity) vs. all-MiniLM-L6-v2 (58–67%) and demonstrated lemmatization vs. stemming sensitivity.",
    problem:
      "Dense embedding models can mask meaningful textual variation through embedding-space anisotropy and metric saturation.",
    solution:
      "Evaluated clips/mfaq alongside all-MiniLM-L6-v2 across 512 days of broadcast bulletins and benchmarked lexical normalization pipelines.",
    technologies: "Python, all-MiniLM-L6-v2, clips/mfaq, Hugging Face Transformers, Pandas, Seaborn",
    impact: "Exposed ~98.5% similarity saturation failure mode and quantified preprocessing sensitivity.",
    link: "https://github.com/shivamlth27/Analysis-of-Daily-News-Bulletin",
    isPrivate: false,
  },
  {
    id: "writing-helper",
    track: "applied",
    title: "Intelligent Helper in Writing Problems",
    category: "NLP · Retrieval & Reranking",
    period: "Nov 2024",
    metric: "Rewriter–Retriever–Reranker Pipeline",
    description:
      "Curated homework problem recommendation system using a Rewriter–Retriever–Reranker NLP pipeline with GPT-2, T5, FLAN-T5, FAISS, and ms-marco-MiniLM-L-6-v2.",
    problem: "Students struggling to map informal homework queries to structured practice problems.",
    solution: "Combined seq2seq query rewriting, dense FAISS indexing, and cross-encoder reranking.",
    technologies: "Python, GPT-2, T5, FLAN-T5, FAISS, PyTorch, ms-marco-MiniLM-L-6-v2",
    impact: "Accurate domain-specific science question retrieval across the SciQ corpus.",
    link: "https://github.com/Tanmay-IITDSAI/Retreiver-Reranker-Intelligent-HW-Prob",
    isPrivate: false,
  },
  {
    id: "asl-recognition",
    track: "applied",
    title: "American Sign Language Recognition CNN",
    category: "Computer Vision · Accessibility",
    period: "Nov 2024",
    metric: "94% Accuracy · 95% Macro-F1",
    description:
      "3-block Sequential CNN classifying 36 ASL gestures (A–Z, 0–9) with EarlyStopping and ReduceLROnPlateau, achieving 94% accuracy and 95% macro-averaged F1.",
    problem: "Accessible, low-overhead gesture classification across 36 alphanumeric ASL classes.",
    solution: "Regularized multi-block CNN with adaptive learning-rate scheduling and dropout.",
    technologies: "Python, TensorFlow, Keras, OpenCV, NumPy, Pandas",
    impact: "94% test accuracy and 95% macro-F1 across 36 sign classes.",
    link: "https://github.com/Tanmay-IITDSAI",
    isPrivate: false,
  },
  {
    id: "xray-prediction",
    track: "applied",
    title: "33GB Chest X-Ray Disease Prediction",
    category: "Medical AI · Distributed ML",
    period: "Mar 2024",
    metric: "≥95% Accuracy · <5ms Latency",
    description:
      "Classified 84,818 chest X-ray radiographs across COVID-19 and pneumonia cohorts within 3 hours using PySpark distribution and TensorFlow inference under 5ms.",
    problem: "Processing 33GB of medical imagery with tight training time and low-latency inference targets.",
    solution: "Distributed preprocessing with PySpark paired with optimized TensorFlow/Keras classifiers.",
    technologies: "TensorFlow, Keras, PySpark, scikit-learn, OpenCV",
    impact: "≥95% classification accuracy across 84,818 images with <5ms inference.",
    link: "https://github.com/Tanmay-IITDSAI/X-Ray-Disease-Prediction",
    isPrivate: false,
  },
  {
    id: "highway-watch",
    track: "applied",
    title: "Intelligent Highway Watch (Night-Time)",
    category: "Computer Vision · Traffic Systems",
    period: "Sep 2024",
    metric: "Low-Light ANPR & Violation Logging",
    description:
      "Automated night-time stop-line violation detection and license plate recognition using HSV segmentation, OpenCV, PyTesseract, and MySQL.",
    problem: "Reliable violation detection and plate extraction under low-illumination highway scenes.",
    solution: "Tuned HSV thresholding with OCR extraction backed by structured SQL logging.",
    technologies: "Python, OpenCV, PyTesseract, MySQL Connector, PIL",
    impact: "End-to-end night-time automated enforcement prototype.",
    link: "https://github.com/vedanshbvb/aiml-project",
    isPrivate: false,
  },
  {
    id: "gst-analytics",
    track: "applied",
    title: "GST Analytics Hackathon: Irregular Transaction Detection",
    category: "Tabular ML · Gov. of India Hackathon",
    period: "Oct 2024",
    metric: "Imbalanced Fraud Detection",
    description:
      "Improved detection of irregular GST filings under severe class imbalance using XGBoost, SMOTE oversampling, and PCA feature diagnostics.",
    problem: "Extreme class imbalance degrading recall on anomalous tax filings.",
    solution: "Cost-sensitive XGBoost combined with synthetic minority oversampling and dimensionality reduction.",
    technologies: "XGBoost, SMOTE, PCA, Python, Scikit-learn",
    impact: "Boosted precision-recall balance on irregular tax transaction benchmarks.",
    link: "https://github.com/Tanmay-IITDSAI/GSTAnalyticsHackathon-24",
    isPrivate: false,
  },
  {
    id: "veritaserum",
    track: "applied",
    title: "veri-TA-serum: Deception Mirror AI",
    category: "Agentic Safety · DevPost Hackathon",
    period: "Oct 2024",
    metric: "Auditable Mirror Log",
    description:
      "Multi-agent deception analysis system combining linear probes, symbolic sanity checks, and structured counter-narratives to challenge self-deception.",
    problem: "Identifying ungrounded assumptions and rationalizations in human claim-making.",
    solution: "Blended reasoning probes with adversarial debate agents producing an auditable reflection log.",
    technologies: "Next.js, Genkit, Gemini, GPT-OSS, Tailwind CSS",
    impact: "Auditable Mirror Log for claim verification and epistemic calibration.",
    link: "https://github.com/realGuyCrimson/veritaserum-gptoss",
    isPrivate: false,
  },
];

export const SKILLS = {
  programming: ["Python (Advanced)", "SQL", "C (Basic)", "LaTeX", "Prompt Engineering"],
  ai_ml: [
    "Activation Steering",
    "Knowledge Graphs",
    "Reinforcement Learning (GRPO / LoRA)",
    "Natural Language Processing",
    "Multi-Agent LLM Systems",
    "Hugging Face Transformers",
    "Deep Learning & OpenCV",
  ],
  data_tools: [
    "PyTorch & TRL / PEFT",
    "PySpark",
    "FAISS",
    "NetworkX & Neo4j",
    "Chandra OCR",
    "Power BI & MS Excel",
  ],
  frameworks: [
    "WorldQuant BRAIN",
    "OHLCV Regime Modeling",
    "Next.js",
    "RESTful APIs",
    "Arduino IDE & ESP32",
  ],
};

export const ACHIEVEMENTS = [
  {
    title: "P. K. Jain Memorial Award",
    category: "Institutional",
    highlight: "Sole Annual B.Tech Recipient",
    description:
      "Sole annual B.Tech recipient at IIT Bhilai, presented by Director Prof. (Dr.) Rajiv Prakash for outstanding academic performance and institutional contributions.",
  },
  {
    title: "MeitY Ministerial Nominee & Delegate",
    category: "National Summit",
    highlight: "Bharat Mandapam · Feb 2026",
    description:
      "Nominated and appointed by the Ministry of Electronics and Information Technology (Govt. of India) as a delegate to the India AI Impact Summit at Bharat Mandapam, New Delhi.",
  },
  {
    title: "Amazon ML Summer School (MLSS) 2026",
    category: "Fellowship",
    highlight: "Selected Scholar",
    description:
      "Selected for Amazon's competitive Machine Learning Summer School covering statistical learning, deep generative models, and large-scale RL.",
  },
  {
    title: "BlueDot Impact Technical AI Safety Cohort",
    category: "AI Safety",
    highlight: "2026 Cohort",
    description:
      "Completed the Technical AI Safety fellowship examining mechanistic interpretability, scalable oversight, and alignment failure modes.",
  },
  {
    title: "Theoretical CS Winter School — IISc Bengaluru",
    category: "Research School",
    highlight: "IISc Bengaluru",
    description:
      "Selected participant at the Theoretical Computer Science Winter School hosted by the Indian Institute of Science (IISc), Bengaluru.",
  },
  {
    title: "International Quant Championship & DCC",
    category: "Quantitative Finance",
    highlight: "National Finals · #116 Global DCC",
    description:
      "Global top 20% in Stage 1 of IQC (73,436 participants, Guinness World Records™), invited to the June 2026 Mumbai National Finals; #116 globally in WorldQuant's Data Creation Challenge.",
  },
  {
    title: "JEE Advanced 2022 · National Competitions",
    category: "Competitive",
    highlight: "AIR 4936 · Promptathon 2nd · KIMO 5th",
    description:
      "Secured AIR 4936 in JEE Advanced 2022; 2nd at Promptathon'24; 5th in KIMO Tech-Competition (107/120); National Finalist at IIM Jammu, IIM Raipur, XLRI, VNIT Nagpur, and SIBM Pune.",
  },
];

export const ACADEMIC_SERVICE = [
  {
    role: "Program Committee Member",
    venue: "WSDM 2027 (ACM International Conference on Web Search and Data Mining)",
    detail: "Peer reviewer evaluating submissions across information retrieval, knowledge graphs, and language model systems.",
  },
  {
    role: "Reviewer",
    venue: "Amazon Trusted AI Symposium 2027 (AWS Public Policy & Amazon AGI · New Delhi)",
    detail: "Reviewed 5 submissions for the invitation-only symposium on safe and reliable AI, organized with IIT Delhi.",
  },
];

export const CAMPUS_LEADERSHIP = [
  {
    role: "Founder & Chief Advisor",
    organization: "FinTech Society, IIT Bhilai",
    detail: "Established the institute's quantitative and financial technology society, building active research collaborations with IBITF.",
  },
  {
    role: "Interim TA & Curriculum Advocate",
    organization: "Entrepreneurship and Venture Creation · IIT Bhilai",
    detail: "Served as Interim Teaching Assistant and student advocate leading the initiative to establish Entrepreneurship & Venture Creation as a graded institute course.",
  },
  {
    role: "Long-Standing Mentor",
    organization: "Space Exploration Society, IIT Bhilai",
    detail: "Mentored student rocketry and aerospace initiatives; co-organized the February 2026 Gaganyaan human spaceflight event with ISRO astronaut Capt. Ajit Krishnan.",
  },
];