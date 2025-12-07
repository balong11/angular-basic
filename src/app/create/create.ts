import { Component, OnInit, } from '@angular/core';
import {  Router, RouterOutlet,  } from '@angular/router';
import { BlogServices } from '../../services/BlogServices';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogItem } from '../shared/types/productitem';


@Component({
  selector: 'app-create',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule,],
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class CreateComponent  {
 
  product = new FormGroup({
    name: new FormControl('',Validators.required),
    price: new FormControl('',Validators.required),
  });

  get name() {
    return this.product.get('name');
  }
  get price() {
    return this.product.get('price');
  }
  constructor( private blogServices: BlogServices, private router:Router) {}

  handleClickCreate() {
    if (this.name?.hasError('required') || this.price?.hasError('required')) {
        return;
    }
    const blogItem: BlogItem = {
        id: Math.random(),
        title: String(this.name?.value || ''),
        body: String(this.price?.value || ''),
        author:'mario',
    
    }
    this.blogServices.postBlog(blogItem).subscribe(({data} :any) => {
        if(data.id) {
            this.router.navigate(['/']);
        }
    } );

    
  }
  
  
}
