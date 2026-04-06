import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = localStorage.getItem('token');
  if (token) {
    try {
      const decoded: any = jwtDecode(token);
      const currentTime = Math.floor(Date.now() / 1000);

      if (decoded.exp && decoded.exp > currentTime) {
        return true;
      }
      
      console.warn('Token expired, redirecting to login...');
      authService.logoutLocally();
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;

    } catch (error) {
      console.error('Invalid token format');
      authService.logoutLocally();
      router.navigate(['/login']);
      return false;
    }
  }

  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};

