// Month values are 'YYYY-MM' strings; end = null means the job is current.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const toIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

const thisMonth = (today) => `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

export function formatMonth(ym) {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export const formatPeriod = (start, end) => `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;

// Counts both the first and last month, like LinkedIn: May 2022 – Dec 2026 is 4 years 8 months.
export function duration(start, end, today = new Date()) {
  const months = Math.max(1, toIndex(end ?? thisMonth(today)) - toIndex(start) + 1);
  const part = (n, word) => (n ? `${n} ${word}${n > 1 ? 's' : ''}` : '');
  return [part(Math.floor(months / 12), 'year'), part(months % 12, 'month')].filter(Boolean).join(' ');
}
