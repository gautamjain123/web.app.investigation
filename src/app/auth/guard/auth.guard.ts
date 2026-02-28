import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../webapp/common/services/auth.service';

export const authGuard: CanActivateFn = () => {

  if (typeof window === 'undefined') {
    return false; // prevent SSR flicker
  }

  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  router.navigate(['/']);
  return false;
};