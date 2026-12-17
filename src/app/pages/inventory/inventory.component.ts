import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReconProduct, Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, paginateRows } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { ReconcileStartModalComponent } from './reconcile-start-modal/reconcile-start-modal.component';
import { ReconcileProductModalComponent } from './reconcile-product-modal/reconcile-product-modal.component';
import { ReconciliationRecordModalComponent } from './reconciliation-record-modal/reconciliation-record-modal.component';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, ReconcileStartModalComponent, ReconcileProductModalComponent, ReconciliationRecordModalComponent],
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.css']
})
export class InventoryComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  modal: '' | 'start' | 'product' | 'record' = '';
  warehouses = this.data.warehouses;
  reconcileWarehouse = this.warehouses[0];
  reconciler = 'Pawan Kumar';
  products: ReconProduct[] = [];
  selectedRecord: Row | null = null;

  get rows(): Row[] { return this.data.auditRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }
  get pageRows(): Row[] { return paginateRows(this.visibleRows, this.page); }

  num(value: unknown): number { return Number(value ?? 0); }

  onProceed(e: { warehouse: string; reconciler: string }) {
    this.reconcileWarehouse = e.warehouse;
    this.reconciler = e.reconciler;
    this.products = this.data.createReconciliationProducts();
    this.modal = 'product';
  }

  onPosted(result: { variance: number; system: number; physical: number }) {
    const record: Row = {
      warehouse: this.reconcileWarehouse, date: new Date().toLocaleDateString('en-GB'),
      system: result.system, physical: result.physical, variance: result.variance, reconciler: this.reconciler
    };
    this.data.createRow('inventory-audits', this.data.auditRows, record).subscribe({
      next: () => { this.modal = ''; this.toast.show('Inventory reconciliation posted successfully.'); },
      error: () => this.toast.show('Could not post reconciliation. Try again.')
    });
  }

  deleteRow(row: Row): void {
    if (!row.id) return;
    this.data.deleteRow('inventory-audits', this.data.auditRows, row.id).subscribe({
      next: () => this.toast.show('Reconciliation record deleted.'),
      error: () => this.toast.show('Could not delete the reconciliation.')
    });
  }
}
