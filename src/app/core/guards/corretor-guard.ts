import { CanActivateChildFn } from '@angular/router';

export const corretorGuard: CanActivateChildFn = (childRoute, state) => {
  return true;
};
