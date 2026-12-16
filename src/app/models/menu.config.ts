import { IconKey, MenuGroup, ModuleKey } from './types';

export const MENU_GROUPS: MenuGroup[] = [
  { title: 'DASHBOARD', items: [{ name: 'Overview', icon: 'overview' }] },
  { title: 'FUNCTIONALITY', items: [
    { name: 'MIGO', icon: 'migo' }, { name: 'Order Fulfilment', icon: 'order-fulfilment' },
    { name: 'Invoice Management', icon: 'invoice-management' }, { name: 'E-Way Bill Management', icon: 'eway-bill' },
    { name: 'Intra-Warehouse Movement', icon: 'intra-warehouse' }, { name: 'Inventory', icon: 'inventory' } ] },
  { title: 'VISIBILITY', items: [
    { name: 'MRN', icon: 'mrn' }, { name: 'Orders', icon: 'orders' },
    { name: 'Stock', icon: 'stock' }, { name: 'Historical Billing', icon: 'historical-billing' } ] }
];

const REPORT_SUB = 'Visibility reports for operational monitoring and audit.';

export const MODULE_META: Record<ModuleKey, { title: string; icon: IconKey; subtitle: string }> = {
  'Overview': { title: 'Overview', icon: 'overview', subtitle: '' },
  'MIGO': { title: 'MIGO', icon: 'migo', subtitle: 'Match inward material documents and allocate quantities.' },
  'Order Fulfilment': { title: 'Order Fulfilment', icon: 'order-fulfilment', subtitle: 'Track orders from pending through dispatch and document generation.' },
  'Invoice Management': { title: 'Invoice Management', icon: 'invoice-management', subtitle: 'View generated invoices and correct invoice details.' },
  'E-Way Bill Management': { title: 'E-Way Bill Management', icon: 'eway-bill', subtitle: 'Review E-Way Bills and request validity extensions.' },
  'Intra-Warehouse Movement': { title: 'Intra-Warehouse Movement', icon: 'intra-warehouse', subtitle: 'Create and track purchase orders for inter-warehouse stock movement.' },
  'Inventory': { title: 'Physical Inventory Reconciliation', icon: 'inventory', subtitle: 'Review audit history and post physical stock reconciliation.' },
  'MRN': { title: 'MRN', icon: 'mrn', subtitle: REPORT_SUB },
  'Orders': { title: 'Orders', icon: 'orders', subtitle: REPORT_SUB },
  'Stock': { title: 'Stock', icon: 'stock', subtitle: REPORT_SUB },
  'Historical Billing': { title: 'Historical Billing', icon: 'historical-billing', subtitle: REPORT_SUB }
};
