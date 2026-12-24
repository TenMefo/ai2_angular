import { provideNativeDateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { formatDate } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';
import { NewTask, Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-tasks',
  imports: [MatButtonModule, MatCardModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, FormsModule],
  providers: [provideNativeDateAdapter(), { provide: MAT_DATE_LOCALE, useValue: 'pl-PL' }],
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
  newTask = { title: '', deadline: null as Date | null };

  private deadline(): string | null {
    const date = this.newTask.deadline;
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : null;
  }

  canAddTask(): boolean {
    return !!this.newTask.title.trim() && !this.saving && !this.archiving;
  }

  canArchiveCompleted(): boolean {
    return !this.updating && !this.archiving && !this.saving
      && this.tasks.some(task => task.completed);
  }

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
    if (!this.canAddTask()) return;

    const task: NewTask = {
      title, deadline: this.deadline(), completed: false, archived: false,
    };

    this.saving = true;
    this.error = '';
    this.service.post(task).pipe(finalize(() => (this.saving = false))).subscribe({
      next: (created) => {
        this.tasks = [...this.tasks, created];
        this.newTask = { title: '', deadline: null };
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

  archiveCompleted(): void {
    if (!this.canArchiveCompleted()) return;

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
