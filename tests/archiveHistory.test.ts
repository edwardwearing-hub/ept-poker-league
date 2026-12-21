import { describe, it, expect } from 'vitest';
import {
  HISTORICAL_SEASONS,
  getHistoricalCombinedStandings,
  getHistoricalSeasonByYear,
  getPlayerHistoricalCareer,
} from '@/lib/archiveHistory';

describe('E.P.T. Historical Archive (2013–2019)', () => {
  it('strictly excludes Chris W from every season, standing, game result, and career lookup', () => {
    const serialized = JSON.stringify(HISTORICAL_SEASONS).toLowerCase();
    expect(serialized).not.toContain('chris w');
    expect(serialized).not.toContain('chris wearing');

    const combined = getHistoricalCombinedStandings();
    expect(combined.some(p => p.name.toLowerCase().includes('chris w'))).toBe(false);
    expect(getPlayerHistoricalCareer('Chris W')).toBeNull();
  });

  it('includes all 4 historical seasons (2013, 2014, 2015, 2019) with accurate player mappings', () => {
    expect(HISTORICAL_SEASONS.map(s => s.year)).toEqual([2013, 2014, 2015, 2019]);

    const s2019 = getHistoricalSeasonByYear(2019);
    expect(s2019).toBeDefined();
    expect(s2019?.standings[0].name).toBe('Edward Wearing');
    expect(s2019?.standings[0].points).toBe(75);
    expect(s2019?.standings[0].profit).toBe(240);

    const eddyCareer = getPlayerHistoricalCareer('Edward Wearing');
    expect(eddyCareer).not.toBeNull();
    expect(eddyCareer?.seasonsPlayed).toBe(4);
    expect(eddyCareer?.perSeason.map(s => s.year)).toEqual([2013, 2014, 2015, 2019]);

    const chrisDaly = getPlayerHistoricalCareer('Chris Daly');
    expect(chrisDaly).not.toBeNull();
    expect(chrisDaly?.seasonsPlayed).toBe(4);
  });
});
