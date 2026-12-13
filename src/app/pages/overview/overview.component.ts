import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ModuleKey } from '../../models/types';
import { DataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css']
})
export class OverviewComponent {
  private data = inject(DataService);
  @Output() navigate = new EventEmitter<ModuleKey>();

  kpis = this.data.kpis;
  products = this.data.products;
  ageing = this.data.ageing;
  get stockTotal() { return this.products.reduce((s, p) => s + p.stock, 0); }
}
