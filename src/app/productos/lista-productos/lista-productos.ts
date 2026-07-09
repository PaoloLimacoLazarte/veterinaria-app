import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto';


@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductos {


  productos:Producto[]=[];



  constructor(
    private productoService:ProductoService
  ){


    this.productos =
    this.productoService.listar();


  }



  eliminar(id:number){

    this.productoService.eliminar(id);


    this.productos =
    this.productoService.listar();

  }



}