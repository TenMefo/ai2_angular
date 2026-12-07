import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  private readonly storage = inject(PersonLs);
  id: string | null = null;
  person: Person | undefined;

  constructor() {
    inject(ActivatedRoute).paramMap
      .pipe(takeUntilDestroyed())
      .subscribe((params) => {
        this.id = params.get('id');
        this.person = this.id !== null && /^\d+$/.test(this.id)
          ? this.storage.getPerson(Number(this.id))
          : undefined;
      });
  }
}
