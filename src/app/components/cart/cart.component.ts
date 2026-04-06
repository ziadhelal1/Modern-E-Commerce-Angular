  import { Component,inject } from '@angular/core';
  import { CartService } from '../../services/cart.service';
  import { CommonModule } from '@angular/common';
  import { RouterLink } from '@angular/router';

  @Component({
    selector: 'app-cart',
    imports: [RouterLink,CommonModule],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css',
  })
  export class CartComponent {
  public cartService = inject(CartService);
  cartItems = this.cartService.cartItems;
    totalPrice = this.cartService.totalPrice;
  removeFromCart(productId: number) {
    console.log(`Removing product with ID ${productId} from cart...`);
    this.cartService.removeFromCart(productId);
  }
  updateQuantity(productId: number, quantity: number) {
      if (quantity > 0) {
        this.cartService.updateQuantity(productId, quantity);
      }}
  }
