const f = $input.first().json;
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
const phone = tel(f.whatsapp, f.nationality) || String(f.whatsapp || '').replace(/[^0-9+]/g, '');
const all = { firstname: f.name, phone: phone, email: f.email, travel_destination: f.destination, travel_date: f.travel_date, travellers_count: f.travellers };
const hs = {};
for (const k in all) { if (all[k]) hs[k] = all[k]; }
const ref = f.ref || '';
const lead_id = 'F-' + phone.replace('+', '') + (ref ? '-' + ref.slice(3) : '');
return [{ json: { lead_id, ref, name: f.name, whatsapp: phone, nationality: f.nationality, destination: f.destination, travel_date: f.travel_date, travellers: f.travellers, special_needs: f.special_needs, hs } }];
