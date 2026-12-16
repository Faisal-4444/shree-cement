import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ModuleKey } from '../../models/types';
import { DataService } from '../../services/mock-data.service';

// Copy the /assets/products folder into your Angular project's src/assets/products
const IMG = {
  ccPaper: '/assets/products/cc-paper.jpg',
  opcPaper: '/assets/products/opc-43-paper.jpg',
  hdpeShree: '/assets/products/opc-43-hdpe-shree.jpg',
  hdpeBangur: '/assets/products/opc-43-hdpe-bangur.jpg'
};
const IMAGE_CYCLE = [IMG.opcPaper, IMG.hdpeShree, IMG.hdpeBangur, IMG.ccPaper];

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css']
})
export class OverviewComponent {
  private data = inject(DataService);
  @Output() navigate = new EventEmitter<ModuleKey>();

  // Split "147 MT" (or "147") into a big number and a small unit.
  kpis = this.data.kpis.map(k => {
    const [num, ...rest] = String(k.value).trim().split(' ');
    return { ...k, num, unit: rest.join(' ') || 'MT' };
  });

  ageing = this.data.ageing;
  asOf = new Date();

  // Adds an image to each product. If a product already has `image`, that wins;
  // otherwise it is guessed from the name, then falls back to cycling through the 4 photos.
  products = this.data.products.map((p: any, i: number) => ({
    ...p,
    img: p.image ?? this.pickImage(String(p.name), i)
  }));

  // Product x ageing bucket table. Uses p.ageing (array of numbers, one per bucket) if your
  // data has it, otherwise splits each product's stock using the bucket shares (demo data).
  ageingRows = this.products.map((p: any) => {
    const stock = Number(p.stock);
    let cells: number[] = Array.isArray(p.ageing)
      ? p.ageing.map(Number)
      : this.ageing.map(a => Math.round((stock * Number(a.share)) / 100));
    if (!Array.isArray(p.ageing) && cells.length) {
      const diff = stock - cells.reduce((s, n) => s + n, 0);
      cells[cells.length - 1] = Math.max(0, cells[cells.length - 1] + diff);
    }
    return { name: p.name, cells, total: cells.reduce((s, n) => s + n, 0) };
  });

  private pickImage(name: string, i: number): string {
    const n = name.toLowerCase();
    if (n.includes('cc')) return IMG.ccPaper;
    if (n.includes('hdpe') && n.includes('bangur')) return IMG.hdpeBangur;
    if (n.includes('hdpe')) return IMG.hdpeShree;
    if (n.includes('paper')) return IMG.opcPaper;
    return IMAGE_CYCLE[i % IMAGE_CYCLE.length];
  }

  get stockTotal() { return this.products.reduce((s, p: any) => s + Number(p.stock), 0); }
  get totalYesterday() { return this.products.reduce((s, p: any) => s + Number(p.yesterday), 0); }
  get totalToday() { return this.products.reduce((s, p: any) => s + Number(p.today), 0); }
  get totalMtd() { return this.products.reduce((s, p: any) => s + Number(p.mtd), 0); }
}