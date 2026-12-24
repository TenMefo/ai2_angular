import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { NewTask, Task } from './task';

@Injectable({ providedIn: 'root' })
export class Tasks {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://127.0.0.1:54647/todos';

  index(archived = false): Observable<Task[]> {
    return this.http.get<Task[]>(this.url, { params: { archived, _sort: 'id' } });
  }

  post(task: NewTask): Observable<Task> {
    return this.http.post<Task>(this.url, task);
  }

  put(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.url}/${task.id}`, task);
  }

  delete(task: Task): Observable<void> {
    return this.http.delete<void>(`${this.url}/${task.id}`);
  }
}
