import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv } from '../../utils/row.util';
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
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }

  onConfirm() { this.selected = null; this.toast.show('Purchase order process completed successfully.'); }
}
