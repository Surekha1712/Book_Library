import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Book } from '../../services/book';

@Component({
  selector: 'app-add-book',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly library = inject(Book);

  readonly bookForm = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    author: ['', [Validators.required, Validators.minLength(2)]],
    category: ['', [Validators.required]],
    cover: ['', [Validators.required]],
    year: [2024, [Validators.required, Validators.min(1000)]],
    rating: [4.5, [Validators.required, Validators.min(0), Validators.max(5)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    status: ['Available' as const, [Validators.required]],
  });

  submit(): void {
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      return;
    }

    const book = this.library.addBook(this.bookForm.getRawValue());
    this.bookForm.reset({
      title: '',
      author: '',
      category: '',
      cover: '',
      year: 2024,
      rating: 4.5,
      description: '',
      status: 'Available',
    });

    void this.router.navigate(['/book', book.id]);
  }
}
