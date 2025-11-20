
export interface Produit {
  id: number;
  nom: string;
  prix: number;
  description: string;
  stock: number;
  categorie: string;
  image?: string;
}

export interface ArticlePanier {
  produit: Produit;
  quantite: number;
}

export interface Coupon {
  code: string;
  pourcentageReduction: number;
  montantMinimum: number;
}
