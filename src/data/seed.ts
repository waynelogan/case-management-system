export type PractisingStatus = 'ACTIVE' | 'SUSPENDED' | 'UNREGISTERED'

export interface Advocate {
  id: string
  p105Number: string
  name: string
  firm: string
  town: string
  status: PractisingStatus
  practisingYear: number
}

export interface AuditEntry {
  id: string
  timestamp: string
  actor: string
  action: 'AI_TRIAGE_PROPOSED' | 'HUMAN_CONFIRMED' | 'HUMAN_OVERRIDDEN' | 'REFERRAL_GENERATED'
  aiTrack?: string
  finalTrack?: string
  reason: string
}

export interface ComplaintCase {
  id: string
  caseNumber: string
  createdAt: string
  channel: 'WEB' | 'WHATSAPP' | 'SMS_SIMULATOR'
  language: 'EN' | 'SW'
  complainantName: string
  complainantPhone: string
  complainantNationalId: string
  advocateNameInput: string
  advocateId?: string
  status: 'RETURNED_OUT_OF_MANDATE' | 'PENDING_HUMAN_SIGN_OFF' | 'ACTIVE_HUMAN_APPROVED' | 'REFERRED_TRIBUNAL'
  mandateNote?: string
  amountKes: number
  narrative: string
  redactedNarrative: string
  evidenceTitle?: string
  evidenceSnippet?: string
  aiTriage?: {
    category: 'WITHHOLDING_CLIENT_FUNDS' | 'UNRENDERED_SERVICES' | 'OVERCHARGING' | 'FAILURE_TO_ACCOUNT'
    urgencyScore: number
    urgencyLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
    recommendedTrack: 'SECTION_60_REFERRAL' | 'FEE_NOTE_TAXATION' | 'RECONCILIATION'
    statutoryBasis: string
    rationale: string
    repeatOffenderCount: number
    modelUsed: string
  }
  humanDecision?: {
    officerName: string
    finalTrack: 'SECTION_60_REFERRAL' | 'FEE_NOTE_TAXATION' | 'RECONCILIATION'
    overridden: boolean
    reason: string
    decidedAt: string
  }
  statutoryDeadlineAt?: string // 14-day fee-note / response clock
  auditLog: AuditEntry[]
}

export const STATUTORY_GROUNDING_CONTEXT = `
KENYA ADVOCATES COMPLAINTS COMMISSION (ACC) STATUTORY REFERENCE (CONCISE):
1. Advocates Act (Cap 16), Part X, s.53(1)-(4): ACC receives complaints against advocates/firms, promotes reconciliation in non-aggravated matters, or investigates.
2. Advocates Act (Cap 16), s.53(4)(b) & 2003 Rules: ACC may order an advocate to deliver a cash account or file a fee note within 14 days for taxation.
3. Advocates Act (Cap 16), s.60(1): Serious or aggravated professional misconduct (including misappropriation/withholding of client funds or repeat offences) must be referred to the Disciplinary Committee/Tribunal.
4. Advocates Act (Cap 16), s.53(9): ACC publishes quarterly statistical reports in the Kenya Gazette.
5. Jurisdiction Rule: ACC only has jurisdiction over advocates holding an active practising certificate on the LSK Roll. Unlicensed individuals ("quacks") fall outside ACC mandate and must be referred to the DCI for criminal fraud.
6. Data Protection Act, 2019, s.35: No decision significantly affecting a complainant or advocate may rest solely on automated processing; human sign-off and explanation are mandatory.
`.trim()

export const SEED_ADVOCATES: Advocate[] = [
  {
    id: 'adv-001',
    p105Number: 'P.105/11482/16',
    name: 'Adv. Collins Mwangi',
    firm: 'Mwangi & Associates Advocates',
    town: 'Nairobi',
    status: 'ACTIVE',
    practisingYear: 2026,
  },
  {
    id: 'adv-002',
    p105Number: 'P.105/14903/19',
    name: 'Adv. Faith Chepkoech',
    firm: 'Chepkoech Legal Chambers',
    town: 'Nakuru',
    status: 'ACTIVE',
    practisingYear: 2026,
  },
  {
    id: 'adv-003',
    p105Number: 'P.105/09841/14',
    name: 'Adv. David Omondi',
    firm: 'Omondi & Co. Advocates',
    town: 'Kisumu',
    status: 'ACTIVE',
    practisingYear: 2026,
  },
  {
    id: 'adv-004',
    p105Number: 'P.105/12310/17',
    name: 'Adv. Miriam Wanjiku',
    firm: 'Wanjiku Law LLP',
    town: 'Mombasa',
    status: 'SUSPENDED',
    practisingYear: 2024,
  },
  {
    id: 'adv-005',
    p105Number: 'UNREGISTERED',
    name: 'Wakili Brian Otieno',
    firm: 'Otieno Legal Consultants (Unlicensed)',
    town: 'Nairobi',
    status: 'UNREGISTERED',
    practisingYear: 0,
  },
]

export const SEED_CASES: ComplaintCase[] = [
  {
    id: 'case-101',
    caseNumber: 'ACC/2026/0841',
    createdAt: '2026-08-14T09:20:00.000Z',
    channel: 'WEB',
    language: 'EN',
    complainantName: 'Peter Kamau Njoroge',
    complainantPhone: '+254712345678',
    complainantNationalId: '28491023',
    advocateNameInput: 'Adv. Collins Mwangi',
    advocateId: 'adv-001',
    status: 'ACTIVE_HUMAN_APPROVED',
    amountKes: 680000,
    narrative: 'Advocate received KES 680,000 from Directline Assurance on my behalf in May 2026 and has failed to remit.',
    redactedNarrative: '[ADVOCATE_NAME] received KES 680,000 from Directline Assurance on my behalf in May 2026 and has failed to remit.',
    aiTriage: {
      category: 'WITHHOLDING_CLIENT_FUNDS',
      urgencyScore: 86,
      urgencyLevel: 'HIGH',
      recommendedTrack: 'FEE_NOTE_TAXATION',
      statutoryBasis: 'Advocates Act (Cap 16), s.53(4)(b)',
      rationale: 'Client settlement funds withheld beyond 90 days; immediate cash account and 14-day fee note order required.',
      repeatOffenderCount: 2,
      modelUsed: 'grounded-triage-v1',
    },
    humanDecision: {
      officerName: 'Commissioner R. Kilonzo',
      finalTrack: 'FEE_NOTE_TAXATION',
      overridden: false,
      reason: 'Confirmed 14-day statutory notice to deliver client account.',
      decidedAt: '2026-08-15T11:00:00.000Z',
    },
    statutoryDeadlineAt: '2026-12-13T18:00:00.000Z',
    auditLog: [
      {
        id: 'aud-1',
        timestamp: '2026-08-14T09:20:05.000Z',
        actor: 'SYSTEM_AI',
        action: 'AI_TRIAGE_PROPOSED',
        aiTrack: 'FEE_NOTE_TAXATION',
        reason: 'High client-money exposure detected.',
      },
      {
        id: 'aud-2',
        timestamp: '2026-08-15T11:00:00.000Z',
        actor: 'Commissioner R. Kilonzo',
        action: 'HUMAN_CONFIRMED',
        aiTrack: 'FEE_NOTE_TAXATION',
        finalTrack: 'FEE_NOTE_TAXATION',
        reason: 'Confirmed 14-day statutory notice to deliver client account.',
      },
    ],
  },
  {
    id: 'case-102',
    caseNumber: 'ACC/2026/0899',
    createdAt: '2026-09-03T14:10:00.000Z',
    channel: 'WHATSAPP',
    language: 'EN',
    complainantName: 'Grace Achieng Odhiambo',
    complainantPhone: '+254722987654',
    complainantNationalId: '31904412',
    advocateNameInput: 'Adv. Collins Mwangi',
    advocateId: 'adv-001',
    status: 'REFERRED_TRIBUNAL',
    amountKes: 940000,
    narrative: 'Withheld KES 940,000 land sale deposit after transaction collapsed; ignores all demand letters.',
    redactedNarrative: 'Withheld KES 940,000 land sale deposit after transaction collapsed; ignores all demand letters.',
    aiTriage: {
      category: 'WITHHOLDING_CLIENT_FUNDS',
      urgencyScore: 92,
      urgencyLevel: 'CRITICAL',
      recommendedTrack: 'SECTION_60_REFERRAL',
      statutoryBasis: 'Advocates Act (Cap 16), s.60(1)',
      rationale: 'Aggravated withholding of stakeholder deposit by repeat respondent.',
      repeatOffenderCount: 2,
      modelUsed: 'grounded-triage-v1',
    },
    humanDecision: {
      officerName: 'Commissioner R. Kilonzo',
      finalTrack: 'SECTION_60_REFERRAL',
      overridden: false,
      reason: 'Approved Section 60(1) charge framing for Disciplinary Tribunal.',
      decidedAt: '2026-09-05T10:15:00.000Z',
    },
    auditLog: [],
  },
  {
    id: 'case-103',
    caseNumber: 'ACC/2026/0912',
    createdAt: '2026-10-19T08:45:00.000Z',
    channel: 'WEB',
    language: 'SW',
    complainantName: 'Juma Barasa',
    complainantPhone: '+254733112233',
    complainantNationalId: '24551980',
    advocateNameInput: 'Adv. Faith Chepkoech',
    advocateId: 'adv-002',
    status: 'PENDING_HUMAN_SIGN_OFF',
    amountKes: 85000,
    narrative: 'Nililipa KES 85,000 kwa kesi ya ardhi tangu Januari lakini wakili hajaenda kortini wala kupokea simu.',
    redactedNarrative: 'Nililipa KES 85,000 kwa kesi ya ardhi tangu Januari lakini wakili hajaenda kortini wala kupokea simu.',
    aiTriage: {
      category: 'UNRENDERED_SERVICES',
      urgencyScore: 64,
      urgencyLevel: 'MEDIUM',
      recommendedTrack: 'RECONCILIATION',
      statutoryBasis: 'Advocates Act (Cap 16), s.53(4)(a)',
      rationale: 'Non-aggravated service delay suitable for statutory reconciliation.',
      repeatOffenderCount: 0,
      modelUsed: 'grounded-triage-v1',
    },
    auditLog: [
      {
        id: 'aud-3',
        timestamp: '2026-10-19T08:45:04.000Z',
        actor: 'SYSTEM_AI',
        action: 'AI_TRIAGE_PROPOSED',
        aiTrack: 'RECONCILIATION',
        reason: 'First-time complaint; non-aggravated service delay.',
      },
    ],
  },
]

export const DEMO_PRESETS = {
  quackKiswahili: {
    language: 'SW' as const,
    complainantName: 'Samuel Kiprop',
    complainantPhone: '+254711223344',
    complainantNationalId: '33445566',
    advocateNameInput: 'Wakili Brian Otieno',
    amountKes: 150000,
    narrative:
      'Nilimpa Wakili Brian Otieno KES 150,000 anisaidie kesi ya urithi lakini kumbe hana leseni ya LSK na amezima simu.',
  },
  urgentClientMoney: {
    language: 'EN' as const,
    complainantName: 'Mary Muthoni Kariuki',
    complainantPhone: '+254700998877',
    complainantNationalId: '29887766',
    advocateNameInput: 'Adv. Collins Mwangi',
    amountKes: 1250000,
    narrative:
      'Adv. Collins Mwangi collected KES 1,250,000 from CIC Insurance in July 2026 for my late husband’s road accident claim and has refused to remit the funds despite three demand letters.',
    evidenceTitle: 'CIC_Insurance_Discharge_Voucher_2026.pdf',
    evidenceSnippet:
      'EFT Confirmation: KES 1,250,000 settled to Mwangi & Associates Client Account on 18-Jul-2026 (Ref: CIC/CLM/2026/8841).',
  },
}