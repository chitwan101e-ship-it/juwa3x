// Clash Casino terms, sections 1 & 5. Checked December 31, 2026.
const rate = '100%';
const cap = '$20';
export const sponsor = {
  rate, cap,
  url: 'https://clashcasino.us/',
  terms: 'https://clashcasino.us/terms',
  headline: rate + ' welcome bonus up to ' + cap,
  summary: 'First wallet-to-game transfer. Game credits only. Offers vary by game.',
  details: 'Clash Casino matches your first wallet-to-game transfer in game credits, up to $20. Some games have different offers. Check the amount shown before you confirm.',
  eligibility: 'You must be 18 or older and meet local age and eligibility requirements.',
} as const;
