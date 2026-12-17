import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AgeingBucket, Kpi, Product, ReconProduct, Row } from '../models/types';
import { API_PORT } from './api-port';

@Injectable({ providedIn: 'root' })
export class DataService {
  private api = inject(API_PORT);
  kpis: Kpi[] = [
    { value: '147', label: 'Total Pending Orders', tone: 'purple', sub: '48 Orders' },
    { value: '100', label: 'Pending Orders (Credit Free)', tone: 'green', sub: '36 Orders' },
    { value: '47', label: 'Pending Orders (Credit Blocked)', tone: 'red', sub: '12 Orders' },
    { value: '123', label: 'In Process Orders', tone: 'yellow', sub: '25 Orders' },
    { value: '35', label: 'STO in Transit', tone: 'teal', sub: '04 Orders' },
    { value: '47', label: 'ePOD', tone: 'blue', sub: '12 Orders' }
  ];

  products: Product[] = [
    { name: 'Bangur POWERMAX TR PPC PP 50KG', yesterday: 42.5, today: 60, mtd: 102.5, stock: 125, icon: '🟨' },
    { name: 'PPC Cement | Bangur | OPC 53', yesterday: 35, today: 45, mtd: 80, stock: 95, icon: '🟩' },
    { name: 'OPC Cement | Bangur | OPC 43', yesterday: 28, today: 38, mtd: 66, stock: 110, icon: '🟦' }
  ];

  ageing: AgeingBucket[] = [
    { label: '0–15 Days', qty: 125, share: 32, tone: 'green' },
    { label: '16–30 Days', qty: 95, share: 24, tone: 'blue' },
    { label: '31–45 Days', qty: 80, share: 20, tone: 'orange' },
    { label: '46–60 Days', qty: 55, share: 14, tone: 'yellow' },
    { label: '60+ Days', qty: 40, share: 10, tone: 'red' }
  ];

  warehouses = ['3778 UP BC DEORIA TR RSD', '3779 UP SC DEORIA TR RSD', 'PB NAWAN PIND', 'HR NARNAUL II'];

  migoRows: Row[] = Array.from({ length: 8 }, (_, i) => ({ di: '900409985', invoice: '1107251309', date: '26-06-2026', lr: '1073/BNR/57', product: 'Bangur POWERMAX TR PPC PP 50KG', age: [5, 4, 6, 7, 2, 1, 5, 3][i], vehicle: 'RJ-14-GA-7821', qty: 42, source: 'Beawar Plant', status: 'Pending' }));
  fulfilRows: Row[] = Array.from({ length: 8 }, (_, i) => ({ di: '900409985', order: '4700987', date: '26-06-2026', product: 'Bangur POWERMAX TR...', orderQty: 42.5, diQty: 30.5, pending: 12, ship: 'Solapur Yard', status: i % 3 === 0 ? 'Pending' : 'In Progress' }));
  invoiceRows: Row[] = Array.from({ length: 6 }, (_, i) => ({ invoice: '1107251309', document: 'RJ2601000154', date: '20-06-2026', einvoice: i % 2 ? 'Generated - Available for Cancellation' : 'Pending - Error', eway: i % 2 ? 'Pending - Error' : 'Generated - Available for Cancellation', qty: '42.5 MT' }));
  ewayRows: Row[] = Array.from({ length: 7 }, () => ({ invoice: '1107251309', document: 'RJ2601000154', date: '20-06-2026', di: '900409985', ewb: '701009059463', ewbDate: '22-06-2026', valid: '08-07-2026' }));
  warehouseRows: Row[] = Array.from({ length: 6 }, () => ({ di: '900409985', po: '5600079437', date: '24-06-2026', product: 'Bangur POWERMAX TR...', poQty: 42.5, delivery: 0, pending: 42.5, plant: 'HR Narnaul II' }));
  auditRows: Row[] = [
    { warehouse: '3778 UP BC DEORIA TR RSD', date: '24-06-2026', system: 200, physical: 200, variance: 0, reconciler: 'Pawan Kumar' },
    { warehouse: '3778 UP BC DEORIA TR RSD', date: '24-05-2026', system: 200, physical: 195, variance: -5, reconciler: 'Pawan Kumar' },
    { warehouse: '3778 UP BC DEORIA TR RSD', date: '24-04-2026', system: 200, physical: 205, variance: 5, reconciler: 'Pawan Kumar' }
  ];
  mrnRows: Row[] = Array.from({ length: 5 }, () => ({ vehicle: 'HR 67 E 3342', qty: '42.5', product: 'Bangur POWERMAX TR...', gdf: 10, stg: 0, dtp: 0, source: 'PB Nawan Pind' }));
  orderReportRows: Row[] = Array.from({ length: 5 }, () => ({ invoice: '1107251309', date: '26-06-2026', qty: '42.5', customer: 'Shiva Traders & Suppliers', product: 'Bangur POWERMAX TR...', transporter: 'Vijay Transport Company', vehicle: 'HR 67 E 3342' }));
  stockRows: Row[] = Array.from({ length: 5 }, () => ({ product: 'Bangur POWERMAX TR...', qty: '42.5', restricted: '12.5', unrestricted: '30', di: '42.5', plant: 'PB Nawan Pind', storage: 'GDF', batch: '2621022491', age: '20 Days' }));
  historicalRows: Row[] = Array.from({ length: 5 }, () => ({ invoice: '1107251309', date: '26-06-2026', product: 'Bangur POWERMAX TR...', qty: '42.5', customer: 'Shiva Traders & Suppliers', address: 'Solapur Yard', zone: 'Nabha' }));

  constructor() {
    this.loadCollection('migo', this.migoRows);
    this.loadCollection('order-fulfilment', this.fulfilRows);
    this.loadCollection('invoices', this.invoiceRows);
    this.loadCollection('eway-bills', this.ewayRows);
    this.loadCollection('warehouse-movements', this.warehouseRows);
    this.loadCollection('inventory-audits', this.auditRows);
    this.loadCollection('mrn', this.mrnRows);
    this.loadCollection('orders-report', this.orderReportRows);
    this.loadCollection('stock', this.stockRows);
    this.loadCollection('historical-billing', this.historicalRows);
  }

  loadCollection(collection: string, target: Row[]): void {
    this.api.list<Row>(collection, target).subscribe({
      next: records => target.splice(0, target.length, ...records),
      error: error => console.error(`Unable to load ${collection}`, error)
    });
  }

  createRow(collection: string, target: Row[], record: Row): Observable<Row> {
    return this.api.create<Row>(collection, record).pipe(tap(created => target.unshift(created)));
  }

  updateRow(collection: string, target: Row[], id: string, changes: Partial<Row>): Observable<Row> {
    return this.api.update<Row>(collection, id, changes).pipe(tap(updated => {
      const index = target.findIndex(record => record.id === id);
      if (index >= 0) target[index] = updated;
    }));
  }

  deleteRow(collection: string, target: Row[], id: string): Observable<void> {
    return this.api.delete<Row>(collection, id).pipe(tap(() => {
      const index = target.findIndex(record => record.id === id);
      if (index >= 0) target.splice(index, 1);
    }));
  }

  /** Fresh copy every time a reconciliation flow starts. */
  createReconciliationProducts(): ReconProduct[] {
    return [
      { name: 'PPC Cement | Bangur | OPC 53', code: '15000345', locations: [
        { name: 'GDF (Fresh GD)', system: 200, physical: 200, reason: '' },
        { name: 'DMG (Damage)', system: 200, physical: 200, reason: '' },
        { name: 'STG (Shortage)', system: 200, physical: 200, reason: '' } ] },
      { name: 'OPC Cement | Bangur | OPC 43', code: '15000262', locations: [
        { name: 'GDF (Fresh GD)', system: 120, physical: 120, reason: '' },
        { name: 'CUT (Cut & Torn)', system: 40, physical: 40, reason: '' } ] },
      { name: 'PPC Cement | Shree | OPC 53', code: '15000083', locations: [
        { name: 'GDF (Fresh GD)', system: 85, physical: 85, reason: '' },
        { name: 'RDFR (Fresh RD)', system: 30, physical: 30, reason: '' } ] }
    ];
  }
}
