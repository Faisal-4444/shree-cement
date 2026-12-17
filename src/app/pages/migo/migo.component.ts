import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv, paginateRows } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { MigoModalComponent } from './migo-modal/migo-modal.component';

@Component({
  selector: 'app-migo',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, MigoModalComponent],
  templateUrl: './migo.component.html',
  styleUrls: ['./migo.component.css']
})
export class MigoComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  selected: Row | null = null;

  get rows(): Row[] { return this.data.migoRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }
  get pageRows(): Row[] { return paginateRows(this.visibleRows, this.page); }

  onConfirm(result: { allocations: Record<string, number>; total: number }) {
    const selected = this.selected;
    if (!selected?.id || result.total <= 0) return;
    this.data.updateRow('migo', this.data.migoRows, selected.id, {
      status: 'Completed', receivedQty: result.total,
      allocations: JSON.stringify(result.allocations)
    }).subscribe({
      next: () => this.data.createRow('mrn', this.data.mrnRows, {
        vehicle: String(selected['vehicle'] ?? ''), qty: String(result.total),
        product: String(selected['product'] ?? ''), gdf: result.allocations['GDF (Fresh GD)'] ?? 0,
        stg: result.allocations['STG (Shortage)'] ?? 0, dtp: 0,
        source: String(selected['source'] ?? '')
      }).subscribe({
        next: () => { this.selected = null; this.toast.show('MIGO saved, MRN created, and stock updated.'); },
        error: () => this.toast.show('MIGO saved, but MRN creation failed. Try again.')
      }),
      error: () => this.toast.show('Could not save MIGO. Try again.')
    });
  }

  deleteRow(row: Row): void {
    if (!row.id) return;
    this.data.deleteRow('migo', this.data.migoRows, row.id).subscribe({
      next: () => this.toast.show('MIGO record deleted.'),
      error: () => this.toast.show('Could not delete the record.')
    });
  }
}
