const n = $('Prepare Form Lead').first().json;
const old = $input.all().map(i => i.json).find(r => r.lead_id === n.lead_id);
const row = { lead_id: n.lead_id, source: 'Form', handoff: 'yes', status: old ? 'طلب تعديل' : 'طلب حجز' };
if (!old) { row.timestamp = new Date().toISOString(); row.urgent = 'no'; }
if (n.ref) row.booking_ref = n.ref;
for (const k of ['name','whatsapp','nationality','destination','travel_date','travellers','special_needs']) { if (n[k]) row[k] = n[k]; }
if (n.hs.email) row.email = n.hs.email;
const m = { ...(old || {}), ...row };
row.lead_score = (m.destination && m.travel_date && m.travellers) ? 'hot' : 'warm';
if (row.whatsapp) row.whatsapp = "'" + row.whatsapp;
return [{ json: row }];
