import { Row } from '../models/types';

export function filterRows(rows: Row[], query: string): Row[] {
  const q = query.toLowerCase().trim();
  return q ? rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q))) : rows;
}

export const TABLE_PAGE_SIZE = 10;

export function paginateRows(rows: Row[], page: number): Row[] {
  const start = Math.max(0, page - 1) * TABLE_PAGE_SIZE;
  return rows.slice(start, start + TABLE_PAGE_SIZE);
}

export function exportCsv(rows: Row[], fileBase: string): boolean {
  if (!rows.length) return false;
  const keys = Object.keys(rows[0]).filter(key => key !== 'id');
  const escape = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = [keys.map(escape).join(','), ...rows.map(r => keys.map(k => escape(r[k])).join(','))].join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${fileBase.toLowerCase().replace(/ /g, '-')}-report.csv`;
  a.click();
  URL.revokeObjectURL(url);
  return true;
}
