import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemComponent } from '../item/item';
import { time } from 'console';

@Component({
  selector: 'app-order',
  standalone: true,                          
  imports: [CommonModule, ItemComponent],    
  templateUrl: './order.html',
  styleUrls: ['./order.css']                  
})
export class OrderComponent {
  jsonString = '{"name":"Sayali", "itemlist":[{"item":"Mobile", "price":"25000"}, {"item":"Laptop", "price":"75000"}, {"item":"MacBook", "price":"150000"}]}';
  jsonobject = JSON.parse(this.jsonString);

  itemList = this.jsonobject.itemlist;
  currenttime: string = ''; 
  get totalItems(): number {
    return this.itemList.length;
  }

  get totalPrice(): number {
    return this.itemList.reduce((sum: number, item: { price: any }) => sum + Number(item.price), 0);
  }
   showTime() {
  this.currenttime = new Date().toLocaleTimeString();
}

}
