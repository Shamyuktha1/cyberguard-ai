/**
 * Educational rule-based simulation engine for CYBERGUARD AI.
 * Clearly labeled as a demonstration model—NOT a real security scanner.
 */

export const SAMPLE_ACTIVITIES = [
  {
    id: 'normal-login',
    label: 'Normal login',
    description: 'User signs in from recognized office IP at 10:15 AM with valid MFA.',
    params: {
      activityText: 'Successful SSO login from trusted corporate device (192.168.14.22) at 10:15 AM with MFA verified',
      failedAttempts: 0,
      ipReputation: 'trusted',
      dataTransferMb: 12,
      unusualHour: false,
    },
  },
  {
    id: 'failed-logins',
    label: 'Multiple failed login attempts',
    description: '14 consecutive failed password attempts against admin portal within 90 seconds.',
    params: {
      activityText: '14 rapid failed SSH & admin portal login attempts targeting root account from rotating proxies',
      failedAttempts: 14,
      ipReputation: 'suspicious',
      dataTransferMb: 4,
      unusualHour: true,
    },
  },
  {
    id: 'suspicious-ip',
    label: 'Suspicious IP access',
    description: 'Login initiated from an anonymous Tor exit node flagged in threat intelligence.',
    params: {
      activityText: 'Session request from blacklisted Tor exit node 185.220.101.4 (impossible travel: 6,400 km in 12 mins)',
      failedAttempts: 2,
      ipReputation: 'malicious',
      dataTransferMb: 65,
      unusualHour: true,
    },
  },
  {
    id: 'unusual-transfer',
    label: 'Unusual data transfer',
    description: 'Outbound encrypted archive transfer of 4,850 MB at 02:40 AM from finance DB.',
    params: {
      activityText: 'Unusual outbound data transfer of 4,850 MB encrypted archive from finance-db-01 to external cloud bucket',
      failedAttempts: 0,
      ipReputation: 'unknown',
      dataTransferMb: 4850,
      unusualHour: true,
    },
  },
];

export function analyzeSimulatedActivity(input) {
  const text = (input.activityText || '').toLowerCase();
  const failedAttempts = Number(input.failedAttempts) || 0;
  const dataTransferMb = Number(input.dataTransferMb) || 0;
  const ipRep = input.ipReputation || 'trusted';
  const unusualHour = Boolean(input.unusualHour);

  let score = 8;
  const signals = [];

  // Keyword heuristics for custom text input
  const hasBruteForceWords = /(fail|brute|password|wrong|attempt|lockout|ssh)/.test(text);
  const hasSuspiciousIpWords = /(tor|blacklisted|proxy|suspicious ip|unknown ip|impossible travel|botnet|185\.220)/.test(text);
  const hasExfilWords = /(transfer|exfil|upload|download|dump|gb|archive|bucket|database)/.test(text);
  const hasMalwareWords = /(ransomware|malware|trojan|payload|phish|exploit|beacon)/.test(text);

  if (failedAttempts >= 10 || (hasBruteForceWords && failedAttempts >= 4)) {
    score += 46;
    signals.push(`High login failure burst (${failedAttempts || 'multiple'} failed attempts)`);
  } else if (failedAttempts >= 3 || hasBruteForceWords) {
    score += 24;
    signals.push(`Elevated authentication failures (${failedAttempts} attempts)`);
  }

  if (ipRep === 'malicious' || hasSuspiciousIpWords) {
    score += 42;
    signals.push('Source IP matches high-risk / anonymized threat intelligence feed');
  } else if (ipRep === 'suspicious') {
    score += 26;
    signals.push('Source IP originates from an unrecognized or low-reputation ASN');
  } else if (ipRep === 'unknown') {
    score += 14;
    signals.push('Unverified external destination or unfamiliar network origin');
  }

  if (dataTransferMb >= 1000 || (hasExfilWords && dataTransferMb >= 500)) {
    score += 48;
    signals.push(`Massive outbound payload anomaly (${dataTransferMb.toLocaleString()} MB vs ~45 MB baseline)`);
  } else if (dataTransferMb >= 250 || hasExfilWords) {
    score += 22;
    signals.push(`Above-average data volume detected (${dataTransferMb.toLocaleString()} MB)`);
  }

  if (hasMalwareWords) {
    score += 38;
    signals.push('Malicious payload or exploit terminology detected in event telemetry');
  }

  if (unusualHour) {
    score += 14;
    signals.push('Activity occurred outside user’s normal working-hour baseline');
  }

  // Clamp score 5 - 99
  score = Math.min(99, Math.max(5, score));

  // Determine classification, risk level, explanation, and action
  let classification = 'Benign / Authorized Activity';
  let riskLevel = 'Low';
  let riskColor = 'emerald';
  let explanation =
    'All observed behavioral features align with the learned normal baseline. No credential, network, or volume anomalies were triggered.';
  let recommendedAction =
    'Allow session to proceed normally. Continue passive telemetry logging for baseline updates.';

  if (dataTransferMb >= 1000 || (hasExfilWords && score >= 65)) {
    classification = 'Potential Data Exfiltration';
    riskLevel = score >= 80 ? 'Critical' : 'High';
    riskColor = score >= 80 ? 'rose' : 'amber';
    explanation =
      'Anomalous outbound transfer volume combined with off-hours or unverified destination behavior strongly resembles unauthorized data staging and exfiltration.';
    recommendedAction =
      'Throttle or sever outbound connection immediately, snapshot host memory, revoke active session tokens, and alert the SOC incident team.';
  } else if (failedAttempts >= 6 || (hasBruteForceWords && score >= 55)) {
    classification = 'Brute-Force / Credential Stuffing';
    riskLevel = score >= 75 ? 'Critical' : 'High';
    riskColor = score >= 75 ? 'rose' : 'amber';
    explanation =
      'Rapid repeated authentication failures indicate automated password guessing or credential stuffing targeting user or privileged accounts.';
    recommendedAction =
      'Apply temporary IP rate-limiting, lock target account for verification, enforce hardware/app MFA, and audit recent login history.';
  } else if (ipRep === 'malicious' || hasSuspiciousIpWords || hasMalwareWords) {
    classification = hasMalwareWords ? 'Malicious Payload / Intrusion Signal' : 'Suspicious IP & Geo-Anomaly';
    riskLevel = score >= 75 ? 'Critical' : 'High';
    riskColor = score >= 75 ? 'rose' : 'amber';
    explanation =
      'Traffic originates from a high-risk anonymizer or exhibits impossible-travel/threat-feed indicators inconsistent with legitimate user access.';
    recommendedAction =
      'Block source IP at the edge firewall, terminate active OAuth tokens, and require step-up identity verification from a trusted device.';
  } else if (score >= 40) {
    classification = 'Moderate Behavioral Anomaly';
    riskLevel = 'Medium';
    riskColor = 'amber';
    explanation =
      'One or more contextual signals deviate slightly from historical patterns, though definitive attack signatures are absent.';
    recommendedAction =
      'Trigger adaptive step-up MFA challenge and place the session under heightened monitoring for 24 hours.';
  }

  if (signals.length === 0) {
    signals.push('Verified corporate IP range & device fingerprint');
    signals.push('Data transfer volume within normal baseline (< 50 MB)');
    signals.push('Zero failed authentication attempts');
  }

  return {
    classification,
    riskLevel,
    riskColor,
    riskScore: score,
    explanation,
    recommendedAction,
    signals,
    analyzedAt: new Date().toLocaleTimeString(),
  };
}
