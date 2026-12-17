import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Row } from '../../../models/types';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-reconciliation-record-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './reconciliation-record-modal.component.html',
  styleUrls: ['./reconciliation-record-modal.component.css']
})
export class ReconciliationRecordModalComponent {
  @Input() record: Row | null = null;
  @Output() closed = new EventEmitter<void>();

  num(value: unknown): number { return Number(value ?? 0); }
}
