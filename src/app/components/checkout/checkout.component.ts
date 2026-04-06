import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { IOrder } from '../../models/iorder';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  private router = inject(Router);
  private ordersService = inject(OrderService);
  private authService = inject(AuthService);
  cartService = inject(CartService);

  checkoutForm = new FormGroup({
    fullName: new FormControl('', {
      validators: [Validators.required, Validators.minLength(3)],
      nonNullable: true
    }),
    email: new FormControl('', {
      validators: [Validators.required, Validators.email],
      nonNullable: true
    }),
    address: new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    phone: new FormControl('', {
      validators: [Validators.required, Validators.pattern('^[0-9]{11}$')],
      nonNullable: true
    })
  });

  confirmOrder() {
    if (this.checkoutForm.valid) {
      const formValue = this.checkoutForm.getRawValue();

      const userId = Number(this.authService.getUserId());
      if (!userId) {
        alert('Session expired, please login again.');
        this.router.navigate(['/login']);
        return;
      }

      const command: IOrder = {
        customerId: userId,
        shippingAddress: {
          street: formValue.address,
          city: 'Mansoura',
          state: 'Dakahlia',
          country: 'Egypt',
          zipCode: '35511'
        }
      };

      console.log('Final Order Command:', command);

      this.ordersService.placeOrder(command).subscribe({
        next: (orderId) => {
          console.log('Order created successfully with ID:', orderId);
          this.cartService.clearCart();
          this.router.navigate(['/order-success', orderId]);
        },
        error: (err) => {
          console.error('Failed to place order:', err);
        }
      });
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}