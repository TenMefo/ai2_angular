import { Injectable } from '@angular/core';
import { Person } from './person';

@Injectable({ providedIn: 'root' })
export class PersonLs {
  readonly KEY = 'stored-people-data';

  getAll(): Person[] {
    const stored = localStorage.getItem(this.KEY);
    if (stored === null) {
      return [];
    }

    try {
      const people: unknown = JSON.parse(stored);
      return Array.isArray(people) ? people : [];
    } catch {
      return [];
    }
  }

  getPerson(index: number): Person | undefined {
    return this.getAll()[index];
  }

  addPerson(person: Person): void {
    const people = this.getAll();
    people.push(person);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }

  deletePerson(index: number): void {
    const people = this.getAll();
    if (!Number.isInteger(index) || index < 0 || index >= people.length) {
      return;
    }

    people.splice(index, 1);
    localStorage.setItem(this.KEY, JSON.stringify(people));
  }
}
