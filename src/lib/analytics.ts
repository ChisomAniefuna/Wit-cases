import posthog from 'posthog-js';

export type EventName = 'case_opened' | 'chat_finished' | 'puzzle_answered' | 'lie_caught' | 'case_finished' | 'pro_feature_tapped' | 'waitlist_joined' | 'result_shared';

let enabled = false;

/** Turns analytics on only when a key is configured. Missing keys or blockers leave the game playing normally. */
export function initAnalytics(key: string | undefined = import.meta.env.VITE_POSTHOG_KEY, host: string | undefined = import.meta.env.VITE_POSTHOG_HOST): void {
  if (!key) return;
  try {
    posthog.init(key, {
      api_host: host || 'https://eu.i.posthog.com',
      autocapture: false,
      capture_pageview: true,
      persistence: 'localStorage',
      disable_session_recording: true,
    });
    enabled = true;
  } catch {
    enabled = false;
  }
}

/** Never pass email or free text here. */
export function track(name: EventName, props?: Record<string, string | number | boolean>): void {
  if (!enabled) return;
  try { posthog.capture(name, props); } catch { /* blocked: ignore */ }
}
