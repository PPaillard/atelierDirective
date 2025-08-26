import { Component } from '@angular/core';
import { Product } from '../models/product.interface';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-catalog',
  imports: [NgStyle, NgClass],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class Catalog {
  products:Product[] = [
    { id: 1, name: 'Chaise design', price: 49, promo: false },
    { id: 2, name: 'Table en bois', price: 120, promo: true },
    { id: 3, name: 'Lampe de bureau', price: 35, promo: false },
    { id: 4, name: 'Canapé 3 places', price: 499, promo: true },
    { id: 5, name: 'Bureau ergonomique', promo: false },
    { id: 6, name: 'Armoire métal', price: 199, promo: false },
    { id: 7, name: 'Tabouret de bar', price: 79, promo: true },
    { id: 8, name: 'Lit double', price: 349, promo: false },
    { id: 9, name: 'Matelas mémoire de forme', price: 299, promo: true },
    { id: 10, name: 'Bibliothèque', promo: false }
  ]
}
