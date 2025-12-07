import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '../pipes/CurrencyPipe';
import { UpperCasePipe } from '../pipes/UpperCasePipe';
import { NgFor } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Productitem } from '../types/productitem';

@Component({
  selector: 'app-product-item',
  imports: [ CurrencyPipe, UpperCasePipe, NgFor, RouterLink,RouterOutlet],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProducttItemComponent {
 @Input() products: Productitem[] = [];
 @Output() dataEvent = new EventEmitter<number>();
 handDelete = (id: number) => {
   this.dataEvent.emit(id);
 }
}
