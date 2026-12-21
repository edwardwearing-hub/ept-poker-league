import { describe, it, expect } from 'vitest';
import {
  compute2027SeasonStats,
  calculateDefaultSidePot,
  type Game2027Record,
} from '@/lib/season2027';

function makeGame(overrides: Partial<Game2027Record>): Game2027Record {
  return {
    id: 'g1',
    gameNumber: 1,
    date: '2027-01-23',
    title: 'Game 1',
    isGrandFinal: false,
    potTotal: 160,
    sidePot: 20,
    finalTwoDeal: false,
    notes: '',
    players: [],
    createdAt: 1,
    updatedAt: 1,
    ...overrides,
  };
}

describe('E.P.T. 2027 Season Engine', () => {
  it('auto-calculates side pot: £150+ = £20, below £150 = £10, Grand Final = £0', () => {
    expect(calculateDefaultSidePot(150)).toBe(20);
    expect(calculateDefaultSidePot(220)).toBe(20);
    expect(calculateDefaultSidePot(140)).toBe(10);
    expect(calculateDefaultSidePot(90)).toBe(10);
    expect(calculateDefaultSidePot(320, true)).toBe(0);
  });

  it('scores 2027 points accurately including multiple 1st-hour KOs by the same killer', () => {
    const g1 = makeGame({
      potTotal: 150,
      sidePot: 20,
      finalTwoDeal: true,
      players: [
        // Liam wins 1st (+10 place +1 attend +3 KOs = 14 pts), Seat 1
        { name: 'Liam Duxbury', played: true, position: 1, seat: 1, winnings: 100, rebuys: 0, addOn: true, knockedOutBy: [] },
        // Luke 2nd (+6 place +1 attend = 7 pts), knocked out by Liam once
        { name: 'Luke Daly', played: true, position: 2, seat: 5, winnings: 50, rebuys: 0, addOn: true, knockedOutBy: ['Liam Duxbury'] },
        // Dave Blackburn 3rd (+4 place +1 attend = 5 pts), knocked out TWICE by Liam during 1st-hr unlimited rebuys!
        { name: 'Dave Blackburn', played: true, position: 3, seat: 9, winnings: 0, rebuys: 2, addOn: true, knockedOutBy: ['Liam Duxbury', 'Liam Duxbury'] },
      ],
    });

    const summary = compute2027SeasonStats([g1]);
    const liam = summary.qualifiedStandings.find(p => p.name === 'Liam Duxbury')!;
    const daveB = summary.qualifiedStandings.find(p => p.name === 'Dave Blackburn')!;

    expect(liam.knockOuts).toBe(3);
    expect(liam.points).toBe(14); // 1 attend + 10 (1st) + 3 KOs
    expect(liam.cashPaid).toBe(20); // £10 buy-in + £10 add-on
    expect(liam.profit).toBe(80);
    expect(liam.dealsMade).toBe(1);
    expect(daveB.timesKnockedOut).toBe(2);
    expect(daveB.cashPaid).toBe(40); // £10 buy-in + £20 rebuys + £10 add-on
    expect(daveB.points).toBe(5); // 1 attend + 4 (3rd) + 0 KOs
    expect(summary.dealAnalytics.dealGames).toBe(1);
    expect(summary.dealAnalytics.dealPercentage).toBe(100);
    expect(summary.luckySeat?.seat).toBe(1);
  });

  it('stores additional guest players immediately but hides them from public standings until 3 games', () => {
    const games = [1, 2].map(n =>
      makeGame({
        id: `g${n}`,
        gameNumber: n,
        date: `2027-0${n}-20`,
        players: [
          { name: 'Guest Player', played: true, position: 1, seat: 2, winnings: 80, rebuys: 0, addOn: true, knockedOutBy: [] },
          { name: 'Luke Daly', played: true, position: 2, seat: 4, winnings: 30, rebuys: 0, addOn: true, knockedOutBy: ['Guest Player'] },
        ],
      })
    );

    const after2 = compute2027SeasonStats(games);
    expect(after2.qualifiedStandings.some(p => p.name === 'Guest Player')).toBe(false);
    expect(after2.pendingGuests.find(p => p.name === 'Guest Player')?.gamesPlayed).toBe(2);
    expect(after2.pendingGuests.find(p => p.name === 'Guest Player')?.points).toBe(24); // 2 * (1+10+1)

    // Add 3rd game -> Guest automatically qualifies!
    const after3 = compute2027SeasonStats([
      ...games,
      makeGame({
        id: 'g3',
        gameNumber: 3,
        date: '2027-03-20',
        players: [
          { name: 'Guest Player', played: true, position: 3, seat: 2, winnings: 0, rebuys: 0, addOn: true, knockedOutBy: ['Luke Daly'] },
          { name: 'Luke Daly', played: true, position: 1, seat: 4, winnings: 90, rebuys: 0, addOn: true, knockedOutBy: [] },
        ],
      }),
    ]);

    expect(after3.pendingGuests.length).toBe(0);
    const guestQualified = after3.qualifiedStandings.find(p => p.name === 'Guest Player');
    expect(guestQualified).toBeDefined();
    expect(guestQualified?.gamesPlayed).toBe(3);
    expect(guestQualified?.points).toBe(29); // 24 + 1 attend + 4 (3rd)
  });
});
