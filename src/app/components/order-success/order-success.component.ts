import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-success.component.html',
  styles: [`
    .success-icon { font-size: 5rem; color: #198754; }
    .card { border: none; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
  `]
})
export class OrderSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  
  orderId: number = 0;

  ngOnInit() {
    this.orderId = Number(this.route.snapshot.paramMap.get('id'));
  }

  payNow() {
    this.orderService.createPaymentSession(this.orderId).subscribe({
      next: (url) => {
        window.location.href = url; 
      },
      error: (err) => console.error('Payment Error', err)
    });
  }
}