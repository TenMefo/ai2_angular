import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  private readonly storage = inject(PersonLs);
  people: Person[] = [];

  ngOnInit(): void {
    this.people = this.storage.getAll();
  }

  delete(index: number): void {
    this.storage.deletePerson(index);
    this.people = this.storage.getAll();
  }
}
