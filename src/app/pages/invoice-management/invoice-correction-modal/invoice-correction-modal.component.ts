import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-invoice-correction-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './invoice-correction-modal.component.html',
  styleUrls: ['./invoice-correction-modal.component.css']
})
export class InvoiceCorrectionModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();
}
