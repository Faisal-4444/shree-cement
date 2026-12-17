import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv, paginateRows } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { ReportFooterComponent } from '../../shared/report-footer/report-footer.component';
import { OrderDetailsModalComponent } from '../../shared/order-details-modal/order-details-modal.component';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, ReportFooterComponent, OrderDetailsModalComponent],
  templateUrl: './stock.component.html',
  styleUrls: ['./stock.component.css']
})
export class StockComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  tab: 'Ageing' | 'Available' = 'Ageing';
  selected: Row | null = null;

  get rows(): Row[] { return this.data.stockRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }
  get pageRows(): Row[] { return paginateRows(this.visibleRows, this.page); }

  download() {
    this.toast.show(exportCsv(this.visibleRows, 'Stock') ? 'Report downloaded.' : 'No rows available to export.');
  }
  onConfirm(changes: Row) { const id = this.selected?.id; if (!id) return; this.data.updateRow('stock', this.data.stockRows, id, changes).subscribe({ next: () => { this.selected = null; this.toast.show('Stock record updated.'); }, error: () => this.toast.show('Could not update the stock record.') }); }
  deleteRow(row: Row): void { if (row.id) this.data.deleteRow('stock', this.data.stockRows, row.id).subscribe({ next: () => this.toast.show('Stock row deleted.'), error: () => this.toast.show('Could not delete the stock row.') }); }
}
