import { readFileSync, writeFileSync } from 'node:fs';
import { amount, DISPLAY_MAX_PLN, validate } from '../site/core.mjs';
import { validateComparisons } from '../site/opportunities.mjs';

// Run on the deployment checkout so the tracked catalogue keeps its price history.
const directory = new URL('../site/data/', import.meta.url);
const offersPath = new URL('offers.json', directory);
const comparisonsPath = new URL('opportunity-comparisons.json', directory);
const catalogue = validate(JSON.parse(readFileSync(offersPath, 'utf8')));
const comparisons = validateComparisons(JSON.parse(readFileSync(comparisonsPath, 'utf8')));
const offers = catalogue.offers.filter(offer => {
  const cost = amount(offer, catalogue.rates?.values);
  return cost !== null && cost.pln <= DISPLAY_MAX_PLN;
});
const visibleIds = new Set(offers.map(offer => offer.id));
const publicComparisons = comparisons.comparisons.filter(row => visibleIds.has(row.offerId));
writeFileSync(offersPath, JSON.stringify({ ...catalogue, offers }, null, 2) + '\n');
writeFileSync(comparisonsPath, JSON.stringify({ ...comparisons, comparisons: publicComparisons }, null, 2) + '\n');
console.log(`Publishing ${offers.length} of ${catalogue.offers.length} offers at or below ${DISPLAY_MAX_PLN} PLN.`);
