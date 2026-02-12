import { Routes } from '@angular/router';
import { AllBooks } from './Components/all-books/all-books';
import { AddBooks } from './Components/add-books/add-books';

export const routes: Routes = [
    {path : "books", component : AllBooks},
    {path : "add", component : AddBooks},
    {path : "", redirectTo : "books", pathMatch: "full"}   
];
