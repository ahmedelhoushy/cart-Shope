import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { ActivatedRoute } from '@angular/router';
import { GetdataService } from '../service/getdata.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-product-page',
  imports: [NavbarComponent , CommonModule ,RouterModule],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.css'
})
export class ProductPageComponent implements OnInit {
 
 getParamsValue:any;
 getproductData:any=[];
 filterproductData:any=[]
 getSubCategoryOption:any=[]
 constructor(private route:ActivatedRoute , private getData:GetdataService){}
 
  ngOnInit(): void {
this.getParamsValue = this.route.snapshot.paramMap.get('name')


this.getData.productData.filter((ele:any)=>{
  if (ele.pdCategory == this.getParamsValue) {
    this.getproductData.push(ele);
    this.filterproductData.push(ele)
  }
})


this.getData.subCategorisFilterData.filter((ele:any)=>{
  if (ele.categories == this.getParamsValue)
     {
    this.getSubCategoryOption.push(ele)
  }
})
  }
  
filterSelect(data:any){
  this.filterproductData=[];
 var getFiltervalue:any = data.target.value;
 console.log(getFiltervalue );
 if (getFiltervalue != 'All') {
  this.getData.productData.filter((ele:any)=>{
    if(ele.pdSubCategory == getFiltervalue){
      this.filterproductData.push(ele)
    }
  })
 }else{
  this.filterproductData = this.getproductData;
 }
 
}


}
