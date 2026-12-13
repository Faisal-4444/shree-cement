import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal-shell',
  standalone: true,
  templateUrl: './modal-shell.component.html',
  styleUrls: ['./modal-shell.component.css']
})
export class ModalShellComponent {
  @Input() title = '';
  @Input() wide = false;
  @Output() closed = new EventEmitter<void>();
}
