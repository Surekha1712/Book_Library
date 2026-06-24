import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../../services/book';

@Component({
  selector: 'app-book-list',
  imports: [RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  private readonly library = inject(Book);

  readonly query = signal('');
  readonly books = computed(() => this.library.searchBooks(this.query()));

  updateQuery(value: string): void {
    this.query.set(value);
  }
}
