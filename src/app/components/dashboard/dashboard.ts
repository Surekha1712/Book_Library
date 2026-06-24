import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../../services/book';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly library = inject(Book);
  readonly stats = this.library.stats;
  readonly featuredBooks = this.library.featuredBooks;
}
