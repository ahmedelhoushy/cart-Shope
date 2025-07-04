import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductPageComponent } from './product-page/product-page.component';
import { ProductDeatialsComponent } from './product-deatials/product-deatials.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
     { path: '', component: HomeComponent },
  { path: 'product-page/:name', component: ProductPageComponent },
     {path:'product-details/:name/:id' , component:ProductDeatialsComponent},
        {path:'cart' ,component:CartComponent}
     
  

];
