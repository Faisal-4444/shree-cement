import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Row } from '../../../models/types';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-eway-extension-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalShellComponent],
  templateUrl: './eway-extension-modal.component.html',
  styleUrls: ['./eway-extension-modal.component.css']
})
export class EwayExtensionModalComponent {
  @Input() record: Row | null = null;
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<Row>();
  form: Row = {};
  ngOnChanges(): void { this.form = { ...(this.record ?? {}) }; }
  save(): void { this.confirmed.emit({ ...this.form, valid: this.nextValidity() }); }
  private nextValidity(): string {
    const date = new Date();
    date.setHours(date.getHours() + 24);
    return date.toLocaleDateString('en-GB');
  }
}
