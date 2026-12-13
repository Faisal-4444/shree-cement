import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Row } from '../../models/types';
import { DataService } from '../../services/mock-data.service';
import { ToastService } from '../../services/toast.service';
import { filterRows, exportCsv } from '../../utils/row.util';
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

  onConfirm() { this.selected = null; this.toast.show('MRN document created and stock has been updated.'); }
}
