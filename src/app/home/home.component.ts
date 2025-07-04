import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from "../navbar/navbar.component";
import { GetdataService } from '../service/getdata.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
    imports: [CommonModule, RouterModule, NavbarComponent],
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
 
  // bannerImage= [
  //   {
  //     id:1,
  //     img:'../../assets/images/banner/7dcc28ed89760319.webp'
  //   },
  //     {
  //     id:2,
  //     img:'../../assets/images/banner/7dcc28ed89760319.webp'
  //   },
  //     {
  //     id:3,
  //     img:'../../assets/images/banner/7dcc28ed89760319.webp'
  //   },
  // ]
  getCategoriesData:any;
getApplianceProductData:any=[];
getFashionProductData:any=[];
getHomeAndFurnitureProductData:any=[];
gettoysProductData:any=[]

  constructor(private getdata:GetdataService){}

   ngOnInit(): void {
  this.getCategoriesData=this.getdata.categoriesData

  
this.getdata.productData.filter((ele:any)=>{

if(ele.pdCategory == 'appliances'){
  this.getApplianceProductData.push(ele)
}
if(ele.pdCategory == 'fashion'){
  this.getFashionProductData.push(ele)
}
if(ele.pdCategory == 'homeandfurniture'){
  this.getHomeAndFurnitureProductData.push(ele)
}
if(ele.pdCategory == 'toys'){
  this.gettoysProductData.push(ele)
}

})


  }
}
  



