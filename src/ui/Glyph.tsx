const paths: Record<string, string> = {
  witness: 'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',
  messages: 'M3 6h18v11H8l-5 4z',
  photos: 'M3 6h18v13H3z M3 16l5-5 4 4 3-3 6 6 M16 9.5a1.5 1.5 0 1 0 0.01 0',
  phone: 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',
  bank: 'M3 9l9-5 9 5 M5 10v8 M9.5 10v8 M14.5 10v8 M19 10v8 M3 20h18',
  mail: 'M3 6h18v12H3z M3 6l9 7 9-7',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
  circle: 'M9 9a3 3 0 1 0 0.01 0 M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6 M16 7a2.5 2.5 0 1 1 0 5 M17 14c2.5.5 4 2.8 4 6',
  notes: 'M6 3h9l4 4v14H6z M15 3v4h4 M9 11h7 M9 14h7 M9 17h4',
  live: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3',
  scan: 'M4 8V4h4 M16 4h4v4 M20 16v4h-4 M8 20H4v-4 M7 12h10',
};

export function Glyph({ name }: { name: keyof typeof paths | string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name] ?? paths.notes} />
    </svg>
  );
}
