import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv } from '../../utils/row.util';
import { SearchToolbarComponent } from '../../shared/search-toolbar/search-toolbar.component';
import { ModuleHeadingComponent } from '../../shared/module-heading/module-heading.component';
import { TableFooterComponent } from '../../shared/table-footer/table-footer.component';
import { EwayExtensionModalComponent } from './eway-extension-modal/eway-extension-modal.component';

@Component({
  selector: 'app-eway-bill-management',
  standalone: true,
  imports: [CommonModule, SearchToolbarComponent, ModuleHeadingComponent, TableFooterComponent, EwayExtensionModalComponent],
  templateUrl: './eway-bill-management.component.html',
  styleUrls: ['./eway-bill-management.component.css']
})
export class EwayBillManagementComponent {
  private data = inject(DataService);
  private toast = inject(ToastService);

  search = '';
  page = 1;
  selected: Row | null = null;

  get rows(): Row[] { return this.data.ewayRows; }
  get visibleRows(): Row[] { return filterRows(this.rows, this.search); }

  onConfirm() { this.selected = null; this.toast.show('E-Way Bill extended for 24 hours.'); }
}
