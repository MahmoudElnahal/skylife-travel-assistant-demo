const p = $('Prepare Lead').first().json;
const old = $('My Lead').first().json.saved;
const all = { name: p.name, whatsapp: p.whatsapp, nationality: p.nationality, destination: p.destination, travel_date: p.travel_date, travellers: p.travellers, budget_aed: p.budget_aed, package_id: p.package_id, special_needs: p.special_needs };
const row = { lead_id: 'TG-' + p.chat_id, source: 'Telegram', chat_id: p.chat_id, lead_score: p.score, handoff: p.handoff ? 'yes' : 'no', urgent: p.urgent ? 'yes' : 'no' };
for (const k in all) { if (all[k]) row[k] = all[k]; }
if (row.whatsapp) row.whatsapp = "'" + row.whatsapp;
if (!old) { row.timestamp = new Date().toISOString(); row.status = 'جديد'; }
else if (['destination','travel_date','travellers','package_id','special_needs'].some(k => old[k] && row[k] && String(old[k]) !== String(row[k]))) { row.status = 'طلب تعديل'; }
return [{ json: row }];
