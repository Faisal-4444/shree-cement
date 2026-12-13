import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-table-footer',
  standalone: true,
  templateUrl: './table-footer.component.html',
  styleUrls: ['./table-footer.component.css']
})
export class TableFooterComponent {
  @Input() shown = 0;
  @Input() total = 0;
  @Input() page = 1;
  @Output() pageChange = new EventEmitter<number>();
}
