import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MENU_GROUPS } from '../../models/menu.config';
import { ModuleKey } from '../../models/types';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() active: ModuleKey = 'Overview';
  @Output() selectMenu = new EventEmitter<ModuleKey>();
  @Output() logout = new EventEmitter<void>();
  menuGroups = MENU_GROUPS;
}
