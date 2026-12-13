import { Row } from '../models/types';

export function filterRows(rows: Row[], query: string): Row[] {
  const q = query.toLowerCase().trim();
  return q ? rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q))) : rows;
}

export function exportCsv(rows: Row[], fileBase: string): boolean {
  if (!rows.length) return false;
  const keys = Object.keys(rows[0]);
  const csv = [keys.join(','), ...rows.map(r => keys.map(k => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileBase.toLowerCase().replace(/ /g, '-')}-report.csv`;
  a.click();
  URL.revokeObjectURL(url);
  return true;
}
