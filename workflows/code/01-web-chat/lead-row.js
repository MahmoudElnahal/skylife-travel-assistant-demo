const p = $('Apply Reply').first().json;
const l = p.lead;
const row = { lead_id: p.lead_id || 'WEB-' + p.sid, timestamp: p.created, source: p.lead_id ? 'Form' : 'Web Chat', chat_id: 'web-' + p.visitor.slice(0, 8), lead_score: p.score, handoff: p.handoff ? 'yes' : 'no', urgent: p.urgent ? 'yes' : 'no', status: p.booking ? p.booking.status : 'جديد' };
for (const k of ['name','whatsapp','nationality','destination','travel_date','travellers','budget_aed','package_id','special_needs','email']) if (l[k]) row[k] = l[k];
if (row.whatsapp) row.whatsapp = "'" + row.whatsapp;
if (p.booking) row.booking_ref = p.booking.ref;
return [{ json: row }];
