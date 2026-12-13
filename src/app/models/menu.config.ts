import { MenuGroup, ModuleKey } from './types';

export const MENU_GROUPS: MenuGroup[] = [
  { title: 'DASHBOARD', items: [{ name: 'Overview', icon: '⌂' }] },
  { title: 'FUNCTIONALITY', items: [
    { name: 'MIGO', icon: '▦' }, { name: 'Order Fulfilment', icon: '☷' },
    { name: 'Invoice Management', icon: '▣' }, { name: 'E-Way Bill Management', icon: '⇄' },
    { name: 'Intra-Warehouse Movement', icon: '⇆' }, { name: 'Inventory', icon: '◈' } ] },
  { title: 'VISIBILITY', items: [
    { name: 'MRN', icon: '▤' }, { name: 'Orders', icon: '☷' },
    { name: 'Stock', icon: '⬡' }, { name: 'Historical Billing', icon: '▣' } ] }
];

const REPORT_SUB = 'Visibility reports for operational monitoring and audit.';

export const MODULE_META: Record<ModuleKey, { title: string; icon: string; subtitle: string }> = {
  'Overview': { title: 'Overview', icon: '⌂', subtitle: '' },
  'MIGO': { title: 'MIGO', icon: '▦', subtitle: 'Match inward material documents and allocate quantities.' },
  'Order Fulfilment': { title: 'Order Fulfilment', icon: '▤', subtitle: 'Track orders from pending through dispatch and document generation.' },
  'Invoice Management': { title: 'Invoice Management', icon: '▤', subtitle: 'View generated invoices and correct invoice details.' },
  'E-Way Bill Management': { title: 'E-Way Bill Management', icon: '▤', subtitle: 'Review E-Way Bills and request validity extensions.' },
  'Intra-Warehouse Movement': { title: 'Intra-Warehouse Movement', icon: '▤', subtitle: 'Create and track purchase orders for inter-warehouse stock movement.' },
  'Inventory': { title: 'Physical Inventory Reconciliation', icon: '◈', subtitle: 'Review audit history and post physical stock reconciliation.' },
  'MRN': { title: 'MRN', icon: '▤', subtitle: REPORT_SUB },
  'Orders': { title: 'Orders', icon: '▤', subtitle: REPORT_SUB },
  'Stock': { title: 'Stock', icon: '▤', subtitle: REPORT_SUB },
  'Historical Billing': { title: 'Historical Billing', icon: '▤', subtitle: REPORT_SUB }
};
