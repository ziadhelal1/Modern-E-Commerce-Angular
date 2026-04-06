import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/categories`;

 
  getCategories(page: number = 1, size: number = 100): Observable<any> {
    const params = new HttpParams()
      .set('PageNumber', page.toString())
      .set('PageSize', size.toString());
    
    return this.http.get<any>(this.baseUrl, { params });
  }
}