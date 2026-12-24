const test = require('node:test'), assert = require('node:assert');
const run = require('./n8n-shim');

const turn = (text, model, session = {}) => run('01-web-chat/apply-reply.js', {
  input: [{ choices: [{ message: { content: JSON.stringify(model) } }] }],
  nodes: { Route: [{ v: 'v'.repeat(32), sid: 'sample0001', text, session }] }
})[0].json;
const known = { name: 'Sample Client', whatsapp: '+971500000000', destination: 'Georgia', travel_date: '2027-01-15', travellers: 2 };
const asked = [{ r: 'u', t: 'I want to book' }, { r: 'a', t: 'Two travellers to Georgia on 15 January. Do you confirm?' }];

test('a plain yes to the summary creates one request', () => {
  const r = turn('yes', { reply: 'ok', intent: 'none' }, { lead: known, messages: asked });
  assert.match(r.booking.ref, /^SL-\d{4}$/); assert.match(r.reply, /registered/); assert.equal(r.handoff, true);
});
test('no request without a phone number', () => {
  const r = turn('yes', { reply: 'ok', intent: 'book' }, { lead: { ...known, whatsapp: '' }, messages: asked });
  assert.equal(r.booking, null);
});
test('a changed date updates the same request', () => {
  const booking = { ref: 'SL-1234', status: 'طلب حجز', destination: 'Georgia', travel_date: '2027-01-15', travellers: 2 };
  const r = turn('make it 20 January', { reply: 'ok', intent: 'modify', travel_date: '2027-01-20' }, { lead: known, booking, messages: asked });
  assert.equal(r.booking.ref, 'SL-1234'); assert.equal(r.booking.travel_date, '2027-01-20'); assert.equal(r.booking.status, 'طلب تعديل');
});
test('a complaint is urgent and goes to a person', () => {
  const r = turn('nobody answers me', { reply: 'sorry', intent: 'complaint' }, {});
  assert.equal(r.urgent, true); assert.equal(r.handoff, true);
});
test('a broken model answer still gets a polite reply', () => {
  const r = run('01-web-chat/apply-reply.js', { input: [{ error: 'timeout' }], nodes: { Route: [{ v: 'v'.repeat(32), sid: 'x', text: 'hi', session: {} }] } })[0].json;
  assert.ok(r.reply.length > 5); assert.equal(r.booking, null);
});

const form = f => run('02-website-form/prepare-form-lead.js', { input: [f] })[0].json.whatsapp;
test('phone numbers are normalised, Arabic digits included', () => {
  assert.equal(form({ whatsapp: '0500000000' }), '+971500000000');
  assert.equal(form({ whatsapp: '٠٥٠٠٠٠٠٠٠٠' }), '+971500000000');
  assert.equal(form({ whatsapp: '0500000000', nationality: 'Saudi' }), '+966500000000');
  assert.equal(form({ whatsapp: '01000000000' }), '+201000000000');
});

const alert = (tone, extra = {}) => run('04-email-alerts/build-email.js', {
  input: [{ choices: [{ message: { content: JSON.stringify({ tone, summary: 's', action: 'a' }) } }] }],
  nodes: { 'From Chat or Telegram': [{ name: 'Sample <b>Client</b>', message: 'm', ...extra }], Examples: [] }
});
test('alerts: an angry message emails the manager, a normal one does not', () => {
  assert.equal(alert('angry')[0].json.type, 'angry'); assert.equal(alert('normal').length, 0);
});
test('alerts: a large new booking is flagged', () => assert.equal(alert('normal', { is_new_booking: true, budget_aed: 18000 })[0].json.type, 'high'));
test('alerts: client text is escaped in the email', () => assert.doesNotMatch(alert('angry')[0].json.html, /<b>Client<\/b>/));
