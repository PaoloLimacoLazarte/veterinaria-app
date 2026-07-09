import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private productos: Producto[] = [];

  constructor() {
    this.cargar();
  }

  listar(): Producto[] {
    return this.productos;
  }

  guardar(producto: Producto): void {
    this.productos.push(producto);
    this.actualizarStorage();
  }

  eliminar(id: number): void {
    this.productos = this.productos.filter(
      p => p.id !== id
    );

    this.actualizarStorage();
  }

  actualizarStock(
    id: number,
    cantidad: number
  ): boolean {

    const producto = this.productos.find(
      p => p.id === id
    );

    if (!producto) {
      return false;
    }

    if (producto.stock < cantidad) {
      return false;
    }

    producto.stock -= cantidad;

    this.actualizarStorage();

    return true;
  }

  private actualizarStorage(): void {

    localStorage.setItem(
      'productos',
      JSON.stringify(this.productos)
    );

  }

  private cargar(): void {

    const datos = localStorage.getItem('productos');

    if (datos) {
      this.productos = JSON.parse(datos);
    }

  }

}