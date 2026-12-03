const icons = {
  analysis: `
    <circle cx="21" cy="21" r="12"/>
    <path d="M30 30l10 10"/>
    <path d="M16 25v-5M21 25v-10M26 25v-7"/>`,
  development: `
    <path d="M24 7l17 9-17 9-17-9 17-9z"/>
    <path d="M7 24l17 9 17-9"/>
    <path d="M7 33l17 9 17-9"/>`,
  implementation: `
    <circle cx="24" cy="24" r="17"/>
    <path d="M16 24l6 6 11-12"/>`,
  monitoring: `
    <path d="M6 27h9l4-14 8 26 4-12h11"/>`,
  training: `
    <circle cx="18" cy="17" r="5"/>
    <circle cx="33" cy="20" r="4"/>
    <path d="M7 39c0-6 5-10 11-10s11 4 11 10"/>
    <path d="M29 39c0-5 3-8 8-8 3 0 5 1 6 3"/>`,
  optimizing: `
    <path d="M9 35a17 17 0 1 1 30 0"/>
    <path d="M24 35l9-11"/>
    <circle cx="24" cy="35" r="2.2"/>`,
  process: `
    <path d="M9 17h22a7 7 0 0 1 0 14H17"/>
    <path d="M13 11l-6 6 6 6"/>
    <path d="M35 25l6 6-6 6"/>`,
  setup: `
    <rect x="7" y="7" width="13" height="13"/>
    <rect x="28" y="7" width="13" height="13"/>
    <rect x="7" y="28" width="13" height="13"/>
    <path d="M28 34.5h13M34.5 28v13"/>`,
  performance: `
    <path d="M8 39V9"/>
    <path d="M8 39h32"/>
    <path d="M15 33V24M23 33V17M31 33V27M39 33V13"/>`,
  consolidation: `
    <path d="M7 14h12l7 10 7-10h8"/>
    <path d="M7 34h12l7-10 7 10h8"/>
    <path d="M31 9l5 5-5 5M31 29l5 5-5 5"/>`,
  bespoke: `
    <path d="M24 7l5 5 7-2 2 7-4 5 4 5-2 7-7-2-5 5-5-5-7 2-2-7 4-5-4-5 2-7 7 2 5-5z"/>
    <circle cx="24" cy="24" r="4"/>`,
  mail: `
    <rect x="7" y="11" width="34" height="26" rx="2"/>
    <path d="M8 13l16 13 16-13"/>`,
  phone: `
    <path d="M44 33.84v6a4 4 0 0 1-4.36 4 39.58 39.58 0 0 1-17.26-6.14 39 39 0 0 1-12-12A39.58 39.58 0 0 1 4.24 8.36 4 4 0 0 1 8.22 4h6a4 4 0 0 1 4 3.44 25.68 25.68 0 0 0 1.4 5.62 4 4 0 0 1-.9 4.22l-2.54 2.54a32 32 0 0 0 12 12l2.54-2.54a4 4 0 0 1 4.22-.9 25.68 25.68 0 0 0 5.62 1.4A4 4 0 0 1 44 33.84z"/>`,
  arrowUpRight: `
    <path d="M9 39L39 9"/>
    <path d="M18 9h21v21"/>`,
  arrowRight: `
    <path d="M7 24h34"/>
    <path d="M31 14l10 10-10 10"/>`,
  quote: `
    <path d="M9 27c0-9 4-14 12-16v7c-4 1-6 4-6 7h6v12H9V27zM27 27c0-9 4-14 12-16v7c-4 1-6 4-6 7h6v12H27V27z"/>`
};

function icon(name, className = '') {
  const paths = icons[name];
  if (!paths) return '';
  return `<svg class="icon ${className}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

module.exports = { icon };
