import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../../Services/book-service';

@Component({
  selector: 'app-add-books',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './add-books.html',
  styleUrl: './add-books.scss',
})
export class AddBooks implements OnInit{

  public bookForm! : FormGroup;

  constructor(private formBuilder : FormBuilder, private service : BookService){}
  ngOnInit(): void {
    this.inint();
  }

  public saveBook() : void {
    this.service.addBooks(this.bookForm.value).subscribe(res => {
      alert(`new book added with id ${res}`)
    });
  }
  private inint() : void {
    this.bookForm = this.formBuilder.group({
      title : [],
      description : []
    });

  }

}
