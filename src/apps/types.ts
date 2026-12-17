import type { CaseFile, ItemId } from '../cases/types';

export type AppId = 'witness' | 'messages' | 'photos' | 'phone' | 'bank' | 'mail' | 'calendar' | 'circle' | 'fitness' | 'videos' | 'social' | 'feed' | 'search' | 'notes';

export interface AppProps {
  c: CaseFile;
  visible: Set<ItemId>;
  picking: boolean;
  onPick(id: ItemId): void;
  onBack(): void;
}
