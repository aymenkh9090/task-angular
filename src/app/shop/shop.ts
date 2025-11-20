import { Component } from '@angular/core';
import { Product } from "../product/product";
import {  Panier } from "../panier/panier";
import { Checkout } from '../checkout/checkout';
import { CommonModule } from '@angular/common';
import { ArticlePanier, Produit,Coupon } from '../models/produit';

@Component({
  selector: 'app-shop',
  imports: [Product, Panier,Checkout,CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {

  produits: Produit[] = [
    { id: 1, nom: 'Laptop', prix: 3000, description: 'Laptop with 8Gb ram', stock: 10, categorie: 'Laptop' },
    { id: 2, nom: 'Smartphone', prix: 600, description: 'samsung phone', stock: 15, categorie: 'Mobile' },
    { id: 3, nom: 'Tv', prix: 1200, description: 'Android  Tv', stock: 12, categorie: 'Tv' },
    
  ];

  panierOfProducts: ArticlePanier[] = [];
  coupon: Coupon  | null=null;

  ajouterAuPanier(event:{produit:Produit , quantite:number}){
      if(event.produit.stock< event.quantite){
        alert('Stock Insuffisant!');
        return
      }

      const existProduct = this.panierOfProducts.find(
        item=> item.produit.id === event.produit.id
      );
      if(existProduct){
        existProduct.quantite += event.quantite
      }
      else{
        this.panierOfProducts.push({produit: event.produit , quantite : event.quantite});
      }
  }

  retirerDuPanier(article:ArticlePanier){
     this.panierOfProducts = this.panierOfProducts.filter(e=>e.produit.id !== e.produit.id);
  }

  appliquerCoupon(code: string) {
    switch(code) {
      case 'WELCOME10':
        this.coupon = { code, pourcentageReduction: 10, montantMinimum: 50 };
        break;
      case 'SAVE20':
        this.coupon = { code, pourcentageReduction: 20, montantMinimum: 100 };
        break;
      case 'STUDENT15':
        this.coupon = { code, pourcentageReduction: 15, montantMinimum: 0 };
        break;
      default:
        alert('Coupon invalide');
        this.coupon = null;
    }
  }

  // Calculs financiers
  getSousTotal(): number {
    return this.panierOfProducts.reduce((sum, item) => sum + item.produit.prix * item.quantite, 0);
  }

  getReduction(): number {
    if (!this.coupon) return 0;
    const subtotal = this.getSousTotal();
    if (subtotal >= this.coupon.montantMinimum) {
      return subtotal * this.coupon.pourcentageReduction / 100;
    }
    return 0;
  }

  getTVA(): number {
    return (this.getSousTotal() - this.getReduction()) * 0.2;
  }

  getTotal(): number {
    return this.getSousTotal() - this.getReduction() + this.getTVA();
  }




  

  



}
