import { inject, Injectable } from '@angular/core';
import { TodoService } from './todo.service';
import {
  injectMutation,
  injectQuery,
  QueryClient,
} from '@tanstack/angular-query-experimental';
import { Todo } from './todo.types';

@Injectable({
  providedIn: 'root', // Registers it at the root injector
})
export class TodosHook {
  todoService = inject(TodoService);
  queryClient = inject(QueryClient);

  getTodo = injectQuery(() => ({
    queryKey: ['todos'],
    queryFn: () => this.todoService.getTodos(),
  }));

  addTodo = injectMutation(() => ({
    mutationFn: (todo: Todo) => this.todoService.addTodo(todo),
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  }));
}
