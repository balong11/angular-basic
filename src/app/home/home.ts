import { Component, OnDestroy, signal } from '@angular/core';

import { Productitem } from '../shared/types/productitem';
import { ProducttItemComponent } from '../shared/product-item/product-item';
import { BlogServices } from '../../services/BlogServices';
import { map, Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [ProducttItemComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnDestroy {
  protected readonly title = signal('angular-basic-project');

  namebtn = 'click me';
  clickMess = '';
  onclick(): void {
    this.clickMess = 'button clicked';
  }
  handDelete = (id: number) => {
    this.blogServices.deleteBlog(id).subscribe(({data}: any) => {
      if(data ==1) { 
        this.products = this.products.filter((item) => item.id !== id);
      }
    });
  };
  update(): void {
    console.log('input changed');
  }

  getBlogAPi: Subscription;

  products: Productitem[] = [
    { id: 1, name: 'an', price: 1266600, image: 'assets/images/aa.jpg' },
    { id: 2, name: 'Laptop', price: 123400, image: 'assets/images/aa.jpg' },
    { id: 3, name: 'top', price: 144200, image: 'assets/images/aa.jpg' },
    { id: 4, name: 'Lap', price: 120550, image: 'assets/images/aa.jpg' },
  ];

  constructor(private blogServices: BlogServices) {
    this.getBlogAPi = new Subscription();
  }
  ngOnInit(): void {
    this.getBlogAPi = this.blogServices
      .getBlogs()
      .pipe(
        map(({ data }) =>
          data.map((item: any) => {
            return {
              ...item,
              name: item.title,
              price: Number(item.body),
              image: 'assets/images/aa.jpg',
            };
          })
        )
      )
      .subscribe((res) => {
        console.log('Blog API data:', res);
        this.products = res;
      });
  }
  ngOnDestroy(): void {
    if (this.getBlogAPi) {
      this.getBlogAPi.unsubscribe();
      console.log('getBlogApi unsubcribed');
    }
  }
}
