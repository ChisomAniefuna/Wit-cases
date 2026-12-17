import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { fixtureCase } from '../fixtures/fixtureCase';
import { freshRun } from '../../src/game/progress';
import { visibleItemIds } from '../../src/game/visibility';
import { validateCase } from '../../src/cases/validateCase';
import { phoneApps } from '../../src/apps/Home';
import { Feed, FEED_APP } from '../../src/apps/Feed';
import type { CaseFile } from '../../src/cases/types';

const withFeed = (): CaseFile => {
  const c = structuredClone(fixtureCase);
  c.phone.feed = {
    tag: '#JusticeForAnna',
    place: 'Lagos',
    total: 12400,
    posts: [
      { name: 'Old Post', handle: '@old', at: '2026-12-25T08:00:00', text: 'first one', likes: 3, reposts: 0 },
      { name: 'Chidi', handle: '@chidi_k', at: '2026-12-25T09:00:00', text: 'Fellow man cannot do this.', likes: 1200, reposts: 340,
        quote: { name: 'Old Post', handle: '@old', text: 'first one' } },
    ],
  };
  return c;
};

describe('Feed app', () => {
  it('appears on the home screen only when the case has a feed', () => {
    expect(phoneApps(fixtureCase).map((a) => a.id)).not.toContain('feed');
    expect(phoneApps(withFeed()).map((a) => a.id)).toContain('feed');
    expect(phoneApps(withFeed()).find((a) => a.id === 'feed')?.label).toBe(FEED_APP);
  });

  it('shows the trending tag, then posts newest first with their quotes', () => {
    const c = withFeed();
    render(<Feed c={c} visible={visibleItemIds(c, freshRun(c))} picking={false} onPick={() => {}} onBack={() => {}} />);
    expect(screen.getAllByText('#JusticeForAnna').length).toBeGreaterThan(0);
    expect(screen.getByText(/Lagos/)).toBeInTheDocument();
    const texts = Array.from(document.querySelectorAll('.feed-text')).map((e) => e.textContent);
    expect(texts).toEqual(['Fellow man cannot do this.', 'first one']);
    expect(document.querySelector('.feed-quote')?.textContent).toContain('@old');
  });

  it('validates the feed and rejects em dashes in it', () => {
    expect(validateCase(withFeed())).toEqual([]);
    const bad = withFeed();
    bad.phone.feed!.posts[0].text = 'wait — what';
    expect(validateCase(bad).some((e) => /em dash/i.test(e))).toBe(true);
  });
});
