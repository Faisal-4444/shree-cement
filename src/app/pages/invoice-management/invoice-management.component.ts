import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv, paginateRows } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { InvoiceCorrectionModalComponent } from './invoice-correction-modal/invoice-correction-modal.component';

@Component({
  selector: 'app-invoice-management',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, InvoiceCorrectionModalComponent],
  templateUrl: './invoice-management.component.html',
  styleUrls: ['./invoice-management.component.css']
})
export class InvoiceManagementComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  tab: 'Generated Invoice' | 'Details Correction' = 'Generated Invoice';
  selected: Row | null = null;

  get rows(): Row[] { return this.data.invoiceRows; }
  get visibleRows(): Row[] {
    const tabRows = this.tab === 'Generated Invoice'
      ? this.rows.filter(row => this.startsWith(row['einvoice'], 'Generated'))
      : this.rows.filter(row => this.startsWith(row['einvoice'], 'Pending') || this.startsWith(row['eway'], 'Pending'));
    return filterRows(tabRows, this.search);
  }
  get pageRows(): Row[] { return paginateRows(this.visibleRows, this.page); }

  startsWith(value: unknown, prefix: string): boolean { return String(value ?? '').startsWith(prefix); }
  onConfirm(changes: Row) {
    const id = this.selected?.id;
    if (!id) return;
    this.data.updateRow('invoices', this.data.invoiceRows, id, changes).subscribe({
      next: () => { this.selected = null; this.toast.show('Invoice details updated.'); },
      error: () => this.toast.show('Could not update the invoice. Try again.')
    });
  }

  deleteRow(row: Row): void {
    if (!row.id) return;
    this.data.deleteRow('invoices', this.data.invoiceRows, row.id).subscribe({
      next: () => this.toast.show('Invoice record deleted.'),
      error: () => this.toast.show('Could not delete the invoice.')
    });
  }
}
