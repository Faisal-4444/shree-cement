import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  message = '';
  private timer: any;

  show(message: string) {
    this.message = message;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => (this.message = ''), 2800);
  }
  clear() { this.message = ''; }
}
