import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Row } from '../../models/types';
import { ModalShellComponent } from '../modal-shell/modal-shell.component';

@Component({
  selector: 'app-order-details-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './order-details-modal.component.html',
  styleUrls: ['./order-details-modal.component.css']
})
export class OrderDetailsModalComponent {
  @Input() title = 'Record Details';
  @Input() record: Row | null = null;
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<Row>();

  form: Row = {};
  ngOnChanges(): void {
    this.form = { ...(this.record ?? {}) };
  }

  save(): void { this.confirmed.emit({ ...this.record, ...this.form }); }
}
