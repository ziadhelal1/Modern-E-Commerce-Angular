import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './my-orders.component.html',
  styleUrl: './my-orders.component.css',
})
export class MyOrdersComponent implements OnInit {
  orders = signal<any[]>([]); 
  isLoading = signal<boolean>(true);

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
  this.orderService.getUserOrders().subscribe({
    next: (data) => {
      this.orders.set(data);
      this.isLoading .set(false);
      
    },
    error: (err) => {
      console.error('Error:', err);
      this.isLoading .set(false);
    }
  });
}
}