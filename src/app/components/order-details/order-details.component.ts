import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './order-details.component.html'
})
export class OrderDetailsComponent implements OnInit {
  order = signal<any>(null);
  isLoading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadOrderDetails(+id);
    }
  }

  loadOrderDetails(id: number) {
    this.orderService.getOrderById(id).subscribe({
      next: (data) => {
        this.order.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
  cancelOrder(id: number) {
  if (confirm('Are you sure you want to cancel this order?')) {
    this.orderService.cancelOrder(id).subscribe({
      next: () => {
        alert('Order cancelled successfully');
        this.loadOrderDetails(id); 
      },
      error: (err) => alert(err.error?.message || 'Error cancelling order')
    });
  }
}

refundOrder(id: number) {
  if (confirm('Do you want to request a refund for this order?')) {
    this.orderService.refundOrder(id).subscribe({
      next: () => {
        alert('Refund processed successfully');
        this.loadOrderDetails(id); 
      },
      error: (err) => alert(err.error?.message || 'Error processing refund')
    });
  }
}
 payNow(id: number) {
    this.orderService.createPaymentSession(id).subscribe({
      next: (url) => {
        window.location.href = url; 
      },
      error: (err) => console.error('Payment Error', err)
    });
  }
}