const CONSULTANT_CHAT_ID = 'YOUR_TELEGRAM_CHAT_ID';
const KNOWN_NAMES = {}; // optional: { 'telegram chat id': 'display name' }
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
const o = { ...$input.first().json.output };
for (const k of ['name','whatsapp','nationality','destination','travel_date','package_id','special_needs']) { o[k] = o[k] ? String(o[k]) : ''; }
o.travellers = Number(o.travellers) || 0;
o.budget_aed = Number(o.budget_aed) || 0;
const msg = $('Telegram Trigger').first().json.message;
const chat_id = String(msg.chat.id);
const tgName = [msg.from.first_name, msg.from.last_name].filter(Boolean).join(' ');
const saved = $('My Lead').first().json.saved;
o.whatsapp = tel(o.whatsapp, o.nationality || (saved && saved.nationality));
o.name = KNOWN_NAMES[chat_id] || o.name || (saved && saved.name) || tgName;
const score = (o.whatsapp && o.destination && o.travel_date && o.travellers) ? 'hot' : (o.destination ? 'warm' : 'cold');
const all = { firstname: o.name, phone: o.whatsapp, travel_destination: o.destination, travel_date: o.travel_date, travellers_count: o.travellers, travel_budget_aed: o.budget_aed, travel_package_id: o.package_id, travel_lead_score: score, telegram_chat_id: chat_id };
const hs = {};
for (const k in all) { if (all[k]) hs[k] = all[k]; }
const summary = (o.urgent ? 'شكوى عاجلة' : 'تنبيه للمبيعات من تليجرام') + ' (' + score + ') | ' + [o.name, o.whatsapp, o.destination, o.travel_date, 'مسافرين: ' + (o.travellers || '?'), o.package_id, o.special_needs].filter(Boolean).join(' | ');
return [{ json: { ...o, chat_id, user_message: $('Incoming Text').first().json.text, score, hs, summary, consultant_chat_id: CONSULTANT_CHAT_ID } }];
