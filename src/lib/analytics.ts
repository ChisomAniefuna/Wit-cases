export type EventName = 'case_opened' | 'chat_finished' | 'puzzle_answered' | 'lie_caught' | 'case_finished' | 'pro_feature_tapped' | 'waitlist_joined' | 'result_shared' | 'leaderboard_posted';
type Props = Record<string, string | number | boolean>;
type Capture = (name: EventName, props?: Props) => void;

let capture: Capture | null = null;
let queue: [EventName, Props | undefined][] | null = null; // events fired while PostHog loads

/**
 * Turns analytics on only when a key is configured. PostHog loads in the background so it never
 * slows the first screen; missing keys or ad blockers leave the game playing normally.
 */
export async function initAnalytics(key: string | undefined = import.meta.env.VITE_POSTHOG_KEY, host: string | undefined = import.meta.env.VITE_POSTHOG_HOST): Promise<void> {
  if (!key || capture || queue) return;
  queue = [];
  try {
    const { default: posthog } = await import('posthog-js');
    posthog.init(key, {
      api_host: host || 'https://eu.i.posthog.com',
      autocapture: false,
      capture_pageview: true,
      persistence: 'localStorage',
      disable_session_recording: true,
    });
    capture = (name, props) => { try { posthog.capture(name, props); } catch { /* blocked */ } };
    for (const [n, p] of queue) capture(n, p);
  } catch {
    capture = null;
  } finally {
    queue = null;
  }
}

/** Never pass email or free text here. */
export function track(name: EventName, props?: Props): void {
  if (capture) capture(name, props);
  else if (queue) queue.push([name, props]);
}
