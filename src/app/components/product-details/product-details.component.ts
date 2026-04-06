import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { IProduct } from '../../models/iproduct';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  imports: [CommonModule, FormsModule, RouterLink],
})
export class ProductDetailsComponent implements OnInit {

  @Input() id!: string; 

  private productService = inject(ProductsService);
  private cartService = inject(CartService);
  product = signal<IProduct | null>(null);
  selectedVariant = signal<any>(null);
  quantity = signal<number>(1);

  ngOnInit() {
    this.productService.getProductById(this.id).subscribe({
      next: (res) => {
        this.product.set(res);
        if (res.variants && res.variants.length > 0) {
          this.selectedVariant.set(res.variants[0]);
        }
      },
      error: (err) => console.error("Error fetching product:", err)
    });
  }

  selectVariant(variant: any) {
    this.selectedVariant.set(variant);
  }
  increaseQty() {
    this.quantity.update(q => q + 1);
  }

  decreaseQty() {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart(p: IProduct) {
    const variant = this.selectedVariant();
    
    const targetVariantId = variant ? variant.id : null;

    if (targetVariantId) {
      this.cartService.addToCart(p, targetVariantId);
      
      for(let i = 1; i < this.quantity(); i++) {
        this.cartService.updateQuantity(targetVariantId, this.quantity());
      }

      console.log(`Added ${p.name} with variant ID ${targetVariantId} to cart.`);
    } else {
      console.warn("Please select a variant first!");
    }
  }

  updateMainImage(url: string) {
    if (this.selectedVariant()) {
    }
  }
}