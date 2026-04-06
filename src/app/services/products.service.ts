import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IProduct } from '../models/iproduct';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  totalCount = signal<number>(0);
  pageNumber = signal<number>(1);
  pageSize = signal<number>(12);
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl + '/products';

  products = signal<IProduct[]>([]);
  isLoading = signal<boolean>(false); 
  error = signal<string | null>(null);

  getProducts(searchTerm?: string, categoryId?: number, pageNumber: number = 1, pageSize: number = 12) {
    this.isLoading.set(true);
    this.error.set(null);

    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    if (searchTerm) params = params.set('searchTerm', searchTerm);
    if (categoryId) params = params.set('categoryId', categoryId.toString());

    this.http.get<any>(this.baseUrl, { params }).subscribe({
      
      next: (res) => {
        this.products.set(res.items || []);
        this.totalCount.set(res.totalCount); 
        this.pageNumber.set(res.pageNumber);
        this.isLoading.set(false);

      },
      error: (err) => {
        this.error.set('Failed to load products.');
        this.isLoading.set(false);
      }
    });
  }

  getProductById(id: string) {
    return this.http.get<IProduct>(`${this.baseUrl}/${id}`);
  }
}
