const HIGH_AED = 10000;
const src = $('From Chat or Telegram').isExecuted ? $('From Chat or Telegram').all() : $('Examples').all();
const out = [];
const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
$input.all().forEach((item, i) => {
  const d = src[i].json;
  let c = { tone: 'normal', summary: '', action: '' };
  try { c = JSON.parse(item.json.choices[0].message.content); } catch (e) {}
  const budget = Number(d.budget_aed) || 0;
  const high = !!d.is_new_booking && budget >= HIGH_AED;
  const type = c.tone === 'angry' ? 'angry' : c.tone === 'human' ? 'human' : high ? 'high' : c.tone === 'praise' ? 'praise' : '';
  if (!type) return;
  const T = {
    angry: { color: '#b42318', bg: '#fef3f2', label: 'عاجل: عميل مستاء', action: 'اتصل بالعميل خلال 15 دقيقة' },
    human: { color: '#175cd3', bg: '#eff8ff', label: 'عميل يطلب موظف بشري', action: 'خلي مستشار يستلم المحادثة الحين' },
    high: { color: '#8a5a00', bg: '#fff8e6', label: 'فرصة كبيرة: مبلغ عالي', action: 'كلّم العميل اليوم وأكد العرض' },
    praise: { color: '#067647', bg: '#ecfdf3', label: 'خبر حلو: عميل سعيد', action: 'اشكره واطلب منه تقييم على جوجل' }
  }[type];
  const rows = [['العميل', d.name], ['الواتساب', d.phone], ['الوجهة', d.destination], ['التاريخ', d.travel_date], ['المسافرين', d.travellers || ''], ['الميزانية', budget ? budget.toLocaleString('en-US') + ' درهم' : ''], ['رقم الطلب', d.ref], ['القناة', d.channel]].filter(r => r[1]);
  const digits = String(d.phone || '').replace(/[^0-9]/g, '');
  const tag = d.example ? '[مثال] ' : '';
  const badge = high && type !== 'high' ? ' · مبلغ عالي' : (c.tone === 'praise' && type === 'high' ? ' · وبيمدح' : '');
  const html = '<div dir="rtl" style="background:#f4f6f8;padding:16px;font-family:Tahoma,Arial,sans-serif">'
    + '<div style="max-width:560px;margin:auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e4e7ec">'
    + '<div style="background:#0b4f6c;color:#fff;padding:14px 18px;font-size:13px">سكاي لايف للعطلات · تنبيه ذكي (نموذج تجريبي)</div>'
    + '<div style="background:' + T.bg + ';color:' + T.color + ';padding:16px 18px;font-size:19px;font-weight:bold;border-right:6px solid ' + T.color + '">' + tag + T.label + badge + '</div>'
    + '<div style="padding:16px 18px;color:#101828;font-size:14px;line-height:1.8"><p style="margin:0 0 10px">' + esc(c.summary) + '</p>'
    + '<div style="background:#f9fafb;border-radius:10px;padding:12px;margin-bottom:12px">رسالة العميل:<br><b>' + esc(d.message) + '</b></div>'
    + '<table style="width:100%;border-collapse:collapse">' + rows.map(r => '<tr><td style="padding:7px 0;color:#667085;border-bottom:1px solid #eaecf0;width:110px">' + r[0] + '</td><td style="padding:7px 0;border-bottom:1px solid #eaecf0"><bdi>' + esc(r[1]) + '</bdi></td></tr>').join('') + '</table>'
    + '<p style="margin:14px 0 4px;color:' + T.color + '"><b>المطلوب: ' + T.action + '</b></p><p style="margin:0 0 14px">' + esc(c.action) + '</p>'
    + (digits && !d.example ? '<a href="https://wa.me/' + digits + '" style="display:inline-block;background:#0b4f6c;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px">فتح واتساب العميل</a>' : '')
    + '</div></div></div>';
  out.push({ json: { type, subject: tag + T.label + ' | ' + (d.name || 'عميل') + (d.destination ? ' · ' + d.destination : ''), html } });
});
return out;
