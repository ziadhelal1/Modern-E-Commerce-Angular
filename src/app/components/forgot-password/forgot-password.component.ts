import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.component.html'
})
export class ForgotPasswordComponent {
  private authService = inject(AuthService);
 
  email = signal<string>('');
  isLoading = signal<boolean>(false);
  message = signal<string | null>(null);
  error = signal<string | null>(null);

  
  isEmailValid = computed(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email());
  });

  sendResetLink() {
    if (!this.isEmailValid()) return;

    this.isLoading.set(true);
    this.message.set(null);
    this.error.set(null);

    this.authService.forgotPassword(this.email()).subscribe({
      next: (res) => {
        this.message.set('A password reset link has been sent to your email.');
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('An error occurred, please check your email and try again.');
        this.isLoading.set(false);
      }
    });
  }
}