const id = 'TG-' + $('Telegram Trigger').first().json.message.chat.id;
const row = $input.all().map(i => i.json).find(r => r.lead_id === id);
return [{ json: { saved: row || null } }];
