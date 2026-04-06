import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { IProduct } from '../models/iproduct';
import { ICartItem } from '../models/icart-item';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'my_cart_items';
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private baseUrl = `${environment.apiUrl}/carts`;

  public cartItems = signal<ICartItem[]>(this.loadCart());

  constructor() {
    effect(() => {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cartItems()));
    });
  }

  cartCount = computed(() => 
    this.cartItems().reduce((acc, item) => acc + (item.quantity || 0), 0)
  );

  totalPrice = computed(() => 
    this.cartItems().reduce((acc, curr) => acc + (curr.unitPrice * (curr.quantity || 1)), 0)
  );

  loadCartFromServer() {
    const customerId = this.authService.getUserId();
    if (customerId) {
      this.http.get<any>(`${this.baseUrl}/${customerId}`).subscribe({
        next: (res) => {
          this.cartItems.set(res.items || []);
        },
        error: (err) => console.error("Error loading cart:", err)
      });
    }
  }

  addToCart(product: IProduct, variantId?: number) {
    const customerId = this.authService.getUserId();
    const selectedVariantId = variantId || (product.variants && product.variants.length > 0 ? product.variants[0].id : null);

    if (!selectedVariantId) {
      console.error("This product has no variants!");
      return;
    }

    if (customerId) {
      const command = { customerId, variantId: selectedVariantId, quantity: 1 };
      this.http.post(`${this.baseUrl}/add`, command).subscribe({
        next: () => this.loadCartFromServer()
      });
    } else {
      this.handleLocalAddToCart(product, selectedVariantId);
    }
  }

  removeFromCart(variantId: number) {
    const customerId = this.authService.getUserId();
    if (customerId) {
      this.http.delete(`${this.baseUrl}/${customerId}/items/${variantId}`).subscribe({
        next: () => this.loadCartFromServer()
      });
    } else {
      this.cartItems.update(items => items.filter(item => item.variantId !== variantId));
    }
  }

  updateQuantity(variantId: number, quantity: number) {
    const customerId = this.authService.getUserId();
    if (customerId && quantity > 0) {
      const command = { customerId, variantId, quantity };
      this.http.put(`${this.baseUrl}/update-quantity`, command).subscribe({
        next: () => this.loadCartFromServer()
      });
    } else {
      this.cartItems.update(items => items.map(i => 
        i.variantId === variantId ? { ...i, quantity } : i
      ));
    }
  }

  async syncLocalCartToServer() {
    const customerId = this.authService.getUserId();
    const localItems = this.cartItems();
    
    if (customerId && localItems.length > 0) {
      const itemsToSync = localItems.map(i => ({ variantId: i.variantId, quantity: i.quantity }));
      const command = { customerId, items: itemsToSync };
      
      await firstValueFrom(this.http.post(`${this.baseUrl}/add-multiple`, command));
      this.loadCartFromServer();
    }
  }

  private handleLocalAddToCart(product: IProduct, variantId: number) {
    this.cartItems.update(items => {
      const existingItem = items.find(item => item.variantId === variantId);
      if (existingItem) {
        return items.map(item =>
          item.variantId === variantId 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }

      const variant = product.variants.find(v => v.id === variantId) as any;
      const newItem: ICartItem = {
        variantId: variantId,
        productId: product.id,
        productName: product.name,
        variantSku: variant?.sku || '',
        unitPrice: variant?.finalPrice || product.basePrice,
        quantity: 1,
        imageUrl: variant?.images?.[0]?.url || product.images?.[0]?.url || 'assets/no-image.png'
      };

      return [...items, newItem];
    });
  }

  private loadCart(): ICartItem[] {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem(this.storageKey);
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  }

  clearCart() {
    this.cartItems.set([]);
    localStorage.removeItem(this.storageKey);
  }
}