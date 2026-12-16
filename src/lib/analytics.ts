export type EventName = 'case_opened' | 'chat_finished' | 'puzzle_answered' | 'lie_caught' | 'case_finished' | 'pro_feature_tapped' | 'waitlist_joined' | 'result_shared';
export function initAnalytics(): void {}
export function track(_name: EventName, _props?: Record<string, string | number | boolean>): void {}
