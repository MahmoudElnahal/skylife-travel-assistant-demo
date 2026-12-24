const a = $('Apply Reply').first().json;
const l = a.lead || {};
let history = '';
try { history = JSON.parse(a.data).messages.slice(-8, -2).map(m => (m.r === 'u' ? 'customer: ' : 'bot: ') + m.t).join('\n').slice(-1500); } catch (e) {}
return [{ json: { channel: 'شات الويب', name: l.name, phone: l.whatsapp, destination: l.destination, travel_date: l.travel_date, travellers: l.travellers, budget_aed: l.budget_aed, ref: a.booking ? a.booking.ref : '', is_new_booking: a.event === 'طلب حجز جديد', message: a.user_message, history } }];
