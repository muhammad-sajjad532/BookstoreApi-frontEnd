import { Component, OnInit } from '@angular/core';
import { BookService } from '../../Services/book-service';

@Component({
  selector: 'app-all-books',
  imports: [],
  templateUrl: './all-books.html',
  styleUrl: './all-books.scss',
})
export class AllBooks implements OnInit{

  public books : any[] = [];
  constructor(private service : BookService){}

  ngOnInit(): void {
    this.getBooks();
  }

   getBooks() : void {
    this.service.getBooks().subscribe(res =>{
      console.log("Data received.", res)
      this.books = res;
    },
    error => {
      console.log("Something went wrong.", error)
    }
  )
  }

}
