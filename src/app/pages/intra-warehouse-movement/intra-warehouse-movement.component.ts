import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv, paginateRows } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { OrderDetailsModalComponent } from '../../shared/order-details-modal/order-details-modal.component';
import { CreatePoModalComponent } from './create-po-modal/create-po-modal.component';

@Component({
  selector: 'app-intra-warehouse-movement',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, OrderDetailsModalComponent, CreatePoModalComponent],
  templateUrl: './intra-warehouse-movement.component.html',
  styleUrls: ['./intra-warehouse-movement.component.css']
})
export class IntraWarehouseMovementComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  selected: Row | null = null;
  creating = false;

  get rows(): Row[] { return this.data.warehouseRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }
  get pageRows(): Row[] { return paginateRows(this.visibleRows, this.page); }

  onCreate(record: Row) {
    this.data.createRow('warehouse-movements', this.data.warehouseRows, record).subscribe({
      next: () => { this.creating = false; this.toast.show('Purchase order created.'); },
      error: () => this.toast.show('Could not create the purchase order. Try again.')
    });
  }

  onConfirm(changes: Row) {
    const id = this.selected?.id;
    if (!id) return;
    this.data.updateRow('warehouse-movements', this.data.warehouseRows, id, { ...changes, delivery: changes['delivery'] ?? changes['diQty'] ?? 0 }).subscribe({
      next: () => { this.selected = null; this.toast.show('Movement updated and billing documents generated.'); },
      error: () => this.toast.show('Could not update the movement. Try again.')
    });
  }

  deleteRow(row: Row): void {
    if (!row.id) return;
    this.data.deleteRow('warehouse-movements', this.data.warehouseRows, row.id).subscribe({
      next: () => this.toast.show('Purchase order deleted.'),
      error: () => this.toast.show('Could not delete the purchase order.')
    });
  }
}
