import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/orders';

  placeOrder(command: any) {
   
    return this.http.post<number>(this.apiUrl, command);
  }

  createPaymentSession(orderId: number) {
    return this.http.post(`${this.apiUrl}/${orderId}/payment-session`, 
      {}, { responseType: 'text' });
  }
  verifyPayment(payPalOrderId: string) {
  return this.http.post(`${this.apiUrl}/verify-payment/${payPalOrderId}`, {});
}
  getUserOrders() {
    return this.http.get<any[]>(`${this.apiUrl}/my-orders`);
  }
  getOrderById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
  cancelOrder(id: number) {
  return this.http.post(`${this.apiUrl}/${id}/cancel`, {});
}

refundOrder(id: number) {
  return this.http.post(`${this.apiUrl}/${id}/refund`, {});
}
  
}