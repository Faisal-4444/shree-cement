import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Row } from '../../../models/types';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-create-po-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './create-po-modal.component.html',
  styleUrls: ['./create-po-modal.component.css']
})
export class CreatePoModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<Row>();
  form = { po: '', plant: 'HR NARNAUL II', sourcePlant: 'PB NAWAN PIND', product: 'Bangur POWERMAX TR PPC PP 50KG', poQty: 30.5, delivery: 0, pending: 30.5, date: new Date().toLocaleDateString('en-GB'), di: '', remarks: '' };

  submit(): void {
    if (!this.form.po.trim() || this.form.poQty <= 0) return;
    this.confirmed.emit({ ...this.form });
  }
}
