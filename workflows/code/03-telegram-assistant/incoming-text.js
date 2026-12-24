const msg = $('Telegram Trigger').first().json.message;
const isVoice = !!(msg.voice || msg.audio);
const text = (isVoice ? $input.first().json.text : (msg.text || msg.caption)) || '';
return [{ json: { text, isVoice } }];
