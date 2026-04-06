import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.css']
})
export class VerifyEmailComponent implements OnInit {
  isSubmitting = true;
  isSuccess = false;
  message = '';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token');
    
    if (token) {
      this.authService.verifyEmail(token)
        .pipe(
          finalize(() => {
            this.isSubmitting = false;
            this.cdr.detectChanges(); 
          })
        )
        .subscribe({
          next: (res) => {
            this.isSuccess = true;
            this.message = '✅ ' + res;
          },
          error: (err) => {
            this.isSuccess = false;
            this.message = '❌ Verification failed. The link might be expired.';
          }
        });
    } else {
      this.isSubmitting = false;
      this.message = '❌ No token found.';
    }
  }
}