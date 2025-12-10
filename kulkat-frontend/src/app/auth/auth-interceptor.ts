import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Token lekérése localStorage-ből
  const token = localStorage.getItem('auth_token');

  // Ha van token, hozzáadjuk az Authorization headerhez
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
