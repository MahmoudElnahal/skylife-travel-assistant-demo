const p = $('Apply Reply').first().json;
const l = p.lead;
return [{ json: { timestamp: new Date().toISOString(), chat_id: 'WEB-' + p.sid, name: l.name || '', user_message: p.user_message, bot_reply: p.reply, destination: l.destination || '', travel_date: l.travel_date || '', travellers: l.travellers || '', budget_aed: l.budget_aed || '', nationality: l.nationality || '', whatsapp: l.whatsapp ? "'" + l.whatsapp : '', package_id: l.package_id || '', lead_score: p.score, handoff: p.handoff ? 'yes' : 'no' } }];
