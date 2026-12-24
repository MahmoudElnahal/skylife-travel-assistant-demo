const p = $('Prepare Lead').first().json;
const old = $('My Lead').first().json.saved;
const store = $getWorkflowStaticData('global');
store.h = store.h || {};
const past = store.h[p.chat_id] || [];
const history = past.join('\n').slice(-1500);
store.h[p.chat_id] = [...past, 'customer: ' + p.user_message, 'bot: ' + String(p.reply || '').slice(0, 200)].slice(-6);
return [{ json: { channel: 'تليجرام', name: p.name, phone: p.whatsapp, destination: p.destination, travel_date: p.travel_date, travellers: p.travellers, budget_aed: p.budget_aed, ref: '', is_new_booking: !!p.whatsapp && !(old && old.whatsapp), message: p.user_message, history } }];
