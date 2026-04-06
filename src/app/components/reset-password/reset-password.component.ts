import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reset-password.component.html'
})
export class ResetPasswordComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);

  token = signal<string>('');
  email = signal<string>('');
  newPassword = signal<string>('');
  isLoading = signal<boolean>(false);
  message = signal<string | null>(null);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.token.set(params['token'] || '');
      this.email.set(params['email'] || '');
    });
  }

  resetPassword() {
    this.isLoading.set(true);
    this.message.set(null);
    
    const resetData = {
      email: this.email(),
      token: this.token(),
      newPassword: this.newPassword() 
    };

    this.authService.resetPassword(resetData).subscribe({
      next: (response) => {
        this.message.set('Password changed successfully! You are being directed to Login...');
        setTimeout(() => this.router.navigate(['/login']), 3000);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
        this.message.set('An error occurred during the update, please try again.');
      }
    });
  }
}