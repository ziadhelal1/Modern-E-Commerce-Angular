import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core'; // ضفنا OnInit هنا
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

declare const google: any;

@Component({ 
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm = this.fb.group({
    userName: ['', [Validators.required, Validators.minLength(3)]],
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
          width: 350      
        }
      );
    }
  }

  handleGoogleLogin(response: any) {
    // إرسال الـ Token للـ Backend
    this.authService.googleLogin(response.credential).subscribe({
      next: () => {
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error('Google registration/login error:', err);
      }
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: (res: any) => {
          console.log('Registration successful:', res);
          alert(res.message || 'Registration successful! Please check your email to verify your account.');
          this.router.navigate(['/auth/login']);
        },
        error: (err) => alert(err.error?.message || 'Registration Failed!')
      });
    }
  }
}