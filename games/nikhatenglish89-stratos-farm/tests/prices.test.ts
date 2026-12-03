import { describe, it, expect } from 'vitest';
import { CROPS, ITEM_BY_ID, RECIPES } from '../src/services/data';

describe('prices', () => {
  it('every crop sells for double its seed price', () => {
    for (const c of CROPS) {
      expect(c.sellPrice, c.id).toBe(c.seedCost * 2);
      expect(ITEM_BY_ID.get(c.id)!.sellPrice, `${c.id} item`).toBe(c.seedCost * 2);
    }
  });
  it('a made product sells for more than the ingredients it takes (animal feed aside: it is for feeding)', () => {
    for (const r of RECIPES) {
      if (r.output === 'animal_feed') continue;
      const inputs = Object.entries(r.inputs).reduce((a, [k, v]) => a + ITEM_BY_ID.get(k)!.sellPrice * (v as number), 0);
      expect(ITEM_BY_ID.get(r.output)!.sellPrice, `${r.id} (ingredients ${inputs})`).toBeGreaterThan(inputs);
    }
  });
});
