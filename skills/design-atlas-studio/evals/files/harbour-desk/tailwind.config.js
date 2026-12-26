module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Public Sans"', 'system-ui', 'sans-serif'], mono: ['"IBM Plex Mono"', 'monospace'] },
      fontSize: {
        label: ['13px', { lineHeight: '18px', fontWeight: '500' }],
        body: ['15px', { lineHeight: '22px' }],
        title: ['22px', { lineHeight: '28px', fontWeight: '600', letterSpacing: '-0.01em' }],
      },
      colors: { ground: 'var(--ground)', surface: 'var(--surface)', ink: 'var(--ink)', muted: 'var(--muted)', accent: 'var(--accent)', line: 'var(--line)' },
    },
  },
};
