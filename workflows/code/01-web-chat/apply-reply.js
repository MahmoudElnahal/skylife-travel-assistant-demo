const r = $('Route').first().json;
let o = {};
try { o = JSON.parse($input.first().json.choices[0].message.content); } catch (e) { o = {}; }
function tel(v, nat) {
  let s = String(v || '').replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 1632).replace(/[^0-9+]/g, '');
  const intl = s.startsWith('+') || s.startsWith('00');
  let d = s.replace(/[^0-9]/g, '');
  if (s.startsWith('00')) d = d.slice(2);
  d = d.replace(/^9710?(?=1[0125]\d{8}$)/, '20').replace(/^(971|966|20)0/, '$1');
  let known = intl || /^(971|966|968|974|965|973)\d{7,9}$|^201\d{9}$/.test(d);
  if (!known && /^0?1[0125]\d{8}$/.test(d)) { d = '20' + d.replace(/^0/, ''); known = true; }
  if (!known && /^0?5\d{8}$/.test(d)) { d = (/سعود|saudi/i.test(nat || '') ? '966' : '971') + d.replace(/^0/, ''); known = true; }
  if (d.length < 8 || d.length > 15) return '';
  return (known ? '+' : '') + d;
}
const s = r.session;
const lead = { ...(s.lead || {}) };
if (lead.whatsapp) lead.whatsapp = tel(lead.whatsapp, lead.nationality) || lead.whatsapp;
const before = { ...lead };
for (const k of ['name','nationality','destination','travel_date','package_id','special_needs']) if (o[k]) lead[k] = String(o[k]).slice(0, 200);
const phone = tel(o.whatsapp, lead.nationality);
if (phone) lead.whatsapp = phone;
const email = String(o.email || '').trim().toLowerCase();
if (/^[^@ ]+@[^@ ]+[.][a-z]{2,}$/.test(email)) lead.email = email;
if (Number(o.travellers) > 0) lead.travellers = Number(o.travellers);
if (Number(o.budget_aed) > 0) lead.budget_aed = Number(o.budget_aed);
let reply = String(o.reply || 'السموحة، صار عندي خلل بسيط. ممكن تعيد رسالتك؟');
let booking = s.booking ? { ...s.booking } : null;
const open = booking && booking.status !== 'ملغي';
let event = '';
let fixed = false;
const ready = lead.destination && lead.travel_date && lead.travellers && lead.name && lead.whatsapp;
const copy = () => ({ destination: lead.destination, travel_date: lead.travel_date, travellers: lead.travellers });
const said = String(r.text || '').trim();
const english = /[a-z]/i.test(said) && !/[\u0600-\u06FF]/.test(said);
const summary = () => [lead.destination, lead.travel_date, lead.travellers ? (english ? lead.travellers + ' travellers' : 'عدد المسافرين ' + lead.travellers) : ''].filter(Boolean).join(english ? ', ' : '، ');
const asks = /توافق|أأكد|مضبوط|أسجل|أكمل الحجز|confirm/i;
const lastBot = String(((s.messages || []).filter(m => m.r === 'a').pop() || {}).t || '');
const yes = /^(نعم|ايوه|أيوه|اي نعم|تمام|أوافق|اوافق|موافق|أكد|اكد|أرسل العرض|yes|ok|confirm)/i.test(said) && asks.test(lastBot);
if (yes && !open && o.intent !== 'cancel') o.intent = 'book';
if (o.intent === 'book' && ready && !open) {
  booking = { ref: 'SL-' + String(Math.floor(1000 + Math.random() * 9000)), status: 'طلب حجز', ...copy() };
  event = 'طلب حجز جديد';
  fixed = true;
  reply = english
    ? 'Done ' + lead.name + ', your request ' + booking.ref + ' is registered: ' + summary() + '. A consultant will confirm it in writing on WhatsApp before any payment.'
    : 'تم يا ' + lead.name + '، سجلت طلبك برقم ' + booking.ref + ': ' + summary() + '. المستشار بيتواصل وياك على الواتساب ويأكده كتابةً قبل أي دفع.';
} else if (o.intent === 'cancel' && open) {
  booking.status = 'ملغي';
  event = 'إلغاء طلب';
} else if (open && ['destination','travel_date','travellers','whatsapp','name','email','special_needs'].some(k => String(before[k] || '') !== String(lead[k] || ''))) {
  booking = { ...booking, status: 'طلب تعديل', ...copy() };
  event = 'تعديل على طلب';
  fixed = true;
  reply = english
    ? 'Done, I updated request ' + booking.ref + ': ' + summary() + '. A consultant will confirm it with you.'
    : 'تم، عدلت طلبك ' + booking.ref + ': ' + summary() + '. المستشار بيأكده وياك.';
} else if (o.intent === 'complaint') {
  event = 'شكوى عاجلة';
}
if (!fixed && open && asks.test(reply) && o.intent !== 'cancel') {
  reply = reply.split(/(?<=[.!؟?])\s+/).filter(x => !asks.test(x)).join(' ') || 'طلبك مسجل برقم ' + booking.ref + '. تبغى شي ثاني؟';
}
const messages = [...(s.messages || []), { r: 'u', t: r.text }, { r: 'a', t: reply }];
const title = (lead.destination ? lead.destination + (lead.name ? ' · ' + lead.name : '') : (lead.name || (messages[0] || {}).t || 'محادثة')).slice(0, 40);
const score = lead.whatsapp && lead.destination && lead.travel_date && lead.travellers ? 'hot' : (lead.destination ? 'warm' : 'cold');
const created = s.created || new Date().toISOString();
const lead_id = s.lead_id || '';
const data = JSON.stringify({ messages, lead, booking, created, lead_id });
const quick = !fixed && Array.isArray(o.quick) ? o.quick.slice(0, 3).map(q => String(q).slice(0, 40)) : [];
const handoff = !!(o.handoff || event);
const urgent = !!(o.urgent || o.intent === 'complaint');
return [{ json: { visitor: r.v, sid: r.sid, title, data, reply, booking, quick, lead, score, event, handoff, urgent, user_message: r.text, created, lead_id, contact_id: r.contact_id, deal_id: r.deal_id } }];
