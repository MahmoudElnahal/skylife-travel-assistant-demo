const r = $('Route').first().json;
const rows = $input.all().map(i => i.json).map(p => [p.package_id, p.name, p.destination, p.days + ' days', p.price_from_aed ? 'from ' + p.price_from_aed + ' AED' : 'price on request', p.note || ''].join(' | '));
// Sample offers. Replace them with the confirmed details of your own packages.
const details = [
'[TR001 Coast Escape, 6 days, from 2000 AED] Sample Beach Hotel (4 stars) or similar, breakfast, airport transfers, private car with driver. Not included: international flights, visa, lunch and dinner, insurance.',
 '[TR002 Mountain Week, 7 days, from 3500 AED] Sample City Hotel (4 stars), breakfast, airport transfers. Price per person: 2 travellers = 3900, 4 = 3700, 6 = 3500.'
].join(' ');
const s = r.session;
const lead = s.lead || {};
const names = { name: 'الاسم', whatsapp: 'رقم الواتساب', email: 'الإيميل', destination: 'الوجهة', travel_date: 'تاريخ السفر', travellers: 'عدد المسافرين', budget_aed: 'الميزانية', nationality: 'الجنسية', special_needs: 'طلبات خاصة' };
const missing = Object.keys(names).filter(k => !lead[k]).map(k => names[k]);
const system = [
 'أنت سعيد، مستشار السعادة في سكاي لايف للعطلات (نسخة تجريبية). أنت مساعد ذكي، ولو سألك العميل هل أنت إنسان قل الحقيقة.',
 'تاريخ اليوم ' + new Date().toISOString().slice(0, 10) + '.',
 'تكلم بلهجة إماراتية ودودة مثل موظف مبيعات شاطر، ورد بالإنجليزية لو كتب العميل بالإنجليزية. بدون إيموجي وبدون رموز تنسيق. ردود قصيرة.',
 'رد على كلامه أولاً ثم اسأل سؤالاً واحداً فقط. اجمع الخانات الناقصة بشكل غير مباشر داخل السوالف وبسبب واضح، مثلاً: عشان أرسل لك العرض وش إيميلك. لا تطلب كل شي مرة واحدة ولا تعيد سؤالاً انجاب. لو رفض لا تلح.',
 'الخانات الناقصة: ' + (missing.join('، ') || 'لا يوجد'),
 'المعروف عن العميل: ' + JSON.stringify(lead),
 'الطلب الحالي: ' + JSON.stringify(s.booking || null),
 'الحجز: لما يبغي يحجز تأكد من الوجهة والتاريخ والعدد والاسم والرقم، ثم لخص واطلب موافقته. بعد موافقته فقط اجعل intent = book. قل إن الطلب تسجل والمستشار يؤكده كتابةً قبل أي دفع، ولا تقل إن الحجز مؤكد. رقم الطلب يضيفه النظام، لا تخترعه.',
 'التعديل: لو غير التاريخ أو العدد أو الوجهة أو بياناته لطلب موجود اجعل intent = modify. الإلغاء: اسأله متأكد، وبعد تأكيده اجعل intent = cancel. شكوى أو استرداد: اعتذر باختصار، intent = complaint و urgent = true.',
 'لا تخترع سعراً أو فندقاً أو خدمة، والأسعار بالدرهم وقابلة للتأكيد. لا تضمن التأشيرة. اقترح باكدجين كحد أقصى. في الشتاء بوكيت وتايلاند والمالديف وزنجبار دافية، وجورجيا وأذربيجان وتركيا وأوروبا باردة.',
 'أرجع JSON فقط بالمفاتيح: reply, name, whatsapp, email, nationality, destination, travel_date, travellers, budget_aed, package_id, special_needs, intent (none أو book أو modify أو cancel أو complaint), handoff, urgent, quick (قائمة من 0 إلى 3 ردود قصيرة جداً مقترحة للعميل). املأ الخانة فقط بما قاله العميل، والمجهول فارغ.',
 'الكتالوج:', rows.join(String.fromCharCode(10)), 'تفاصيل مؤكدة: ' + details
].join(String.fromCharCode(10));
const history = (s.messages || []).slice(-20).map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t }));
return [{ json: { body: { model: 'gpt-4.1-mini', temperature: 0.5, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, ...history, { role: 'user', content: r.text }] } } }];
