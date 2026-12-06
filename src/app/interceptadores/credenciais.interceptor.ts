import { HttpInterceptorFn } from '@angular/common/http';

export const credenciaisInterceptor: HttpInterceptorFn = (requisicao, proximo) =>
  proximo(requisicao.clone({ withCredentials: true }));
