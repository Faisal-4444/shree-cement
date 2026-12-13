import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-create-po-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './create-po-modal.component.html',
  styleUrls: ['./create-po-modal.component.css']
})
export class CreatePoModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();
}
