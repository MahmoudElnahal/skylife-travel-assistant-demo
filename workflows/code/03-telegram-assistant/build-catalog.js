const rows = $input.all().map(i => i.json).map(r => [r.package_id, r.name, r.destination, r.days + ' days', r.price_from_aed ? 'from ' + r.price_from_aed + ' AED' : 'price on request', r.category, r.note || ''].join(' | '));
// Sample offers. Replace them with the confirmed details of your own packages.
const details = `
[TR001 Coast Escape, 6 days, from 2000 AED] Sample Beach Hotel (4 stars) or similar, breakfast, airport transfers, private car with driver. Not included: international flights, visa, lunch and dinner, insurance.
[TR002 Mountain Week, 7 days, from 3500 AED] Sample City Hotel (4 stars), breakfast, airport transfers. Price per person: 2 travellers = 3900, 4 = 3700, 6 = 3500.
`;
return [{ json: { catalog: rows.join('\n') + '\n\nتفاصيل مؤكدة:' + details } }];
