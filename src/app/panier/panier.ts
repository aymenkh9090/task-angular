import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ArticlePanier } from '../models/produit';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-panier',
  imports: [CommonModule],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {

  @Input() panier : ArticlePanier[] = [];
  @Output() retirer = new EventEmitter<ArticlePanier>();

  retirerArticle(article:ArticlePanier){
    this.retirer.emit(article);
  }

  

}
