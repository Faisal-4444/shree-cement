import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModalShellComponent } from '../modal-shell/modal-shell.component';

@Component({
  selector: 'app-order-details-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './order-details-modal.component.html',
  styleUrls: ['./order-details-modal.component.css']
})
export class OrderDetailsModalComponent {
  @Input() title = 'Record Details';
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();
}
