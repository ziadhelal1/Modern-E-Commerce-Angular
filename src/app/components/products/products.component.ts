import { Component, OnInit, inject, signal, OnDestroy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

import { IProduct } from '../../models/iproduct';
import { ProductsService } from '../../services/products.service';
import { CartService } from '../../services/cart.service';


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit, OnDestroy {
  public productService = inject(ProductsService);
  public cartService = inject(CartService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  searchTerm = signal('');
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();


  totalPages = computed(() => {
    const total = this.productService.totalCount();
    const size = this.productService.pageSize();
    if (total === 0) return [];
    const pages = Math.ceil(total / size);
    return Array.from({ length: pages }, (_, i) => i + 1);
  });

  ngOnInit() {

    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      this.updateUrlParams({ search: value, page: 1 });
    });

    this.route.queryParams.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      const page = params['page'] ? +params['page'] : 1;
      const search = params['search'] || '';
      const categoryId = params['categoryId'] ? +params['categoryId'] : undefined;
      
      this.searchTerm.set(search);

      this.productService.getProducts(search, categoryId, page);
    });
    
  }

  onSearch(value: string) {
    this.searchTerm.set(value);
    this.searchSubject.next(value);
  }

  private updateUrlParams(params: any) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
      fragment: 'products-section'
    });
  }

  changePage(page: number) {
    this.updateUrlParams({ page: page });
  }

  addToCart(product: IProduct) {
    this.cartService.addToCart(product);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}