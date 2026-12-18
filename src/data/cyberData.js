export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'what-is-ml', label: 'What is ML' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'applications', label: 'Applications' },
  { id: 'demo', label: 'Live Demo' },
  { id: 'techniques', label: 'Techniques' },
  { id: 'benefits-challenges', label: 'Benefits & Risks' },
  { id: 'real-world', label: 'Real-World' },
  { id: 'conclusion', label: 'Conclusion' },
];

export const WHAT_IS_ML_PILLARS = [
  {
    id: 'analyze',
    title: 'Analyzes Massive Data',
    summary:
      'Ingests millions of network packets, login logs, and endpoint events every second without human fatigue.',
    metric: '10M+ events/sec',
    accent: 'cyan',
  },
  {
    id: 'patterns',
    title: 'Identifies Hidden Patterns',
    summary:
      'Learns normal user and system baselines to spot subtle attack signatures invisible to static rules.',
    metric: 'Multi-feature correlation',
    accent: 'blue',
  },
  {
    id: 'unusual',
    title: 'Detects Unusual Activities',
    summary:
      'Flags zero-day exploits, strange IP logins, and abnormal data spikes before damage spreads.',
    metric: 'Zero-day readiness',
    accent: 'purple',
  },
  {
    id: 'prevent',
    title: 'Prevents Cyberattacks',
    summary:
      'Triggers instant alerts, isolates compromised accounts, and blocks malicious payloads automatically.',
    metric: '< 50ms response',
    accent: 'emerald',
  },
];

export const PIPELINE_STEPS = [
  {
    step: 1,
    id: 'collection',
    title: 'Data Collection',
    shortDesc: 'Streams telemetry from firewalls, endpoints, cloud APIs, and user logins.',
    detail:
      'Security sensors gather raw network packets, authentication logs, email headers, and file hashes in real time.',
    samplePayload: {
      source: 'auth-gateway-eu1',
      ip: '185.220.101.42',
      failed_attempts: 9,
      transfer_mb: 14.2,
    },
    accent: '#00f0ff',
  },
  {
    step: 2,
    id: 'analysis',
    title: 'Data Analysis',
    shortDesc: 'Cleans noisy logs and extracts numerical security features.',
    detail:
      'Raw events are normalized into structured vectors: login velocity, geo-distance, packet entropy, and byte volume.',
    samplePayload: {
      geo_anomaly: 0.91,
      velocity_zscore: 4.3,
      known_tor_exit: true,
    },
    accent: '#3b82f6',
  },
  {
    step: 3,
    id: 'pattern',
    title: 'Pattern Recognition',
    shortDesc: 'ML models compare live behavior against learned threat and baseline patterns.',
    detail:
      'Trained classifiers and clustering engines evaluate how closely the activity matches known attacks or baseline drift.',
    samplePayload: {
      cluster: 'credential_stuffing_v4',
      baseline_deviation: '+412%',
    },
    accent: '#8b5cf6',
  },
  {
    step: 4,
    id: 'detection',
    title: 'Threat Detection',
    shortDesc: 'Assigns a risk score, threat category, and confidence rating.',
    detail:
      'When combined anomaly and classifier scores cross the threshold, the event is flagged as a high-confidence threat.',
    samplePayload: {
      classification: 'Brute-Force Attempt',
      risk_score: 92,
      confidence: '97.8%',
    },
    accent: '#f59e0b',
  },
  {
    step: 5,
    id: 'response',
    title: 'Automated Response',
    shortDesc: 'Neutralizes the threat instantly and alerts security analysts.',
    detail:
      'SOAR playbooks revoke active tokens, block the offending IP at the edge, and log forensic evidence for review.',
    samplePayload: {
      action: 'IP_QUARANTINED + MFA_ENFORCED',
      latency_ms: 18,
    },
    accent: '#10b981',
  },
];

export const ML_APPLICATIONS = [
  {
    id: 'malware',
    title: 'Malware Detection',
    shortDesc: 'Identifies polymorphic ransomware and trojans by analyzing file structure and execution behavior.',
    signal: 'Opcode sequences, API call graphs & entropy',
    stat: '99.4% catch rate',
    accent: 'cyan',
  },
  {
    id: 'phishing',
    title: 'Phishing Email Detection',
    shortDesc: 'Inspects sender reputation, spoofed domains, and urgent language cues using NLP models.',
    signal: 'URL lexical traits, SPF/DKIM & NLP intent',
    stat: 'Blocks 99.9% spoofs',
    accent: 'blue',
  },
  {
    id: 'intrusion',
    title: 'Network Intrusion Detection',
    shortDesc: 'Monitors live traffic flows to catch port scans, DDoS floods, and lateral movement.',
    signal: 'Packet timing, flow volume & protocol anomalies',
    stat: 'Sub-second triage',
    accent: 'purple',
  },
  {
    id: 'fraud',
    title: 'Fraud Detection',
    shortDesc: 'Scores payment transactions in milliseconds to stop stolen cards and account takeovers.',
    signal: 'Device fingerprint, spend velocity & merchant risk',
    stat: '< 25ms scoring',
    accent: 'emerald',
  },
  {
    id: 'spam',
    title: 'Spam Detection',
    shortDesc: 'Filters automated bulk campaigns and malicious attachments before reaching user inboxes.',
    signal: 'Token frequency, image hashes & sender clusters',
    stat: '99.7% precision',
    accent: 'amber',
  },
  {
    id: 'uba',
    title: 'User Behaviour Analysis',
    shortDesc: 'Builds dynamic user baselines to detect compromised credentials and insider threats.',
    signal: 'Login hours, keystroke cadence & file access spikes',
    stat: '3.8x faster containment',
    accent: 'rose',
  },
];

export const ML_TECHNIQUES = [
  {
    id: 'supervised',
    title: 'Supervised Learning',
    tag: 'Labeled Data',
    summary:
      'Trains on historical examples labeled "safe" or "malicious" to classify new threats accurately.',
    example: 'Classifying incoming emails as Phishing vs. Legitimate using millions of verified past messages.',
    algorithms: ['Random Forest', 'XGBoost', 'SVM'],
    accent: 'cyan',
  },
  {
    id: 'unsupervised',
    title: 'Unsupervised Learning',
    tag: 'Unlabeled Discovery',
    summary:
      'Discovers hidden groupings and structural outliers in raw security data without prior attack labels.',
    example: 'Grouping thousands of infected IoT devices exhibiting synchronized botnet traffic.',
    algorithms: ['K-Means', 'DBSCAN', 'PCA'],
    accent: 'blue',
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    tag: 'Neural Networks',
    summary:
      'Uses multi-layer neural networks to extract complex representations from binaries, URLs, and packets.',
    example: 'Detecting obfuscated zero-day malware variants by inspecting raw byte patterns.',
    algorithms: ['CNN', 'LSTM / Transformers', 'Autoencoders'],
    accent: 'purple',
  },
  {
    id: 'anomaly',
    title: 'Anomaly Detection',
    tag: 'Baseline Deviation',
    summary:
      'Models what "normal" looks like for each user or server and flags sudden statistical deviations.',
    example: 'Alerting when a marketing account downloads 15 GB of database backups at 3:00 AM.',
    algorithms: ['Isolation Forest', 'One-Class SVM', 'Z-Score Drift'],
    accent: 'emerald',
  },
];

export const BENEFITS_LIST = [
  {
    title: 'Faster Threat Detection',
    desc: 'Pinpoints active attacks in milliseconds instead of days or weeks of manual log hunting.',
    impact: 96,
  },
  {
    title: 'Real-Time Monitoring',
    desc: 'Continuously inspects cloud, endpoint, and network telemetry 24/7 without blind spots.',
    impact: 98,
  },
  {
    title: 'Automated Security',
    desc: 'Executes instant containment actions—like isolating hosts—while analysts focus on strategy.',
    impact: 91,
  },
  {
    title: 'Improved Accuracy',
    desc: 'Correlates dozens of weak signals together to slash missed detections over static signatures.',
    impact: 94,
  },
  {
    title: 'Predictive Threat Analysis',
    desc: 'Forecasts emerging attack vectors and vulnerable assets before adversaries strike.',
    impact: 88,
  },
];

export const CHALLENGES_LIST = [
  {
    title: 'Data Privacy',
    desc: 'Training models on logs and user behavior requires strict anonymization and compliance safeguards.',
    severity: 82,
  },
  {
    title: 'False Positives',
    desc: 'Overly sensitive thresholds can flag legitimate spikes and overwhelm security teams with alerts.',
    severity: 76,
  },
  {
    title: 'High Computational Requirements',
    desc: 'Deep learning inference at wire speed demands specialized GPUs, memory, and tuned pipelines.',
    severity: 79,
  },
  {
    title: 'Adversarial Attacks',
    desc: 'Attackers craft subtle inputs or poison training data to deliberately fool ML classifiers.',
    severity: 85,
  },
];

export const REAL_WORLD_DOMAINS = [
  {
    id: 'banking',
    title: 'Banking Security',
    challenge: 'Real-time payment fraud and automated account takeover attempts across millions of transactions.',
    solution: 'Ensemble risk models evaluate device telemetry, merchant history, and spend velocity before approval.',
    metricLabel: 'Fraud Loss Reduction',
    metricValue: '68%',
    accent: 'cyan',
  },
  {
    id: 'email',
    title: 'Email Protection',
    challenge: 'Targeted spear-phishing, business email compromise (BEC), and zero-day malicious attachments.',
    solution: 'Transformer NLP models analyze writing tone, domain age, and hidden link redirects in real time.',
    metricLabel: 'Phishing Blocked',
    metricValue: '99.9%',
    accent: 'blue',
  },
  {
    id: 'cloud',
    title: 'Cloud Security',
    challenge: 'Misconfigured APIs, cryptojacking containers, and unauthorized IAM privilege escalations.',
    solution: 'Behavioral baselines track container workloads and API call graphs across multi-cloud environments.',
    metricLabel: 'Mean Time to Detect',
    metricValue: '< 30s',
    accent: 'purple',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Networks',
    challenge: 'Encrypted lateral movement and stealthy command-and-control beacons hiding inside normal traffic.',
    solution: 'Network Detection & Response (NDR) inspects TLS metadata and packet timing without breaking privacy.',
    metricLabel: 'Visibility Coverage',
    metricValue: '100%',
    accent: 'emerald',
  },
  {
    id: 'identity',
    title: 'Identity Protection',
    challenge: 'Stolen credentials, MFA fatigue attacks, and impossible-travel remote logins.',
    solution: 'Adaptive authentication scores IP reputation, location jump, and login cadence to trigger step-up MFA.',
    metricLabel: 'Account Takeover Drop',
    metricValue: '92%',
    accent: 'amber',
  },
];
