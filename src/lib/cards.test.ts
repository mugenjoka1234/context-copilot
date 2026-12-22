import { describe, expect, it } from 'vitest';
import { matchCards, samplePack } from './cards';

describe('matchCards', () => {
  it('matches intro paraphrase', () => {
    const r = matchCards('So, walk me through your background a bit', samplePack);
    expect(r.ranked[0].card.id).toBe('intro');
    expect(r.low).toBe(false);
  });
  it('matches comp question', () => {
    const r = matchCards('What are your compensation expectations?', samplePack);
    expect(r.ranked[0].card.id).toBe('comp');
  });
  it('abstains on unrelated speech', () => {
    const r = matchCards('The weather in Seattle is lovely this week', samplePack);
    expect(r.low).toBe(true);
  });
});
