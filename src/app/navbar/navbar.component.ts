import { Component, Input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DataStorageService } from '../service/data-storage.service';


@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  
  constructor(private dataStorage:DataStorageService){}  
 
  @Input() cartCount:number=0
 ngOnInit(): void {
  this.cartCount = this.dataStorage.getCartData()?.length || 0;
}


}
