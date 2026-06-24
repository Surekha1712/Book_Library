import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Book } from '../../services/book';

@Component({
  selector: 'app-book-details',
  imports: [RouterLink],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly library = inject(Book);

  readonly book = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.library.getBookById(id);
  });
}
