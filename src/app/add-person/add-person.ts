import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-add-person',
  imports: [FormsModule, RouterLink],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPerson {
  private readonly storage = inject(PersonLs);
  private readonly router = inject(Router);

  person: Person = {
    firstName: '',
    lastName: '',
    age: null,
    address: { city: '', street: '', postCode: '' },
  };

  save(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.storage.addPerson(this.person);
    void this.router.navigate(['/list']);
  }
}
