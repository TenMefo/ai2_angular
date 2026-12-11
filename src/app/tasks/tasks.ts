import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';
import { NewTask, Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  private readonly service = inject(TasksService);
  tasks: Task[] = [];
  ready = false;
  error = '';
  saving = false;
  updating = false;
  archiving = false;
  newTask = { title: '', deadline: '' };

  ngOnInit(): void {
    this.service.index().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.ready = true;
      },
      error: () => (this.error = 'Nie udało się pobrać zadań.'),
    });
  }

  addTask(): void {
    const title = this.newTask.title.trim();
    if (!title || this.saving || this.archiving) return;

    const task: NewTask = {
      title, deadline: this.newTask.deadline || null, completed: false, archived: false,
    };

    this.saving = true;
    this.error = '';
    this.service.post(task).pipe(finalize(() => (this.saving = false))).subscribe({
      next: (created) => {
        this.tasks = [...this.tasks, created];
        this.newTask = { title: '', deadline: '' };
      },
      error: () => (this.error = 'Nie udało się dodać zadania.'),
    });
  }

  handleChange(task: Task): void {
    if (this.updating) return;

    this.updating = true;
    this.error = '';
    this.service.put(task).pipe(finalize(() => (this.updating = false))).subscribe({
      error: () => {
        task.completed = !task.completed;
        this.error = 'Nie udało się zmienić statusu zadania.';
      },
    });
  }

  hasCompleted(): boolean {
    return this.tasks.some((task) => task.completed);
  }

  archiveCompleted(): void {
    if (this.archiving || this.updating || this.saving) return;

    const requests = this.tasks.filter((task) => task.completed).map((task) =>
      this.service.put({ ...task, archived: true }),
    );
    if (requests.length === 0) return;

    this.archiving = true;
    this.error = '';
    forkJoin(requests).pipe(finalize(() => (this.archiving = false))).subscribe({
      next: () => this.ngOnInit(),
      error: () => {
        this.error = 'Nie udało się zarchiwizować wszystkich zadań.';
        this.ngOnInit();
      },
    });
  }
}
