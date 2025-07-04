import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataStorageService {

  constructor() { }
  // store data in localstoreage
  storeCartData(data:any)
  {
    let cartData = JSON.stringify(data);
    localStorage.setItem('cart-Data' ,cartData)
  }
  // get data from localStorage 
  getCartData(){
  let getData:any = localStorage.getItem('cart-Data');
  return JSON.parse(getData)
}
  
}

