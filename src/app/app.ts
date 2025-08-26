import { Component } from '@angular/core';
import { Catalog } from "./catalog/catalog";

@Component({
  selector: 'app-root',
  imports: [ Catalog],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
