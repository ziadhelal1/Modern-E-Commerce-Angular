import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { IProduct } from '../models/iproduct';
import { map } from 'rxjs';
import { ICategory } from '../models/icategory';

@Injectable({ providedIn: 'root' })
export class AdminProductService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/products';


  products = signal<any[]>([]);
  totalCount = signal<number>(0);
  pageNumber = signal<number>(1);
  isLoading = signal<boolean>(false);
  pagesize = signal<number>(10);
  totalPages = computed(() => Math.ceil(this.totalCount() / this.pagesize()));
  searchTerm = signal<string>('');





  
  getAdminProducts(searchTerm?: string, categoryId?: number, page: number = 1, pageSize: number = 10) {
    this.isLoading.set(true);

    let params = new HttpParams()
      .set('pageNumber', page.toString())
      .set('pageSize', pageSize.toString());

    if (searchTerm) params = params.set('searchTerm', searchTerm);
    if (categoryId) params = params.set('categoryId', categoryId.toString());

    return this.http.get<{ items: IProduct[]; totalCount: number; pageNumber: number }>(this.apiUrl, { params }).subscribe({
      next: (res) => {
        console.log('Admin Products Response:', res);
        
        this.products.set(res.items || []);
        this.totalCount.set(res.totalCount || 0);
        this.pageNumber.set(res.pageNumber || 1);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  getCategories(size: number = 30) {
  
    let params = new HttpParams()
    .set('pageSize', size.toString());
  return this.http.get<{ items: ICategory[]; totalCount: number }>
  (`${environment.apiUrl}/categories`,{params})
    .pipe(
      map(response => response.items)
    );
}
  deleteProduct(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  getProductById(id: number) {
  return this.http.get<IProduct>(`${this.apiUrl}/${id}`);
}
createProduct(product: any) {
    return this.http.post<number>(this.apiUrl, product);
  }
  updateProduct(id: number, product: any) {
    return this.http.put<number>(`${this.apiUrl}/${id}`, product);
  }
  adjustStock(command: any) {
    return this.http.patch(`${this.apiUrl}/stock`, command);
  }
  
}