import { Component,EventEmitter,Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produit } from '../models/produit';

@Component({
  selector: 'app-product',
  imports: [FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  @Input() product !: Produit;
  @Output() ajouter = new EventEmitter<{produit:Produit , quantite:number}>();

  quantite:number=1;
 
  addProduct(){
    if(this.quantite<1){
      alert("Impossible d'avoir une commande de produit qui est inferieure a 1")
    }
    this.ajouter.emit({
      produit:this.product,
      quantite:this.quantite});
    console.log(this.product)
    console.log(this.quantite)
  }
  ajoutQty(){
    this.quantite++;
  }
  diminuerQty(){
   if(this.quantite > 1){
    this.quantite--;
   }
  }
}

  

  




