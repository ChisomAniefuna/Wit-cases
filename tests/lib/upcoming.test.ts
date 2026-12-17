import { describe, it, expect } from 'vitest';
import { upcomingNote } from '../../src/lib/upcoming';

describe('upcomingNote', () => {
  it('mentions the New Year case until it exists', () => expect(upcomingNote(2)).toContain('30 December'));
  it('points to January once three cases exist', () => expect(upcomingNote(3)).toContain('January'));
  it('stays generic once all five exist', () => expect(upcomingNote(5)).toBe('More cases are on the way.'));
});
