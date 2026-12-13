import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-toolbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-toolbar.component.html',
  styleUrls: ['./search-toolbar.component.css']
})
export class SearchToolbarComponent {
  @Input() search = '';
  @Input() placeholder = 'Search...';
  @Output() searchChange = new EventEmitter<string>();

  filterOpen = false;
  dateFrom = '2026-06-01';
  dateTo = '2026-06-30';

  clear() { this.searchChange.emit(''); this.filterOpen = false; }
}
