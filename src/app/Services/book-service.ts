import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private basePath = "http://localhost:5079/api/books";
  constructor(private http: HttpClient){}

   getBooks() : Observable<any>{
    return this.http.get(this.basePath);
  }

   addBooks(book : any) : Observable<any>{
    return this.http.post(this.basePath, book);
  }
}
