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

@Component({
  selector: 'app-order-fulfilment',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, OrderDetailsModalComponent],
  templateUrl: './order-fulfilment.component.html',
  styleUrls: ['./order-fulfilment.component.css']
})
export class OrderFulfilmentComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  tab: 'Pending' | 'In Progress' | 'Document Flow' = 'Pending';
  selected: Row | null = null;

  get rows(): Row[] { return this.data.fulfilRows; }
  get visibleRows(): Row[] {
    const statusRows = this.tab === 'Document Flow'
      ? this.rows.filter(row => row['status'] === 'In Progress')
      : this.rows.filter(row => row['status'] === this.tab);
    return filterRows(statusRows, this.search);
  }
  get pageRows(): Row[] { return paginateRows(this.visibleRows, this.page); }

  onConfirm(changes: Row) {
    const id = this.selected?.id;
    if (!id) return;
    this.data.updateRow('order-fulfilment', this.data.fulfilRows, id, { ...changes, status: 'In Progress' }).subscribe({
      next: () => { this.selected = null; this.toast.show('Order updated and documents generated.'); },
      error: () => this.toast.show('Could not update the order. Try again.')
    });
  }

  deleteRow(row: Row): void {
    if (!row.id) return;
    this.data.deleteRow('order-fulfilment', this.data.fulfilRows, row.id).subscribe({
      next: () => this.toast.show('Order record deleted.'),
      error: () => this.toast.show('Could not delete the order.')
    });
  }
}
