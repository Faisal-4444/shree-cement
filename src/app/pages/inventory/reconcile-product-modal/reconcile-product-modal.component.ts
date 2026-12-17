import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReconProduct } from '../../../models/types';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-reconcile-product-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './reconcile-product-modal.component.html',
  styleUrls: ['./reconcile-product-modal.component.css']
})
export class ReconcileProductModalComponent {
  @Input() products: ReconProduct[] = [];
  @Input() warehouse = '';
  @Output() closed = new EventEmitter<void>();
  @Output() posted = new EventEmitter<{ variance: number; system: number; physical: number }>();

  productIndex = 0;

  num(value: unknown): number { return Number(value ?? 0); }
  get currentProduct() { return this.products[this.productIndex]; }
  get currentProductSystemTotal() { return this.currentProduct.locations.reduce((s, l) => s + l.system, 0); }
  get totalVariance() { return this.currentProduct.locations.reduce((s, l) => s + (Number(l.physical) - l.system), 0); }
  get allVariance() { return this.products.reduce((s, p) => s + p.locations.reduce((x, l) => x + (Number(l.physical) - l.system), 0), 0); }
  get systemTotal() { return this.products.reduce((s, p) => s + p.locations.reduce((x, l) => x + l.system, 0), 0); }
  get physicalTotal() { return this.products.reduce((s, p) => s + p.locations.reduce((x, l) => x + Number(l.physical), 0), 0); }
  nextProduct() { if (this.productIndex < this.products.length - 1) this.productIndex++; }
  previousProduct() { if (this.productIndex > 0) this.productIndex--; }
  post() { this.posted.emit({ variance: this.allVariance, system: this.systemTotal, physical: this.physicalTotal }); }
}
