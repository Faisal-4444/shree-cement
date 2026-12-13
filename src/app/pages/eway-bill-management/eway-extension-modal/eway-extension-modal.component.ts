import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-eway-extension-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './eway-extension-modal.component.html',
  styleUrls: ['./eway-extension-modal.component.css']
})
export class EwayExtensionModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();
}
