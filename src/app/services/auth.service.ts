import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthResponse, User } from '../models/auth-response';
import { catchError, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { RefreshResponseDto } from '../models/refresh-response-dto';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private baseUrl = environment.apiUrl + '/auth';

  currentUser = signal<User | null>(null);
  isAuthenticated = signal<boolean>(false);
  userRoles = signal<string[]>(JSON.parse(localStorage.getItem('userRoles') || '[]'));

  constructor() {
    const savedUsername = localStorage.getItem('username');
    const savedEmail = localStorage.getItem('email');
    const token = localStorage.getItem('token');
    if (token) {
      this.isAuthenticated.set(true);
      const savedRoles = localStorage.getItem('userRoles');
      if (savedRoles) {
        try {
          const parsed = JSON.parse(savedRoles);
          const rolesArray = Array.isArray(parsed) ? parsed : [parsed];
          this.userRoles.set(rolesArray);
        } catch (e) {
          console.error('Failed to parse user roles from localStorage', e);
          this.userRoles.set([]);
        }
      }
    }
    if(savedUsername && savedEmail) {
     
    
    this.currentUser.set({ 
      username: savedUsername??'', 
      email: savedEmail??'' 
    });}
  }

  private setSession(res: AuthResponse) {
    const token = (res as any).token || res.accessToken;
    if (token) {
      localStorage.setItem('token', res.accessToken);
      localStorage.setItem('refreshToken', res.refreshToken);
      const decodedToken: any = jwtDecode(token);
      const name = decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || decodedToken.sub;
      const email = decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || decodedToken.sub;
      let roles = decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decodedToken['role'] || [];
      localStorage.setItem('username', name);
      localStorage.setItem('email', email);
      localStorage.setItem('userRoles', JSON.stringify(roles));
      this.isAuthenticated.set(true);
      this.currentUser.set({ username: name, email: email });
    }
  }

  register(dto: any) {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, dto);
  }

  login(dto: any) {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, dto).pipe(
      tap(res => this.setSession(res)) 
    );
  }

  logout() {
    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');
    const headers = { 'Authorization': `Bearer ${token}` };

    return this.http.post(`${this.baseUrl}/revoke`, { refreshToken }, { headers }).pipe(
      tap(() => {
        this.clearLocalData();
      }),
      catchError((err) => {
        this.clearLocalData();
        return throwError(() => err);
      })
    );
  }

  private clearLocalData() {
    localStorage.clear();
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  refreshToken() {
    const refreshToken = localStorage.getItem('refreshToken');
    return this.http.post<any>(`${this.baseUrl}/refresh`, { 
      refreshToken: refreshToken 
    }).pipe(
      tap(res => {
        localStorage.setItem('token', res.accessToken || res.token);
        localStorage.setItem('refreshToken', res.refreshToken);
      })
    );
  }

  forgotPassword(email: string) {
    return this.http.post(`${this.baseUrl}/forgot-password`, JSON.stringify(email), {
      headers: { 'Content-Type': 'application/json' },
      responseType: 'text' 
    });
  }

  resetPassword(dto: any) {
    return this.http.post(`${this.baseUrl}/reset-password`, dto,{responseType: 'text' });
  }

  logoutLocally() {
   localStorage.clear(); 
  this.isAuthenticated.set(false);
  this.userRoles.set([]);
  this.currentUser.set(null);
  }

  googleLogin(idToken: string) {
    return this.http.post<any>(`${this.baseUrl}/google-login`, { idToken })
      .pipe(tap(res => {
        this.setSession(res);
      }));
  }

  verifyEmail(token: string) {
    return this.http.get(`${this.baseUrl}/verify-email`, {
      params: { token },
      responseType: 'text' 
    });
  }

  resendVerification(email: string) {
    return this.http.post(`${this.baseUrl}/resend-verification`, `"${email}"`, {
      headers: { 'Content-Type': 'application/json' },
      responseType: 'text'
    });
  }

  getUserId(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const decodedToken: any = jwtDecode(token);
      return decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] 
             || decodedToken.sub 
             || null;
    } catch (error) {
      return null;
    }
  }

  isAdmin(): boolean {
    const roles = this.userRoles();
    return Array.isArray(roles) && roles.includes('Admin');
  }
  
}

