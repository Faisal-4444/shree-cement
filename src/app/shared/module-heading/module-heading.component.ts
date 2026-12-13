import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-module-heading',
  standalone: true,
  templateUrl: './module-heading.component.html',
  styleUrls: ['./module-heading.component.css']
})
export class ModuleHeadingComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
