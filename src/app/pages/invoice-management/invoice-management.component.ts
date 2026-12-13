import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv } from '../../utils/row.util';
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
  selected: Row | null = null;

  get rows(): Row[] { return this.data.invoiceRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }

  startsWith(value: unknown, prefix: string): boolean { return String(value ?? '').startsWith(prefix); }
  onConfirm() { this.selected = null; this.toast.show('Invoice details have been successfully corrected.'); }
}
