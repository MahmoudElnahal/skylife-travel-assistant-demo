const b = $input.first().json.body || {};
const out = {};
for (const k of ['name','whatsapp','email','nationality','destination','travel_date','special_needs']) out[k] = String(b[k] || '').replace(/^[=+](?![0-9])/, '').slice(0, 200);
out.travellers = Math.min(Math.max(Number(b.travellers) || 0, 0), 30);
if (!out.name || out.whatsapp.replace(/[^0-9]/g, '').length < 8) throw new Error('name and phone required');
out.ref = 'SL-' + String(Math.floor(1000 + Math.random() * 9000));
out.h = /^[a-f0-9]{32}$/.test(String(b.h || '')) ? b.h : '';
return [{ json: out }];
