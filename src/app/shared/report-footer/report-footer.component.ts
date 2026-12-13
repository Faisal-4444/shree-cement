import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-report-footer',
  standalone: true,
  templateUrl: './report-footer.component.html',
  styleUrls: ['./report-footer.component.css']
})
export class ReportFooterComponent {
  @Output() download = new EventEmitter<void>();
}
