import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { GetdataService } from '../service/getdata.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataStorageService } from '../service/data-storage.service';


@Component({
  selector: 'app-product-deatials',
  imports: [NavbarComponent , CommonModule , RouterModule],
  templateUrl: './product-deatials.component.html',
  styleUrl: './product-deatials.component.css'
})
export class ProductDeatialsComponent implements OnInit {
  constructor(private getData:GetdataService,private route:ActivatedRoute
     ,private datastorage:DataStorageService){}
  
  getparamValue:any;
  getproductDeatail:any;
  storecartData:any=[];
  ngOnInit(): void {
   var getval = this.datastorage.getCartData()
    this.getparamValue = this.route.snapshot.paramMap.get('id')
    // this.storecartData = this.datastorage.getCartData()
    this.storecartData = getval ? getval : []

this.getData.productData.filter((ele:any)=>{
  if (ele.pdId == this.getparamValue) {
    this.getproductDeatail = ele
  }
})
  }
  addCart(data:any){
     data['plusMinusCounter'] = 1;
  const cart = this.datastorage.getCartData() || [];
  cart.push(data);

  this.datastorage.storeCartData(cart);
  }
 
}
