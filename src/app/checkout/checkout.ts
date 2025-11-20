import { Component,Input , Output ,EventEmitter} from '@angular/core';
import { ArticlePanier,Coupon } from '../models/produit';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
   

  @Input() panier:ArticlePanier[] = [];
  @Input() coupon:Coupon|null=null;
  @Input() sousTotal: number = 0;
  @Input() reduction: number = 0;
  @Input() tva: number = 0;
  @Input() total: number = 0;

   @Output() appliquerCoupon = new EventEmitter<string>();


   codeCoupon: string = '';

  applyCoupon() {
    this.appliquerCoupon.emit(this.codeCoupon);
    this.codeCoupon = '';
  }




}
