export type ProFeature = 'live_witness' | 'room_scan';
export function ProTeaser({ onClose }: { feature: ProFeature; caseId?: string; onClose(): void }) {
  return <div className="sheet-backdrop" onClick={onClose} />;
}
