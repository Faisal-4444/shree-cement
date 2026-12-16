import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MODULE_META } from '../../models/menu.config';
import { IconKey, ModuleKey } from '../../models/types';
import { DataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent {
  @Input() active: ModuleKey = 'Overview';
  @Input() userName = 'Sujal';
  @Output() logout = new EventEmitter<void>();

  warehouses = inject(DataService).warehouses;
  location = this.warehouses[0];
  showNotifications = false;
  showProfile = false;

  get meta() { return MODULE_META[this.active]; }

}
