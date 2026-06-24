import { Injectable, computed, signal } from '@angular/core';

export interface BookItem {
  id: number;
  title: string;
  author: string;
  category: string;
  cover: string;
  description: string;
  status: 'Available' | 'Borrowed';
  rating: number;
  year: number;
}

export interface LibraryStats {
  total: number;
  available: number;
  borrowed: number;
  categories: number;
}

const INITIAL_BOOKS: BookItem[] = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Growth',
    cover:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
    description:
      'A practical guide to building better habits with systems that support steady progress.',
    status: 'Available',
    rating: 4.8,
    year: 2018,
  },
  {
    id: 2,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'Fiction',
    cover:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
    description:
      'A reflective novel about second chances, possibility, and the many lives we imagine.',
    status: 'Borrowed',
    rating: 4.4,
    year: 2020,
  },
  {
    id: 3,
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Productivity',
    cover:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80',
    description:
      'Strategies for focusing without distraction and producing meaningful work in a noisy world.',
    status: 'Available',
    rating: 4.6,
    year: 2016,
  },
  {
    id: 4,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'History',
    cover:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
    description:
      'A sweeping story of humankind from early evolution to the modern technological age.',
    status: 'Available',
    rating: 4.7,
    year: 2011,
  },
  {
    id: 5,
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    category: 'Design',
    cover:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80',
    description:
      'A classic look at how thoughtful design makes products intuitive, useful, and human.',
    status: 'Borrowed',
    rating: 4.5,
    year: 2013,
  },
];

@Injectable({
  providedIn: 'root',
})
export class Book {
  private readonly booksState = signal<BookItem[]>(INITIAL_BOOKS);

  readonly books = this.booksState.asReadonly();
  readonly stats = computed<LibraryStats>(() => {
    const books = this.booksState();

    return {
      total: books.length,
      available: books.filter((book) => book.status === 'Available').length,
      borrowed: books.filter((book) => book.status === 'Borrowed').length,
      categories: new Set(books.map((book) => book.category)).size,
    };
  });

  readonly featuredBooks = computed(() =>
    [...this.booksState()]
      .sort((first, second) => second.rating - first.rating)
      .slice(0, 3)
  );

  searchBooks(query: string): BookItem[] {
    const term = query.trim().toLowerCase();

    if (!term) {
      return this.booksState();
    }

    return this.booksState().filter((book) =>
      [book.title, book.author, book.category].some((value) =>
        value.toLowerCase().includes(term)
      )
    );
  }

  getBookById(id: number): BookItem | undefined {
    return this.booksState().find((book) => book.id === id);
  }

  addBook(book: Omit<BookItem, 'id'>): BookItem {
    const nextBook: BookItem = {
      ...book,
      id: Date.now(),
    };

    this.booksState.update((books) => [nextBook, ...books]);
    return nextBook;
  }
}
