import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Row } from '../../../models/types';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-migo-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './migo-modal.component.html',
  styleUrls: ['./migo-modal.component.css']
})
export class MigoModalComponent {
  @Input() record: Row | null = null;
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<{ allocations: Record<string, number>; total: number }>();
  allocationTypes = ['GDF (Fresh GD)', 'CUT (Cut & Torn)', 'DMG (Damage)', 'RDFR (Fresh RD)', 'GDRK (GDRK Sale)', 'RDSH (Short Sale)', 'RSD (Sliding Sale)', 'STG (Shortage)'];
  allocations: Record<string, number> = {};
  get allocationTotal(): number { return Object.values(this.allocations).reduce((total, value) => total + Number(value || 0), 0); }
  submit(): void { this.confirmed.emit({ allocations: { ...this.allocations }, total: this.allocationTotal }); }
}
