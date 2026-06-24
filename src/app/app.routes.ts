import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { BookList } from './components/book-list/book-list';
import { AddBook } from './components/add-book/add-book';
import { BookDetails } from './components/book-details/book-details';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'books', component: BookList },
  { path: 'add-book', component: AddBook },
  { path: 'book/:id', component: BookDetails },
  { path: '**', redirectTo: '' },
];
