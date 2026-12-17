export type Row = Record<string, string | number> & { id?: string };

export type ModuleKey =
  | 'Overview' | 'MIGO' | 'Order Fulfilment' | 'Invoice Management'
  | 'E-Way Bill Management' | 'Intra-Warehouse Movement' | 'Inventory'
  | 'MRN' | 'Orders' | 'Stock' | 'Historical Billing';

export type IconKey = 'overview' | 'migo' | 'order-fulfilment' | 'invoice-management' | 'eway-bill' | 'intra-warehouse' | 'inventory' | 'mrn' | 'orders' | 'stock' | 'historical-billing';
export interface MenuItem { name: ModuleKey; icon: IconKey; }
export interface MenuGroup { title: string; items: MenuItem[]; }
export interface Kpi { value: string; label: string; tone: string; sub: string; }
export interface Product { name: string; yesterday: number; today: number; mtd: number; stock: number; icon: string; }
export interface AgeingBucket { label: string; qty: number; share: number; tone: string; }
export interface ReconLocation { name: string; system: number; physical: number; reason: string; }
export interface ReconProduct { name: string; code: string; locations: ReconLocation[]; }
