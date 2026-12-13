import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-reconciliation-record-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './reconciliation-record-modal.component.html',
  styleUrls: ['./reconciliation-record-modal.component.css']
})
export class ReconciliationRecordModalComponent {
  @Output() closed = new EventEmitter<void>();
}
