import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Component, OnInit, inject } from '@angular/core';
import { finalize } from 'rxjs';
import { Task } from '../task';
import { Tasks } from '../tasks';

@Component({
  selector: 'app-archive',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  private readonly service = inject(Tasks);
  tasks: Task[] = [];
  ready = false;
  deleting = false;
  error = '';

  ngOnInit(): void {
    this.service.index(true).subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.ready = true;
      },
      error: () => (this.error = 'Nie udało się pobrać archiwum.'),
    });
  }

  delete(task: Task): void {
    if (this.deleting) return;

    this.deleting = true;
    this.error = '';
    this.service.delete(task).pipe(finalize(() => (this.deleting = false))).subscribe({
      next: () => (this.tasks = this.tasks.filter((item) => item.id !== task.id)),
      error: () => (this.error = 'Nie udało się usunąć zadania.'),
    });
  }
}
