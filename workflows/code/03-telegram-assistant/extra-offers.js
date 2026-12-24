// Offers that are not in the sheet yet can be added here.
const offers = [{
  package_id: 'OF-001', name: 'Sample winter offer', destination: 'Sample City', days: 7, price_from_aed: 3500, category: '6 nights',
  note: 'Sample only: hotel, flight times and prices per person go here. A consultant confirms the rest.'
}];
return [...$input.all(), ...offers.map(json => ({ json }))];
