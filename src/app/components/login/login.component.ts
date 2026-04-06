import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { CartService } from '../../services/cart.service';

declare const google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit, OnDestroy {

  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);
  private cartService = inject(CartService);
  private destroy$ = new Subject<void>();


  showResendLink = false;
  userEmail = '';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit() {
    if (typeof google !== 'undefined') {
      google.accounts.id.initialize({
        client_id: '713687401140-jcl2vd3cjndh73rnulkdoa9ctaprncad.apps.googleusercontent.com',
        callback: (response: any) => this.handleGoogleLogin(response)
      });

      google.accounts.id.renderButton(
        document.getElementById("googleBtn"),
        {
          theme: "outline",
          size: "large",
          shape: "pill",
          width: 350, 
          logo_alignment: "left"
        }
      );
    }
  }

  handleGoogleLogin(response: any) {
    const idToken = response.credential;
    this.authService.googleLogin(idToken).subscribe({
      next: () => this.router.navigate(['/products']), 
      error: (err) => console.error('Google login error:', err)
    });
  }
  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
         
          this.router.navigate(['/products']);
        },
        error: (err) => {
          
         const errorMessage = err.error?.message || '';

        console.log("Extracted Message:", errorMessage);
          
         
          if (errorMessage=== "Email not verified") {
            this.showResendLink = true;
        
            this.userEmail = this.loginForm.get('email')?.value ?? '';
            this.cdr.detectChanges();
          } else {
            alert(errorMessage || 'Login Failed!');
          }
        }
      });
    }
  }

  resendEmail() {
    if (!this.userEmail) return;

    this.authService.resendVerification(this.userEmail).subscribe({
      next: (res) => {
        alert("Verification email sent! Check your inbox.");
        this.showResendLink = false;
      },
      error: (err) => {
        alert("Failed to resend email. Please try again later.");
      }
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}