import { inject, Injectable } from '@angular/core';
import {
  injectMutation,
  QueryClient,
} from '@tanstack/angular-query-experimental';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root', // Registers it at the root injector
})
export class AuthHook {
  todoService = inject(AuthService);
  queryClient = inject(QueryClient);

  login = injectMutation(() => ({
    mutationFn: (body: any) => this.todoService.login(body),
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: ['Auth'] });
    },
  }));
}
