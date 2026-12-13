import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-reconcile-start-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './reconcile-start-modal.component.html',
  styleUrls: ['./reconcile-start-modal.component.css']
})
export class ReconcileStartModalComponent {
  @Input() warehouses: string[] = [];
  @Input() warehouse = '';
  @Input() reconciler = '';
  @Output() closed = new EventEmitter<void>();
  @Output() proceed = new EventEmitter<{ warehouse: string; reconciler: string }>();
}
