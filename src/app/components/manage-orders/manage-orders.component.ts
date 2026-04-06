import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminOrderService } from '../../services/admin-order.service';

export interface IOrder {
  id: number;
  orderDate: string;
  totalPrice: number;
  status: string; // Pending, Shipped, Delivered, Cancelled
  customerId: number;
  customerName: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
}

@Component({
  selector: 'app-manage-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './manage-orders.component.html',
  styles: [`.table-middle td { vertical-align: middle; }`]
})
export class ManageOrdersComponent implements OnInit {
  private orderService = inject(AdminOrderService);
  
  orders = signal<IOrder[]>([]);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
     this.setMockData();
    // this.isLoading.set(true);
    // this.orderService.getAllOrders().subscribe({
    //   next: (data:any) => {
    //     this.orders.set(data);
    //     this.isLoading.set(false);
    //   },
    //   error: (err) => {
    //     console.error(err);
    //     this.isLoading.set(false);
    //   }
    // });
  }

  setMockData() {
    this.orders.set([
      {
        id: 101,
        orderDate: '2026-04-01T10:00:00',
        totalPrice: 349,
        status: 'Pending',
        customerName: 'Ziad Helal',
        customerId: 1,
        shippingAddress: { street: 'Mansoura St', city: 'Mansoura', state: 'Dakahlia', country: 'Egypt', zipCode: '35511' }
      },
      {
        id: 102,
        orderDate: '2026-04-02T14:30:00',
        totalPrice: 700,
        status: 'Shipped',
        customerName: 'Ahmed Ali',
        customerId: 2,
        shippingAddress: { street: 'Tanta St', city: 'Tanta', state: 'Gharbia', country: 'Egypt', zipCode: '31511' }
      }
    ]);
  }

  getStatusClass(status: string) {
    switch (status) {
      case 'Pending': return 'bg-warning text-dark';
      case 'Shipped': return 'bg-info text-white';
      case 'Delivered': return 'bg-success text-white';
      case 'Cancelled': return 'bg-danger text-white';
      default: return 'bg-secondary text-white';
    }
  }

  updateStatus(orderId: number, newStatus: string) {

    alert(`Updating Order #${orderId} to ${newStatus}`);
  }
}