import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Row } from '../../../models/types';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-invoice-correction-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './invoice-correction-modal.component.html',
  styleUrls: ['./invoice-correction-modal.component.css']
})
export class InvoiceCorrectionModalComponent {
  @Input() record: Row | null = null;
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<Row>();
  form: Row = {};
  ngOnChanges(): void { this.form = { ...(this.record ?? {}) }; }
  save(): void { this.confirmed.emit({ ...this.form }); }
}
