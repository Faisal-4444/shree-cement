import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private toast = inject(ToastService);
  @Output() authenticated = new EventEmitter<string>();

  phone = '';
  otp = '';
  otpRequested = false;

  sanitizeDigits(value: string, maxLength: number): string {
    return value.replace(/\D/g, '').slice(0, maxLength);
  }

  requestOtp(): void {
    if (!/^\d{10}$/.test(this.phone)) {
      this.toast.show('Enter a valid 10-digit phone number.');
      return;
    }
    this.otpRequested = true;
    this.toast.show('Demo OTP sent. Use 123456 to continue.');
  }

  login(): void {
    if (this.otp !== '123456') {
      this.toast.show('For demo login, enter OTP 123456.');
      return;
    }
    this.authenticated.emit(this.phone);
    this.toast.show('Welcome to Shree Cement C&F Portal.');
  }

  changePhone(): void {
    this.otpRequested = false;
    this.otp = '';
  }
}
