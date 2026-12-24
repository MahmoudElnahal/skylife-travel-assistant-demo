const b = $('Chat API').first().json.body || {};
const v = String(b.v || '').slice(0, 40);
const sid = String(b.sid || '').replace(/[^a-z0-9]/gi, '').slice(0, 16);
let action = ['send','load','delete'].includes(b.action) ? b.action : 'load';
const rows = $input.all().map(i => i.json).filter(r => r.visitor);
const parse = r => { try { return JSON.parse(r.data); } catch (e) { return { messages: [] }; } };
const text = String(b.text || '').trim().slice(0, 800);
const row = rows.find(r => r.sid === sid);
const s = row ? parse(row) : { messages: [] };
let error = '';
if (v.length < 20 || (action !== 'load' && !sid)) { action = 'load'; }
if (action === 'send') {
  const st = $getWorkflowStaticData('global');
  const day = new Date().toISOString().slice(0, 10);
  if (st.day !== day) { st.day = day; st.n = 0; }
  st.n += 1;
  if (!text) error = 'اكتب رسالتك أول.';
  else if (st.n > 600 || (s.messages || []).length > 120) error = 'وصلنا حد النسخة التجريبية، افتح محادثة جديدة أو جرب لاحقاً.';
}
const chats = rows.sort((a, c) => String(c.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 20).map(r => { const d = parse(r); return { sid: r.sid, title: r.title, messages: d.messages || [], booking: d.booking || null, quick: [] }; });
return [{ json: { action, v, sid, text, error, chats, session: s, contact_id: row ? (row.contact_id || '') : '', deal_id: row ? (row.deal_id || '') : '' } }];
