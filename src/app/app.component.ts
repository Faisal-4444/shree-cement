import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ModuleKey } from './models/types';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TopbarComponent } from './layout/topbar/topbar.component';
import { ToastComponent } from './shared/toast/toast.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { MigoComponent } from './pages/migo/migo.component';
import { OrderFulfilmentComponent } from './pages/order-fulfilment/order-fulfilment.component';
import { InvoiceManagementComponent } from './pages/invoice-management/invoice-management.component';
import { EwayBillManagementComponent } from './pages/eway-bill-management/eway-bill-management.component';
import { IntraWarehouseMovementComponent } from './pages/intra-warehouse-movement/intra-warehouse-movement.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { MrnComponent } from './pages/mrn/mrn.component';
import { OrdersReportComponent } from './pages/orders-report/orders-report.component';
import { StockComponent } from './pages/stock/stock.component';
import { HistoricalBillingComponent } from './pages/historical-billing/historical-billing.component';
import { ToastService } from './services/toast.service';
import { LoginComponent } from './pages/login/login.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, SidebarComponent, TopbarComponent, ToastComponent, LoginComponent,
    OverviewComponent, MigoComponent, OrderFulfilmentComponent, InvoiceManagementComponent,
    EwayBillManagementComponent, IntraWarehouseMovementComponent, InventoryComponent,
    MrnComponent, OrdersReportComponent, StockComponent, HistoricalBillingComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private toast = inject(ToastService);
  active: ModuleKey = 'Overview';
  authenticated = localStorage.getItem('shree-demo-authenticated') === 'true';
  userName = localStorage.getItem('shree-demo-user-name') || 'Sujal';

  selectMenu(name: ModuleKey) { this.active = name; }
  login(phone: string) {
    this.userName = phone ? `+91 ${phone}` : 'Sujal';
    localStorage.setItem('shree-demo-authenticated', 'true');
    localStorage.setItem('shree-demo-user-name', this.userName);
    this.authenticated = true;
  }

  logout() {
    localStorage.removeItem('shree-demo-authenticated');
    localStorage.removeItem('shree-demo-user-name');
    this.authenticated = false;
    this.toast.show('Demo session ended.');
  }
}
