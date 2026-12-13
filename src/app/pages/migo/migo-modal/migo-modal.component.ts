import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModalShellComponent } from '../../../shared/modal-shell/modal-shell.component';

@Component({
  selector: 'app-migo-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent],
  templateUrl: './migo-modal.component.html',
  styleUrls: ['./migo-modal.component.css']
})
export class MigoModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();
  allocationTypes = ['GDF (Fresh GD)', 'CUT (Cut & Torn)', 'DMG (Damage)', 'RDFR (Fresh RD)', 'GDRK (GDRK Sale)', 'RDSH (Short Sale)', 'RSD (Sliding Sale)', 'STG (Shortage)'];
}
