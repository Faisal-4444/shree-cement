import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { ReportFooterComponent } from '../../shared/report-footer/report-footer.component';
import { OrderDetailsModalComponent } from '../../shared/order-details-modal/order-details-modal.component';

@Component({
  selector: 'app-historical-billing',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, ReportFooterComponent, OrderDetailsModalComponent],
  templateUrl: './historical-billing.component.html',
  styleUrls: ['./historical-billing.component.css']
})
export class HistoricalBillingComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  selected: Row | null = null;

  get rows(): Row[] { return this.data.historicalRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }

  download() {
    this.toast.show(exportCsv(this.visibleRows, 'Historical Billing') ? 'Report downloaded.' : 'No rows available to export.');
  }
  onConfirm() { this.selected = null; this.toast.show('Purchase order process completed successfully.'); }
}
