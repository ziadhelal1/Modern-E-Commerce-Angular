import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service'; // تأكد من المسار
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-status',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './payment-status.component.html'
})
export class PaymentStatusComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private router = inject(Router);

  status: 'loading' | 'success' | 'error' = 'loading';
  orderId: string | null = null;

  ngOnInit() {
  
    const payPalToken = this.route.snapshot.queryParamMap.get('token');

    if (payPalToken) {
      this.verifyPayment(payPalToken);
    } else {
      this.status = 'error';
    }
  }

  verifyPayment(token: string) {
    this.orderService.verifyPayment(token).subscribe({
      next: (result) => {
        this.status = 'success';
        this.router.navigate(['/payment-success', token]);
        console.log('Payment Verified successfully');
      },
      error: (err) => {
        this.router.navigate(['/payment-failed']);
        this.status = 'error';
        console.error('Verification failed', err);
      }
    });
  }
}