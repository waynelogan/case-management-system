import assert from 'node:assert/strict'
import { redactPii } from '../src/lib/redact'
import { processComplaint } from '../src/lib/processComplaint'

async function run() {
  // 1. Test PII Redaction
  const raw = 'My name is Mary Muthoni, ID 29887766, phone +254700998877, reporting Adv. Collins Mwangi.'
  const redacted = redactPii(raw, {
    complainantName: 'Mary Muthoni',
    complainantPhone: '+254700998877',
    complainantNationalId: '29887766',
    advocateName: 'Adv. Collins Mwangi',
  })
  assert.ok(!redacted.includes('29887766'), 'National ID must be masked')
  assert.ok(!redacted.includes('+254700998877'), 'Phone number must be masked')
  assert.ok(!redacted.includes('Mary Muthoni'), 'Complainant name must be masked')

  // 2. Test Out-of-Mandate Quack Short-Circuit
  const quackResult = await processComplaint({
    channel: 'WHATSAPP',
    language: 'SW',
    complainantName: 'Test Citizen',
    complainantPhone: '+254711000000',
    complainantNationalId: '12345678',
    advocateNameInput: 'Wakili Brian Otieno',
    amountKes: 50000,
    narrative: 'Alinichukulia pesa bila leseni.',
  })
  assert.equal(quackResult.status, 'RETURNED_OUT_OF_MANDATE', 'Unregistered advocate must be blocked at intake')
  assert.equal(quackResult.aiTriage, undefined, 'LLM must not be called for out-of-mandate complaints')

  // 3. Test Valid Repeat-Offender Client-Money Case Requires Human Sign-Off
  const validResult = await processComplaint({
    channel: 'WEB',
    language: 'EN',
    complainantName: 'Jane Doe',
    complainantPhone: '+254722000000',
    complainantNationalId: '87654321',
    advocateNameInput: 'Adv. Collins Mwangi',
    amountKes: 1250000,
    narrative: 'Withheld KES 1,250,000 insurance settlement funds.',
  })
  assert.equal(validResult.status, 'PENDING_HUMAN_SIGN_OFF', 'Section 35 gate must hold case for human decision')
  assert.ok((validResult.aiTriage?.repeatOffenderCount ?? 0) >= 2, 'Repeat offender must be detected')

  console.log('ALL SMOKE TESTS PASSED')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})