import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Todo } from './todo.types';
import { environment } from '../../../environments';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getTodos(): Promise<Todo[]> {
    return lastValueFrom(this.http.get<Todo[]>(`${this.apiUrl}/learning`));
  }

  addTodo(todo: Todo): Promise<Todo> {
    return lastValueFrom(
      this.http.post<Todo>('https://jsonplaceholder.typicode.com/todos', todo)
    );
  }
}
